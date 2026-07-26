const express = require('express');
const router = express.Router();
const { getAuctions, getAuctionById, createAuction, placeBid } = require('../controllers/auctionController');
const authMiddleware = require('../middleware/authMiddleware');

// @route   GET api/auctions
// @desc    Get all active auctions
// @access  Public
router.get('/', getAuctions);

// @route   GET api/auctions/:id
// @desc    Get a single auction by ID
// @access  Public
router.get('/:id', getAuctionById);

// @route   POST api/auctions
// @desc    Create a new auction item
// @access  Private (requires login)
router.post('/', authMiddleware, createAuction);

// @route   POST api/auctions/:id/bid
// @desc    Place a bid on an auction item via HTTP API
// @access  Private (requires login)
router.post('/:id/bid', authMiddleware, placeBid);

module.exports = router;