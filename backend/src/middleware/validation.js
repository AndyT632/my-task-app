const { TaskValidation } = require('../models/Task');

/**
 * Middleware for validating task creation requests
 */
const validateTaskCreation = (req, res, next) => {
  const { title, description } = req.body;

  // Check if request body exists
  if (!req.body || Object.keys(req.body).length === 0) {
    return res.status(400).json({
      success: false,
      error: 'Request body is required'
    });
  }

  // Validate task data
  const validation = TaskValidation.validateTaskData({ title, description });
  
  if (!validation.isValid) {
    return res.status(400).json({
      success: false,
      error: validation.errors.join(', ')
    });
  }

  next();
};

/**
 * Middleware for validating task ID parameters
 */
const validateTaskId = (req, res, next) => {
  const { id } = req.params;

  if (!id || typeof id !== 'string' || id.trim() === '') {
    return res.status(400).json({
      success: false,
      error: 'Valid task ID is required'
    });
  }

  // Basic UUID format validation (optional but good practice)
  const uuidRegex = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
  if (!uuidRegex.test(id)) {
    return res.status(400).json({
      success: false,
      error: 'Invalid task ID format'
    });
  }

  next();
};

/**
 * Middleware for validating search query parameters
 */
const validateSearchQuery = (req, res, next) => {
  const { search } = req.query;

  // Search is optional, but if provided should be a string
  if (search !== undefined) {
    if (typeof search !== 'string') {
      return res.status(400).json({
        success: false,
        error: 'Search query must be a string'
      });
    }

    // Limit search query length to prevent abuse
    if (search.length > 100) {
      return res.status(400).json({
        success: false,
        error: 'Search query cannot exceed 100 characters'
      });
    }
  }

  next();
};

module.exports = {
  validateTaskCreation,
  validateTaskId,
  validateSearchQuery
};