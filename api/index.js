require('dotenv').config();
const express = require('express');
const cors = require('cors');
const connectDB = require('../backend/config/db');

// Connect to MongoDB
connectDB();

const app = express();

app.use(cors({
  origin: '*',
  credentials: true
}));

app.use(express.json());

// API Routes
app.use('/api/auth', require('../backend/routes/auth'));
app.use('/api/auctions', require('../backend/routes/auctions'));

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date() });
});

module.exports = app;
