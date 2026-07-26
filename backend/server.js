require('dotenv').config();
const express = require('express');
const http = require('http');
const { Server } = require("socket.io");
const cors = require('cors');
const connectDB = require('./config/db');
const Auction = require('./models/Auction');

// Connect to Database
connectDB();

const app = express();
app.use(cors({ origin: process.env.CLIENT_ORIGIN || '*' }));
app.use(express.json());

// API Routes
app.use('/api/auth', require('./routes/auth'));
app.use('/api/auctions', require('./routes/auctions'));

const server = http.createServer(app);
const io = new Server(server, {
  cors: { origin: process.env.CLIENT_ORIGIN || '*', methods: ["GET", "POST"] }
});

// WebSocket Realtime Bidding Logic
io.on('connection', (socket) => {
  console.log('User connected:', socket.id);

  socket.on('joinAuction', (auctionId) => {
    if (auctionId) socket.join(auctionId);
  });

  socket.on('leaveAuction', (auctionId) => {
    if (auctionId) socket.leave(auctionId);
  });

  socket.on('placeBid', async ({ auctionId, bidAmount, userId }) => {
    try {
      const auction = await Auction.findById(auctionId);
      if (!auction || auction.isFinished) {
        return socket.emit('error', 'Auction has ended or does not exist.');
      }

      if (new Date(auction.endTime) <= new Date()) {
        auction.isFinished = true;
        await auction.save();
        io.emit('auctionEnded', { auctionId: auction._id, winner: auction.highestBidder });
        return socket.emit('error', 'Auction has expired.');
      }

      if (bidAmount <= auction.currentBid) {
        return socket.emit('error', 'Bid must be higher than current bid.');
      }

      // Update auction with new bid
      auction.currentBid = bidAmount;
      auction.highestBidder = userId;
      
      auction.bids.push({
        user: userId,
        amount: bidAmount,
        timestamp: new Date()
      });
      
      await auction.save();

      const updatedAuction = await Auction.findById(auctionId)
        .populate('seller', 'username')
        .populate('highestBidder', 'username')
        .populate('bids.user', 'username');
      
      // Emit to specific auction room and broadcast globally to homepage listeners
      io.to(auctionId).emit('bidUpdate', updatedAuction);
      io.emit('auctionUpdated', updatedAuction);

    } catch (error) {
      console.error('Socket placeBid error:', error);
      socket.emit('error', 'Error placing bid.');
    }
  });

  socket.on('disconnect', () => {
    console.log('User disconnected:', socket.id);
  });
});

// Check for ended auctions every 15 seconds
setInterval(async () => {
  try {
    const now = new Date();
    const endedAuctions = await Auction.find({ endTime: { $lte: now }, isFinished: false })
      .populate('highestBidder', 'username');
    
    for (const auction of endedAuctions) {
      auction.isFinished = true;
      await auction.save();
      io.emit('auctionEnded', { auctionId: auction._id, winner: auction.highestBidder });
    }
  } catch (err) {
    console.error('Error checking ended auctions:', err.message);
  }
}, 15000);

const PORT = process.env.PORT || 4000;
server.listen(PORT, () => console.log(`Server running on port ${PORT}`));