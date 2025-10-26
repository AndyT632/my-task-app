const { Task, TaskValidation } = require('../Task');

describe('Task Model', () => {
  describe('Task Constructor', () => {
    test('should create a task with title and description', () => {
      const task = new Task('Test Task', 'Test Description');
      
      expect(task.id).toBeDefined();
      expect(typeof task.id).toBe('string');
      expect(task.title).toBe('Test Task');
      expect(task.description).toBe('Test Description');
      expect(task.createdAt).toBeInstanceOf(Date);
    });

    test('should create a task with title only', () => {
      const task = new Task('Test Task');
      
      expect(task.id).toBeDefined();
      expect(task.title).toBe('Test Task');
      expect(task.description).toBe('');
      expect(task.createdAt).toBeInstanceOf(Date);
    });

    test('should generate unique IDs for different tasks', () => {
      const task1 = new Task('Task 1');
      const task2 = new Task('Task 2');
      
      expect(task1.id).not.toBe(task2.id);
    });
  });

  describe('Task.fromData', () => {
    test('should create task from data object with title and description', () => {
      const data = { title: 'Test Task', description: 'Test Description' };
      const task = Task.fromData(data);
      
      expect(task.title).toBe('Test Task');
      expect(task.description).toBe('Test Description');
      expect(task.id).toBeDefined();
      expect(task.createdAt).toBeInstanceOf(Date);
    });

    test('should create task from data object with title only', () => {
      const data = { title: 'Test Task' };
      const task = Task.fromData(data);
      
      expect(task.title).toBe('Test Task');
      expect(task.description).toBe('');
    });
  });

  describe('Task.toJSON', () => {
    test('should convert task to plain object', () => {
      const task = new Task('Test Task', 'Test Description');
      const json = task.toJSON();
      
      expect(json).toEqual({
        id: task.id,
        title: 'Test Task',
        description: 'Test Description',
        createdAt: task.createdAt
      });
    });
  });
});

describe('TaskValidation', () => {
  describe('validateTitle', () => {
    test('should validate valid title', () => {
      const result = TaskValidation.validateTitle('Valid Title');
      
      expect(result.isValid).toBe(true);
      expect(result.error).toBeUndefined();
    });

    test('should reject empty title', () => {
      const result = TaskValidation.validateTitle('');
      
      expect(result.isValid).toBe(false);
      expect(result.error).toBe('Title cannot be empty');
    });

    test('should reject whitespace-only title', () => {
      const result = TaskValidation.validateTitle('   ');
      
      expect(result.isValid).toBe(false);
      expect(result.error).toBe('Title cannot be empty');
    });

    test('should reject null title', () => {
      const result = TaskValidation.validateTitle(null);
      
      expect(result.isValid).toBe(false);
      expect(result.error).toBe('Title is required');
    });

    test('should reject undefined title', () => {
      const result = TaskValidation.validateTitle(undefined);
      
      expect(result.isValid).toBe(false);
      expect(result.error).toBe('Title is required');
    });

    test('should reject non-string title', () => {
      const result = TaskValidation.validateTitle(123);
      
      expect(result.isValid).toBe(false);
      expect(result.error).toBe('Title is required');
    });

    test('should reject title exceeding 100 characters', () => {
      const longTitle = 'a'.repeat(101);
      const result = TaskValidation.validateTitle(longTitle);
      
      expect(result.isValid).toBe(false);
      expect(result.error).toBe('Title cannot exceed 100 characters');
    });

    test('should accept title with exactly 100 characters', () => {
      const maxTitle = 'a'.repeat(100);
      const result = TaskValidation.validateTitle(maxTitle);
      
      expect(result.isValid).toBe(true);
    });
  });

  describe('validateDescription', () => {
    test('should validate valid description', () => {
      const result = TaskValidation.validateDescription('Valid description');
      
      expect(result.isValid).toBe(true);
      expect(result.error).toBeUndefined();
    });

    test('should accept empty description', () => {
      const result = TaskValidation.validateDescription('');
      
      expect(result.isValid).toBe(true);
    });

    test('should accept undefined description', () => {
      const result = TaskValidation.validateDescription(undefined);
      
      expect(result.isValid).toBe(true);
    });

    test('should reject non-string description', () => {
      const result = TaskValidation.validateDescription(123);
      
      expect(result.isValid).toBe(false);
      expect(result.error).toBe('Description must be a string');
    });

    test('should reject description exceeding 500 characters', () => {
      const longDescription = 'a'.repeat(501);
      const result = TaskValidation.validateDescription(longDescription);
      
      expect(result.isValid).toBe(false);
      expect(result.error).toBe('Description cannot exceed 500 characters');
    });

    test('should accept description with exactly 500 characters', () => {
      const maxDescription = 'a'.repeat(500);
      const result = TaskValidation.validateDescription(maxDescription);
      
      expect(result.isValid).toBe(true);
    });
  });

  describe('validateTaskData', () => {
    test('should validate complete valid task data', () => {
      const data = { title: 'Valid Title', description: 'Valid description' };
      const result = TaskValidation.validateTaskData(data);
      
      expect(result.isValid).toBe(true);
      expect(result.errors).toEqual([]);
    });

    test('should validate task data with title only', () => {
      const data = { title: 'Valid Title' };
      const result = TaskValidation.validateTaskData(data);
      
      expect(result.isValid).toBe(true);
      expect(result.errors).toEqual([]);
    });

    test('should collect multiple validation errors', () => {
      const data = { title: '', description: 'a'.repeat(501) };
      const result = TaskValidation.validateTaskData(data);
      
      expect(result.isValid).toBe(false);
      expect(result.errors).toContain('Title cannot be empty');
      expect(result.errors).toContain('Description cannot exceed 500 characters');
      expect(result.errors).toHaveLength(2);
    });

    test('should handle missing title', () => {
      const data = { description: 'Valid description' };
      const result = TaskValidation.validateTaskData(data);
      
      expect(result.isValid).toBe(false);
      expect(result.errors).toContain('Title is required');
    });
  });
});