const rateLimit = require('express-rate-limit');

/**
 * General API rate limiter
 * Protects against brute force and DoS attacks
 */
const apiLimiter = rateLimit({
  windowMs: parseInt(process.env.RATE_LIMIT_WINDOW_MS) || 15 * 60 * 1000, // 15 minutes default
  max: parseInt(process.env.RATE_LIMIT_MAX_REQUESTS) || 100, // limit each IP to 100 requests per windowMs
  message: {
    success: false,
    message: 'Too many requests from this IP, please try again later.'
  },
  standardHeaders: true, // Return rate limit info in the `RateLimit-*` headers
  legacyHeaders: false, // Disable the `X-RateLimit-*` headers
});

/**
 * Stricter rate limiter for write operations (POST, PUT, DELETE)
 * Protects against spam and abuse
 */
const strictLimiter = rateLimit({
  windowMs: parseInt(process.env.STRICT_RATE_LIMIT_WINDOW_MS) || 15 * 60 * 1000, // 15 minutes
  max: parseInt(process.env.STRICT_RATE_LIMIT_MAX_REQUESTS) || 30, // limit each IP to 30 writes per windowMs
  message: {
    success: false,
    message: 'Too many write requests from this IP, please try again later.'
  },
  standardHeaders: true,
  legacyHeaders: false,
  // Only apply to write operations
  skip: (req) => req.method === 'GET'
});

module.exports = {
  apiLimiter,
  strictLimiter
};
