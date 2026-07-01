/**
 * Hello Routes
 * Defines API routes for hello endpoints
 */

const express = require('express');
const router = express.Router();
const { getHello, getHealth } = require('../controllers/helloController');

/**
 * @route GET /api/hello
 * @desc Get hello message
 * @access Public
 * @returns {Object} JSON response with message and service name
 */
router.get('/hello', getHello);

/**
 * @route GET /api/health
 * @desc Get service health status
 * @access Public
 * @returns {Object} JSON response with health status
 */
router.get('/health', getHealth);

module.exports = router;
