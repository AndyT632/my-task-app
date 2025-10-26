const express = require('express');
const { taskController } = require('../controllers/taskController');
const { 
  validateTaskCreation, 
  validateTaskId, 
  validateSearchQuery 
} = require('../middleware/validation');

const router = express.Router();

/**
 * Task routes
 * Base path: /api/tasks
 */

// GET /api/tasks/stats - Get task statistics (must come before /:id route)
router.get('/stats', taskController.getTaskStats.bind(taskController));

// GET /api/tasks?search=query - Get all tasks or search tasks
router.get('/', 
  validateSearchQuery,
  taskController.getAllTasks.bind(taskController)
);

// GET /api/tasks/:id - Get a single task by ID
router.get('/:id', 
  validateTaskId,
  taskController.getTaskById.bind(taskController)
);

// POST /api/tasks - Create a new task
router.post('/', 
  validateTaskCreation,
  taskController.createTask.bind(taskController)
);

// DELETE /api/tasks/clear - Clear all tasks (for testing)
router.delete('/clear', taskController.clearAllTasks.bind(taskController));

// DELETE /api/tasks/:id - Delete a task by ID
router.delete('/:id', 
  validateTaskId,
  taskController.deleteTask.bind(taskController)
);

module.exports = router;