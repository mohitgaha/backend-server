const express = require('express');
const router = express.Router();
const userRoutes = require('./userRoutes');

// Welcome message
router.get('/', (req, res) => {
  res.status(200).json({
    success: true,
    message: 'Welcome to the Node.js Backend API'
  });
});

// Health check endpoint
router.get('/health', (req, res) => {
  res.status(200).json({
    success: true,
    status: 'UP',
    uptime: process.uptime(),
    timestamp: Date.now()
  });
});

// API routes
router.use('/api/users', userRoutes);

module.exports = router;
