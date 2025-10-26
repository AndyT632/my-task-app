const { dataStore } = require('../utils/dataStore');
const { TaskValidation } = require('../models/Task');

/**
 * Task service layer for business logic
 */
class TaskService {
  /**
   * Create a new task
   * @param {Object} taskData - Task data
   * @param {string} taskData.title - Task title
   * @param {string} [taskData.description] - Task description
   * @returns {Object} Service response with success status and data/error
   */
  async createTask(taskData) {
    try {
      // Validate task data
      const validation = TaskValidation.validateTaskData(taskData);
      if (!validation.isValid) {
        return {
          success: false,
          error: validation.errors.join(', ')
        };
      }

      // Create task
      const task = dataStore.create({
        title: taskData.title.trim(),
        description: taskData.description ? taskData.description.trim() : ''
      });

      return {
        success: true,
        data: task.toJSON()
      };
    } catch (error) {
      return {
        success: false,
        error: 'Failed to create task'
      };
    }
  }

  /**
   * Get all tasks or search tasks
   * @param {string} [searchQuery] - Optional search query
   * @returns {Object} Service response with success status and data/error
   */
  async getAllTasks(searchQuery = '') {
    try {
      const tasks = dataStore.getAll(searchQuery);
      return {
        success: true,
        data: tasks.map(task => task.toJSON())
      };
    } catch (error) {
      return {
        success: false,
        error: 'Failed to retrieve tasks'
      };
    }
  }

  /**
   * Get a task by ID
   * @param {string} id - Task ID
   * @returns {Object} Service response with success status and data/error
   */
  async getTaskById(id) {
    try {
      const task = dataStore.getById(id);
      if (!task) {
        return {
          success: false,
          error: 'Task not found'
        };
      }

      return {
        success: true,
        data: task.toJSON()
      };
    } catch (error) {
      return {
        success: false,
        error: 'Failed to retrieve task'
      };
    }
  }

  /**
   * Delete a task by ID
   * @param {string} id - Task ID
   * @returns {Object} Service response with success status and data/error
   */
  async deleteTask(id) {
    try {
      const deleted = dataStore.delete(id);
      if (!deleted) {
        return {
          success: false,
          error: 'Task not found'
        };
      }

      return {
        success: true,
        data: { message: 'Task deleted successfully' }
      };
    } catch (error) {
      return {
        success: false,
        error: 'Failed to delete task'
      };
    }
  }

  /**
   * Get task statistics
   * @returns {Object} Service response with task count
   */
  async getTaskStats() {
    try {
      const count = dataStore.count();
      return {
        success: true,
        data: { totalTasks: count }
      };
    } catch (error) {
      return {
        success: false,
        error: 'Failed to get task statistics'
      };
    }
  }

  /**
   * Clear all tasks (for testing purposes)
   * @returns {Object} Service response with success status
   */
  async clearAllTasks() {
    try {
      dataStore.clear();
      return {
        success: true,
        data: { message: 'All tasks cleared successfully' }
      };
    } catch (error) {
      return {
        success: false,
        error: 'Failed to clear tasks'
      };
    }
  }
}

// Create and export singleton instance
const taskService = new TaskService();

module.exports = { TaskService, taskService };