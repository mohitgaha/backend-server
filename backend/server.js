const app = require('./app');
const config = require('./config/env');
const logger = require('./middleware/logger');

// Start the server
const server = app.listen(config.port, () => {
  logger.info(`Server running in ${config.env} mode on port ${config.port}`);
});

// Handle graceful shutdown
const shutdown = () => {
  logger.info('SIGTERM/SIGINT received. Shutting down gracefully...');
  
  server.close(() => {
    logger.info('HTTP server closed.');
    
    // If you have a database connection, close it here.
    // e.g., mongoose.connection.close(false, () => {
    //   logger.info('MongoDB connection closed.');
    //   process.exit(0);
    // });
    
    process.exit(0);
  });

  // Force close if it takes too long (e.g., 10 seconds)
  setTimeout(() => {
    logger.error('Could not close connections in time, forcefully shutting down');
    process.exit(1);
  }, 10000);
};

process.on('SIGTERM', shutdown);
process.on('SIGINT', shutdown);

// Handle unhandled promise rejections
process.on('unhandledRejection', (err, promise) => {
  logger.error(`Unhandled Rejection: ${err.message}`);
  // Close server & exit process
  server.close(() => process.exit(1));
});

// Handle uncaught exceptions
process.on('uncaughtException', (err) => {
  logger.error(`Uncaught Exception: ${err.message}`);
  // Close server & exit process
  server.close(() => process.exit(1));
});
