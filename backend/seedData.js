require('dotenv').config();
const mongoose = require('mongoose');
const User = require('./models/User');
const Auction = require('./models/Auction');
const bcrypt = require('bcryptjs');

const seedDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('Connected to MongoDB Atlas for seeding...');

    // Clear existing data (optional)
    await User.deleteMany({});
    await Auction.deleteMany({});

    // Create a demo user
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash('password123', salt);
    const adminHashedPassword = await bcrypt.hash('admin123', salt);

    const user = await User.create({
      username: 'AuctionMaster',
      email: 'demo@auction.com',
      password: hashedPassword,
      isAdmin: false,
    });

    const adminUser = await User.create({
      username: 'AdminDesk',
      email: 'admin@auction.com',
      password: adminHashedPassword,
      isAdmin: true,
    });

    console.log('Demo user created:', user.username);
    console.log('Admin user created:', adminUser.username);

    // Create sample auctions expiring in 2027
    const sampleAuctions = [
      {
        title: 'Vintage Rolex Submariner 1978',
        description: 'Rare reference 1680 vintage Rolex Submariner with ghost bezel and original tritium dial. Full service history included.',
        startingBid: 45000,
        currentBid: 52000,
        seller: user._id,
        imageUrl: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800&auto=format&fit=crop&q=80',
        endTime: new Date('2027-06-30T23:59:59'),
      },
      {
        title: 'Apple MacBook Pro M3 Max 16"',
        description: 'Top-tier workstation with 64GB Unified Memory and 2TB SSD storage. Space Black finish, factory sealed.',
        startingBid: 120000,
        currentBid: 145000,
        seller: user._id,
        imageUrl: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=800&auto=format&fit=crop&q=80',
        endTime: new Date('2027-08-15T18:00:00'),
      },
      {
        title: 'Sony Alpha A7 IV Full-Frame Camera',
        description: '33MP full-frame mirrorless camera paired with 24-70mm f/2.8 GM Lens. Brand new condition with original packaging.',
        startingBid: 85000,
        currentBid: 98000,
        seller: user._id,
        imageUrl: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=800&auto=format&fit=crop&q=80',
        endTime: new Date('2027-05-20T20:00:00'),
      },
      {
        title: '1967 Gibson Les Paul Custom Vintage Guitar',
        description: 'Authentic 1967 Gibson Les Paul Custom in Ebony finish. Gold hardware, original PAF pickups, includes original hard shell case.',
        startingBid: 180000,
        currentBid: 210000,
        seller: user._id,
        imageUrl: 'https://images.unsplash.com/photo-1550985616-10810253b84d?w=800&auto=format&fit=crop&q=80',
        endTime: new Date('2027-09-10T19:00:00'),
      },
      {
        title: 'Leica M11 Rangefinder Camera (Silver Chrome)',
        description: '60MP full-frame BSI CMOS sensor with Triple Resolution Technology. Iconic M design with brass top plate.',
        startingBid: 250000,
        currentBid: 275000,
        seller: user._id,
        imageUrl: 'https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?w=800&auto=format&fit=crop&q=80',
        endTime: new Date('2027-11-05T21:30:00'),
      },
      {
        title: 'Herman Miller Eames Lounge Chair & Ottoman',
        description: 'Original Walnut veneer edition upholstered in premium black leather. Pristine collector condition with certificate of authenticity.',
        startingBid: 95000,
        currentBid: 110000,
        seller: user._id,
        imageUrl: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=800&auto=format&fit=crop&q=80',
        endTime: new Date('2027-10-25T17:00:00'),
      },
      {
        title: 'Rare Custom Mechanical Keyboard (Solid Brass)',
        description: 'Custom CNC milled solid brass chassis with lubricated Holy Panda switches and hand-sculpted artisan keycaps.',
        startingBid: 35000,
        currentBid: 42000,
        seller: user._id,
        imageUrl: 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=800&auto=format&fit=crop&q=80',
        endTime: new Date('2027-07-14T22:00:00'),
      },
      {
        title: 'Porsche 911 Turbo S Chronograph Watch',
        description: 'Limited edition Porsche Design titanium flyback chronograph. Engineered to match the instrument cluster of the 911 Turbo S.',
        startingBid: 115000,
        currentBid: 130000,
        seller: user._id,
        imageUrl: 'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=800&auto=format&fit=crop&q=80',
        endTime: new Date('2027-12-31T23:59:59'),
      }
    ];

    await Auction.insertMany(sampleAuctions);
    console.log('Sample auctions seeded successfully!');

    process.exit(0);
  } catch (err) {
    console.error('Seeding failed:', err);
    process.exit(1);
  }
};

seedDB();
