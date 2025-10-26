const { v4: uuidv4 } = require('uuid');

/**
 * Task model class representing a user task
 */
class Task {
  constructor(title, description = '') {
    this.id = uuidv4();
    this.title = title;
    this.description = description;
    this.createdAt = new Date();
  }

  /**
   * Create a Task instance from plain object data
   * @param {Object} data - Task data object
   * @param {string} data.title - Task title
   * @param {string} [data.description] - Task description
   * @returns {Task} New Task instance
   */
  static fromData(data) {
    const task = new Task(data.title, data.description);
    return task;
  }

  /**
   * Convert Task instance to plain object
   * @returns {Object} Plain object representation
   */
  toJSON() {
    return {
      id: this.id,
      title: this.title,
      description: this.description,
      createdAt: this.createdAt
    };
  }
}

/**
 * Validation functions for Task data
 */
const TaskValidation = {
  /**
   * Validate task title
   * @param {string} title - Title to validate
   * @returns {Object} Validation result with isValid and error properties
   */
  validateTitle(title) {
    if (!title || typeof title !== 'string') {
      return { isValid: false, error: 'Title is required' };
    }
    
    if (title.trim().length === 0) {
      return { isValid: false, error: 'Title cannot be empty' };
    }
    
    if (title.length > 100) {
      return { isValid: false, error: 'Title cannot exceed 100 characters' };
    }
    
    return { isValid: true };
  },

  /**
   * Validate task description
   * @param {string} description - Description to validate
   * @returns {Object} Validation result with isValid and error properties
   */
  validateDescription(description) {
    if (description && typeof description !== 'string') {
      return { isValid: false, error: 'Description must be a string' };
    }
    
    if (description && description.length > 500) {
      return { isValid: false, error: 'Description cannot exceed 500 characters' };
    }
    
    return { isValid: true };
  },

  /**
   * Validate complete task data
   * @param {Object} data - Task data to validate
   * @param {string} data.title - Task title
   * @param {string} [data.description] - Task description
   * @returns {Object} Validation result with isValid and errors properties
   */
  validateTaskData(data) {
    const errors = [];
    
    const titleValidation = this.validateTitle(data.title);
    if (!titleValidation.isValid) {
      errors.push(titleValidation.error);
    }
    
    const descriptionValidation = this.validateDescription(data.description);
    if (!descriptionValidation.isValid) {
      errors.push(descriptionValidation.error);
    }
    
    return {
      isValid: errors.length === 0,
      errors: errors
    };
  }
};

module.exports = { Task, TaskValidation };