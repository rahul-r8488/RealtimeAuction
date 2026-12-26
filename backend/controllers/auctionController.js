const mongoose = require('mongoose');
const Auction = require('../models/Auction');
const User = require('../models/User');
const createSampleAuctions = require('../data/sampleAuctions');

const seedAuctionsIfEmpty = async () => {
  if (await Auction.exists({})) return;

  const firstUser = await User.findOne().sort({ createdAt: 1 }).select('_id');
  const sellerId = firstUser?._id || new mongoose.Types.ObjectId();
  const sampleAuctions = createSampleAuctions(sellerId);

  await Auction.bulkWrite(
    sampleAuctions.map((auction) => ({
      updateOne: {
        filter: { title: auction.title },
        update: { $setOnInsert: auction },
        upsert: true,
      },
    }))
  );
};

// GET auctions (support optional status query param or fetch all)
exports.getAuctions = async (req, res) => {
  try {
    await seedAuctionsIfEmpty();

    const query = {};
    if (req.query.status === 'live') {
      query.isFinished = false;
    } else if (req.query.status === 'finished') {
      query.isFinished = true;
    }

    const auctions = await Auction.find(query)
      .populate('seller', 'username')
      .populate('highestBidder', 'username')
      .populate('bids.user', 'username')
      .sort({ isFinished: 1, endTime: 1 });
      
    res.json(auctions);
  } catch (err) {
    console.error('getAuctions error:', err.message);
    res.status(500).json({ msg: 'Server Error' });
  }
};

// GET a single auction by its ID
exports.getAuctionById = async (req, res) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(404).json({ msg: 'Auction not found' });
    }

    const auction = await Auction.findById(req.params.id)
      .populate('seller', 'username')
      .populate('highestBidder', 'username')
      .populate('bids.user', 'username');

    if (!auction) {
      return res.status(404).json({ msg: 'Auction not found' });
    }
    
    res.json(auction);
  } catch (err) {
    console.error('getAuctionById error:', err.message);
    res.status(500).json({ msg: 'Server Error' });
  }
};

// CREATE a new auction
exports.createAuction = async (req, res) => {
  const { title, description, startingBid, endTime, imageUrl } = req.body;

  // Basic validation
  if (!title || !description || startingBid === undefined || !endTime || !imageUrl) {
    return res.status(400).json({ msg: 'Please provide all required fields' });
  }

  const numericStartingBid = Number(startingBid);
  if (isNaN(numericStartingBid) || numericStartingBid < 1) {
    return res.status(400).json({ msg: 'Starting bid must be at least ₹1' });
  }

  if (new Date(endTime) <= new Date()) {
    return res.status(400).json({ msg: 'End date and time must be in the future' });
  }

  try {
    const newAuction = new Auction({
      title,
      description,
      startingBid: numericStartingBid,
      currentBid: numericStartingBid,
      endTime,
      imageUrl,
      seller: req.user.id
    });

    const auction = await newAuction.save();
    
    const populatedAuction = await Auction.findById(auction._id)
      .populate('seller', 'username')
      .populate('highestBidder', 'username')
      .populate('bids.user', 'username');

    res.status(201).json(populatedAuction);
  } catch (err) {
    console.error('createAuction error:', err.message);
    res.status(500).json({ msg: 'Server Error' });
  }
};

// PLACE a bid via HTTP API (fallback for serverless / Vercel)
exports.placeBid = async (req, res) => {
  const { bidAmount } = req.body;
  const auctionId = req.params.id;

  if (!bidAmount) {
    return res.status(400).json({ msg: 'Bid amount is required' });
  }

  try {
    const auction = await Auction.findById(auctionId);
    if (!auction || auction.isFinished) {
      return res.status(400).json({ msg: 'Auction has ended or does not exist.' });
    }

    if (new Date(auction.endTime) <= new Date()) {
      auction.isFinished = true;
      await auction.save();
      return res.status(400).json({ msg: 'Auction has expired.' });
    }

    const numericBid = Number(bidAmount);
    if (isNaN(numericBid) || numericBid <= auction.currentBid) {
      return res.status(400).json({ msg: 'Bid must be higher than current bid.' });
    }

    auction.currentBid = numericBid;
    auction.highestBidder = req.user.id;

    auction.bids.push({
      user: req.user.id,
      amount: numericBid,
      timestamp: new Date()
    });

    await auction.save();

    const updatedAuction = await Auction.findById(auctionId)
      .populate('seller', 'username')
      .populate('highestBidder', 'username')
      .populate('bids.user', 'username');

    res.json(updatedAuction);
  } catch (err) {
    console.error('placeBid error:', err.message);
    res.status(500).json({ msg: 'Server Error' });
  }
};

// DELETE an auction lot (Admin or seller only)
exports.deleteAuction = async (req, res) => {
  try {
    const auction = await Auction.findById(req.params.id);
    if (!auction) return res.status(404).json({ msg: 'Auction not found' });

    const User = require('../models/User');
    const currentUser = await User.findById(req.user.id);

    const isSeller = auction.seller.toString() === req.user.id;
    const isAdmin = currentUser && currentUser.isAdmin;

    if (!isSeller && !isAdmin) {
      return res.status(403).json({ msg: 'Not authorized to delete this auction' });
    }

    await Auction.findByIdAndDelete(req.params.id);
    res.json({ msg: 'Auction deleted successfully', id: req.params.id });
  } catch (err) {
    console.error('deleteAuction error:', err.message);
    res.status(500).json({ msg: 'Server Error' });
  }
};

// END an auction immediately (Admin or seller only)
exports.endAuction = async (req, res) => {
  try {
    const auction = await Auction.findById(req.params.id);
    if (!auction) return res.status(404).json({ msg: 'Auction not found' });

    const User = require('../models/User');
    const currentUser = await User.findById(req.user.id);

    const isSeller = auction.seller.toString() === req.user.id;
    const isAdmin = currentUser && currentUser.isAdmin;

    if (!isSeller && !isAdmin) {
      return res.status(403).json({ msg: 'Not authorized to end this auction' });
    }

    auction.isFinished = true;
    auction.endTime = new Date();
    await auction.save();

    const updatedAuction = await Auction.findById(req.params.id)
      .populate('seller', 'username')
      .populate('highestBidder', 'username')
      .populate('bids.user', 'username');

    res.json(updatedAuction);
  } catch (err) {
    console.error('endAuction error:', err.message);
    res.status(500).json({ msg: 'Server Error' });
  }
};

// UPDATE an auction (Admin or seller can edit all fields)
exports.updateAuction = async (req, res) => {
  try {
    const auction = await Auction.findById(req.params.id);
    if (!auction) return res.status(404).json({ msg: 'Auction not found' });

    const User = require('../models/User');
    const currentUser = await User.findById(req.user.id);

    const isSeller = auction.seller.toString() === req.user.id;
    const isAdmin = currentUser && currentUser.isAdmin;

    if (!isSeller && !isAdmin) {
      return res.status(403).json({ msg: 'Not authorized to edit this auction' });
    }

    const { title, description, startingBid, currentBid, imageUrl, endTime } = req.body;

    if (title !== undefined) auction.title = title;
    if (description !== undefined) auction.description = description;
    if (startingBid !== undefined) auction.startingBid = Number(startingBid);
    if (currentBid !== undefined) auction.currentBid = Number(currentBid);
    if (imageUrl !== undefined) auction.imageUrl = imageUrl;
    if (endTime !== undefined) auction.endTime = new Date(endTime);

    await auction.save();

    const updatedAuction = await Auction.findById(req.params.id)
      .populate('seller', 'username')
      .populate('highestBidder', 'username')
      .populate('bids.user', 'username');

    res.json(updatedAuction);
  } catch (err) {
    console.error('updateAuction error:', err.message);
    res.status(500).json({ msg: 'Server Error' });
  }
};