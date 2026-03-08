const { errorResponse } = require('../utils/responseHandler');

/**
 * Global error handling middleware
 * Enhanced to prevent stack trace exposure in production
 */
const errorHandler = (err, req, res, next) => {
  // Log full error details server-side (never send to client in production)
  if (process.env.NODE_ENV === 'production') {
    console.error('Error:', err.message);
  } else {
    console.error('Error:', err.stack);
  }
  
  // MongoDB CastError - Invalid ObjectId
  if (err.name === 'CastError' && err.kind === 'ObjectId') {
    return errorResponse(res, 400, 'Invalid student ID format');
  }
  
  // MongoDB Validation Error
  if (err.name === 'ValidationError') {
    return errorResponse(res, 400, err.message);
  }
  
  // MongoDB connection timeout
  if (err.name === 'MongooseError' && err.message.includes('buffering timed out')) {
    return errorResponse(res, 503, 'Database connection error. Please check MongoDB connection and whitelist your IP in MongoDB Atlas.');
  }

  // MongoDB network error
  if (err.name === 'MongoNetworkError' || (err.message && err.message.includes('ECONNREFUSED'))) {
    return errorResponse(res, 503, 'Cannot connect to database. Please ensure MongoDB is running.');
  }

  // Duplicate key error
  if (err.code === 11000) {
    const field = Object.keys(err.keyPattern)[0];
    return errorResponse(res, 409, `Duplicate ${field}. This ${field} already exists.`);
  }
  
  const statusCode = err.statusCode || 500;
  const message = err.message || 'Internal Server Error';
  
  // SECURITY: Never expose stack traces in production
  const responseData = {
    success: false,
    message: process.env.NODE_ENV === 'production' ? 'An error occurred processing your request' : message
  };
  
  // Only include stack trace in development mode
  if (process.env.NODE_ENV === 'development') {
    responseData.stack = err.stack;
  }
  
  return res.status(statusCode).json(responseData);
};

/**
 * 404 Not Found handler
 */
const notFoundHandler = (req, res, next) => {
  return errorResponse(res, 404, `Route ${req.originalUrl} not found`);
};

module.exports = {
  errorHandler,
  notFoundHandler
};
