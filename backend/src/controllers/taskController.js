const { taskService } = require('../services/taskService');

/**
 * Task controller handling HTTP requests for task operations
 */
class TaskController {
  /**
   * Get all tasks or search tasks
   * GET /api/tasks?search=query
   */
  async getAllTasks(req, res) {
    try {
      const { search } = req.query;
      const result = await taskService.getAllTasks(search);

      if (result.success) {
        res.status(200).json({
          success: true,
          data: result.data,
          count: result.data.length
        });
      } else {
        res.status(500).json({
          success: false,
          error: result.error
        });
      }
    } catch (error) {
      console.error('Error in getAllTasks:', error);
      res.status(500).json({
        success: false,
        error: 'Internal server error'
      });
    }
  }

  /**
   * Get a single task by ID
   * GET /api/tasks/:id
   */
  async getTaskById(req, res) {
    try {
      const { id } = req.params;
      const result = await taskService.getTaskById(id);

      if (result.success) {
        res.status(200).json({
          success: true,
          data: result.data
        });
      } else {
        const statusCode = result.error === 'Task not found' ? 404 : 500;
        res.status(statusCode).json({
          success: false,
          error: result.error
        });
      }
    } catch (error) {
      console.error('Error in getTaskById:', error);
      res.status(500).json({
        success: false,
        error: 'Internal server error'
      });
    }
  }

  /**
   * Create a new task
   * POST /api/tasks
   */
  async createTask(req, res) {
    try {
      const { title, description } = req.body;
      const result = await taskService.createTask({ title, description });

      if (result.success) {
        res.status(201).json({
          success: true,
          data: result.data,
          message: 'Task created successfully'
        });
      } else {
        res.status(400).json({
          success: false,
          error: result.error
        });
      }
    } catch (error) {
      console.error('Error in createTask:', error);
      res.status(500).json({
        success: false,
        error: 'Internal server error'
      });
    }
  }

  /**
   * Delete a task by ID
   * DELETE /api/tasks/:id
   */
  async deleteTask(req, res) {
    try {
      const { id } = req.params;
      const result = await taskService.deleteTask(id);

      if (result.success) {
        res.status(200).json({
          success: true,
          data: result.data
        });
      } else {
        const statusCode = result.error === 'Task not found' ? 404 : 500;
        res.status(statusCode).json({
          success: false,
          error: result.error
        });
      }
    } catch (error) {
      console.error('Error in deleteTask:', error);
      res.status(500).json({
        success: false,
        error: 'Internal server error'
      });
    }
  }

  /**
   * Get task statistics
   * GET /api/tasks/stats
   */
  async getTaskStats(req, res) {
    try {
      const result = await taskService.getTaskStats();

      if (result.success) {
        res.status(200).json({
          success: true,
          data: result.data
        });
      } else {
        res.status(500).json({
          success: false,
          error: result.error
        });
      }
    } catch (error) {
      console.error('Error in getTaskStats:', error);
      res.status(500).json({
        success: false,
        error: 'Internal server error'
      });
    }
  }

  /**
   * Clear all tasks (for testing purposes)
   * DELETE /api/tasks/clear
   */
  async clearAllTasks(req, res) {
    try {
      const result = await taskService.clearAllTasks();

      if (result.success) {
        res.status(200).json({
          success: true,
          message: 'All tasks cleared successfully'
        });
      } else {
        res.status(500).json({
          success: false,
          error: result.error
        });
      }
    } catch (error) {
      console.error('Error in clearAllTasks:', error);
      res.status(500).json({
        success: false,
        error: 'Internal server error'
      });
    }
  }
}

// Create and export singleton instance
const taskController = new TaskController();

module.exports = { TaskController, taskController };