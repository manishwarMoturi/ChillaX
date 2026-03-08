const mongoose = require('mongoose');
const { successResponse } = require('../utils/responseHandler');

/**
 * Health check controller
 * GET /health
 */
const healthCheck = (req, res) => {
  const dbStatus = mongoose.connection.readyState === 1 ? 'connected' : 'disconnected';
  
  const healthData = {
    status: 'OK',
    timestamp: new Date().toISOString(),
    uptime: process.uptime(),
    environment: process.env.NODE_ENV || 'development',
    database: {
      status: dbStatus,
      name: mongoose.connection.name || 'N/A'
    },
    server: {
      nodeVersion: process.version,
      platform: process.platform
    }
  };
  
  return successResponse(res, 200, 'Server is healthy', healthData);
};

module.exports = {
  healthCheck
};
