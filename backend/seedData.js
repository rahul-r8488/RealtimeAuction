require('dotenv').config();
const mongoose = require('mongoose');
const User = require('./models/User');
const Auction = require('./models/Auction');
const createSampleAuctions = require('./data/sampleAuctions');

const seedDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('Connected to MongoDB Atlas for seeding...');

    const firstUser = await User.findOne();
    if (!firstUser) {
      throw new Error('Register a user before seeding sample auctions.');
    }

    const sampleAuctions = createSampleAuctions(firstUser._id);

    const result = await Auction.bulkWrite(
      sampleAuctions.map((auction) => ({
        updateOne: {
          filter: { title: auction.title },
          update: { $setOnInsert: auction },
          upsert: true
        }
      }))
    );
    console.log(`Sample auctions seeded: ${result.upsertedCount} added, existing auctions preserved.`);

    process.exit(0);
  } catch (err) {
    console.error('Seeding failed:', err);
    process.exit(1);
  }
};

seedDB();
