const jwt = require('jsonwebtoken');
const config = require('../config/env');
const logger = require('./logger');

const authenticate = (req, res, next) => {
  // Get token from header
  const authHeader = req.headers.authorization;
  
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({
      success: false,
      error: 'No token provided, authorization denied'
    });
  }

  const token = authHeader.split(' ')[1];

  try {
    // Verify token
    const decoded = jwt.verify(token, config.jwt.secret);
    
    // Add user from payload to request object
    req.user = decoded;
    next();
  } catch (err) {
    logger.error(`Auth Error: ${err.message}`);
    res.status(401).json({
      success: false,
      error: 'Token is not valid'
    });
  }
};

module.exports = {
  authenticate
};
