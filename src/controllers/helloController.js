/**
 * Hello Controller
 * Contains business logic for the hello endpoint
 */

/**
 * Get hello message
 * Returns a static JSON response with service information
 * @param {Object} req - Express request object
 * @param {Object} res - Express response object
 */
const getHello = (req, res) => {
  try {
    // Log the request for observability
    console.log(`[${new Date().toISOString()}] GET /api/hello - Request received`);
    
    // Create response object according to API contract
    const response = {
      message: 'hello',
      service: 'ado-smoke-v1'
    };
    
    // Send response
    res.status(200).json(response);
    
    // Log successful response
    console.log(`[${new Date().toISOString()}] GET /api/hello - Response sent:`, response);
  } catch (error) {
    // Log any unexpected errors
    console.error(`[${new Date().toISOString()}] GET /api/hello - Error:`, error);
    
    // Send error response
    res.status(500).json({
      error: 'Internal server error',
      message: 'An unexpected error occurred'
    });
  }
};

/**
 * Health check endpoint
 * Can be used for monitoring and pipeline verification
 * @param {Object} req - Express request object
 * @param {Object} res - Express response object
 */
const getHealth = (req, res) => {
  try {
    const healthStatus = {
      status: 'healthy',
      timestamp: new Date().toISOString(),
      service: 'ado-smoke-v1-backend',
      version: '1.0.0'
    };
    
    res.status(200).json(healthStatus);
  } catch (error) {
    console.error(`[${new Date().toISOString()}] GET /health - Error:`, error);
    res.status(500).json({
      status: 'unhealthy',
      error: 'Internal server error'
    });
  }
};

module.exports = {
  getHello,
  getHealth
};
