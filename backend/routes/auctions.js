const express = require('express');
const router = express.Router();
const { getAuctions, getAuctionById, createAuction, placeBid, deleteAuction, endAuction, updateAuction } = require('../controllers/auctionController');
const { authMiddleware } = require('../middleware/authMiddleware');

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

// @route   PUT api/auctions/:id
// @desc    Update an auction item (Admin or Seller only)
// @access  Private
router.put('/:id', authMiddleware, updateAuction);

// @route   DELETE api/auctions/:id
// @desc    Delete an auction item (Admin or Seller only)
// @access  Private
router.delete('/:id', authMiddleware, deleteAuction);

// @route   POST api/auctions/:id/end
// @desc    End an auction immediately (Admin or Seller only)
// @access  Private
router.post('/:id/end', authMiddleware, endAuction);

module.exports = router;