const logger = require('./logger');
const config = require('../config/env');

// Catch 404 and forward to error handler
const notFoundHandler = (req, res, next) => {
  const error = new Error(`Not Found - ${req.originalUrl}`);
  error.status = 404;
  next(error);
};

// Global error handler
const globalErrorHandler = (err, req, res, next) => {
  // Log the error
  logger.error(`${err.status || 500} - ${err.message} - ${req.originalUrl} - ${req.method} - ${req.ip}`);
  if (err.stack) {
    logger.error(err.stack);
  }

  const statusCode = err.status || 500;
  
  res.status(statusCode).json({
    success: false,
    error: {
      message: err.message || 'Internal Server Error',
      // Include stack trace only in development
      stack: config.env === 'development' ? err.stack : undefined,
    }
  });
};

module.exports = {
  notFoundHandler,
  globalErrorHandler
};
