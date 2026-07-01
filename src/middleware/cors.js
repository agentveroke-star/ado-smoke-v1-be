/**
 * CORS middleware configuration
 * Configures Cross-Origin Resource Sharing for the API
 */

const cors = require('cors');

/**
 * Get CORS configuration based on environment
 * @returns {Object} CORS options object
 */
const getCorsOptions = () => {
  const origin = process.env.CORS_ORIGIN || 'http://localhost:3000';
  
  return {
    origin,
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization'],
    credentials: true,
    maxAge: 86400, // 24 hours in seconds
    optionsSuccessStatus: 200
  };
};

/**
 * CORS middleware instance
 */
const corsMiddleware = cors(getCorsOptions());

/**
 * Handle preflight requests explicitly
 * @param {Object} req - Express request object
 * @param {Object} res - Express response object
 * @param {Function} next - Express next middleware function
 */
const handlePreflight = (req, res, next) => {
  if (req.method === 'OPTIONS') {
    res.status(200).end();
    return;
  }
  next();
};

module.exports = {
  corsMiddleware,
  handlePreflight
};
