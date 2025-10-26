const { Task } = require('../models/Task');

/**
 * In-memory data store for managing tasks
 */
class DataStore {
  constructor() {
    this.tasks = new Map(); // Using Map for O(1) lookups by ID
  }

  /**
   * Create a new task
   * @param {Object} taskData - Task data object
   * @param {string} taskData.title - Task title
   * @param {string} [taskData.description] - Task description
   * @returns {Task} Created task instance
   */
  create(taskData) {
    const task = Task.fromData(taskData);
    this.tasks.set(task.id, task);
    return task;
  }

  /**
   * Get all tasks or search tasks by query
   * @param {string} [searchQuery] - Optional search query to filter tasks
   * @returns {Task[]} Array of tasks matching the criteria
   */
  getAll(searchQuery = '') {
    const allTasks = Array.from(this.tasks.values());
    
    if (!searchQuery || searchQuery.trim() === '') {
      return allTasks;
    }
    
    const query = searchQuery.toLowerCase().trim();
    return allTasks.filter(task => 
      task.title.toLowerCase().includes(query) || 
      task.description.toLowerCase().includes(query)
    );
  }

  /**
   * Get a task by ID
   * @param {string} id - Task ID
   * @returns {Task|null} Task instance or null if not found
   */
  getById(id) {
    return this.tasks.get(id) || null;
  }

  /**
   * Delete a task by ID
   * @param {string} id - Task ID
   * @returns {boolean} True if task was deleted, false if not found
   */
  delete(id) {
    return this.tasks.delete(id);
  }

  /**
   * Get the total number of tasks
   * @returns {number} Total task count
   */
  count() {
    return this.tasks.size;
  }

  /**
   * Clear all tasks (useful for testing)
   */
  clear() {
    this.tasks.clear();
  }

  /**
   * Check if a task exists by ID
   * @param {string} id - Task ID
   * @returns {boolean} True if task exists
   */
  exists(id) {
    return this.tasks.has(id);
  }
}

// Create and export a singleton instance
const dataStore = new DataStore();

module.exports = { DataStore, dataStore };