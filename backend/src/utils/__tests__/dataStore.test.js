const { DataStore } = require('../dataStore');

describe('DataStore', () => {
  let dataStore;

  beforeEach(() => {
    dataStore = new DataStore();
  });

  describe('create', () => {
    test('should create a new task with valid data', () => {
      const taskData = { title: 'Test Task', description: 'Test Description' };
      const task = dataStore.create(taskData);
      
      expect(task.id).toBeDefined();
      expect(task.title).toBe('Test Task');
      expect(task.description).toBe('Test Description');
      expect(task.createdAt).toBeInstanceOf(Date);
      expect(dataStore.count()).toBe(1);
    });

    test('should create task with title only', () => {
      const taskData = { title: 'Test Task' };
      const task = dataStore.create(taskData);
      
      expect(task.title).toBe('Test Task');
      expect(task.description).toBe('');
      expect(dataStore.count()).toBe(1);
    });

    test('should store task and make it retrievable', () => {
      const taskData = { title: 'Test Task', description: 'Test Description' };
      const task = dataStore.create(taskData);
      
      const retrieved = dataStore.getById(task.id);
      expect(retrieved).toBe(task);
    });
  });

  describe('getAll', () => {
    beforeEach(() => {
      dataStore.create({ title: 'First Task', description: 'First description' });
      dataStore.create({ title: 'Second Task', description: 'Second description' });
      dataStore.create({ title: 'Third Task', description: 'Third description' });
    });

    test('should return all tasks when no search query provided', () => {
      const tasks = dataStore.getAll();
      
      expect(tasks).toHaveLength(3);
      expect(tasks.map(t => t.title)).toContain('First Task');
      expect(tasks.map(t => t.title)).toContain('Second Task');
      expect(tasks.map(t => t.title)).toContain('Third Task');
    });

    test('should return all tasks when empty search query provided', () => {
      const tasks = dataStore.getAll('');
      
      expect(tasks).toHaveLength(3);
    });

    test('should return all tasks when whitespace search query provided', () => {
      const tasks = dataStore.getAll('   ');
      
      expect(tasks).toHaveLength(3);
    });

    test('should return empty array when no tasks exist', () => {
      const emptyStore = new DataStore();
      const tasks = emptyStore.getAll();
      
      expect(tasks).toEqual([]);
    });
  });

  describe('getById', () => {
    test('should return task when ID exists', () => {
      const taskData = { title: 'Test Task', description: 'Test Description' };
      const createdTask = dataStore.create(taskData);
      
      const retrieved = dataStore.getById(createdTask.id);
      
      expect(retrieved).toBe(createdTask);
      expect(retrieved.title).toBe('Test Task');
    });

    test('should return null when ID does not exist', () => {
      const retrieved = dataStore.getById('non-existent-id');
      
      expect(retrieved).toBeNull();
    });

    test('should return null for undefined ID', () => {
      const retrieved = dataStore.getById(undefined);
      
      expect(retrieved).toBeNull();
    });
  });

  describe('delete', () => {
    test('should delete existing task and return true', () => {
      const task = dataStore.create({ title: 'Test Task' });
      const initialCount = dataStore.count();
      
      const deleted = dataStore.delete(task.id);
      
      expect(deleted).toBe(true);
      expect(dataStore.count()).toBe(initialCount - 1);
      expect(dataStore.getById(task.id)).toBeNull();
    });

    test('should return false when trying to delete non-existent task', () => {
      const deleted = dataStore.delete('non-existent-id');
      
      expect(deleted).toBe(false);
    });

    test('should not affect other tasks when deleting one', () => {
      const task1 = dataStore.create({ title: 'Task 1' });
      const task2 = dataStore.create({ title: 'Task 2' });
      
      dataStore.delete(task1.id);
      
      expect(dataStore.getById(task2.id)).toBe(task2);
      expect(dataStore.count()).toBe(1);
    });
  });

  describe('count', () => {
    test('should return 0 for empty store', () => {
      expect(dataStore.count()).toBe(0);
    });

    test('should return correct count after adding tasks', () => {
      dataStore.create({ title: 'Task 1' });
      expect(dataStore.count()).toBe(1);
      
      dataStore.create({ title: 'Task 2' });
      expect(dataStore.count()).toBe(2);
    });

    test('should return correct count after deleting tasks', () => {
      const task1 = dataStore.create({ title: 'Task 1' });
      const task2 = dataStore.create({ title: 'Task 2' });
      
      dataStore.delete(task1.id);
      expect(dataStore.count()).toBe(1);
      
      dataStore.delete(task2.id);
      expect(dataStore.count()).toBe(0);
    });
  });

  describe('clear', () => {
    test('should remove all tasks', () => {
      dataStore.create({ title: 'Task 1' });
      dataStore.create({ title: 'Task 2' });
      dataStore.create({ title: 'Task 3' });
      
      dataStore.clear();
      
      expect(dataStore.count()).toBe(0);
      expect(dataStore.getAll()).toEqual([]);
    });

    test('should work on empty store', () => {
      dataStore.clear();
      
      expect(dataStore.count()).toBe(0);
    });
  });

  describe('exists', () => {
    test('should return true for existing task', () => {
      const task = dataStore.create({ title: 'Test Task' });
      
      expect(dataStore.exists(task.id)).toBe(true);
    });

    test('should return false for non-existent task', () => {
      expect(dataStore.exists('non-existent-id')).toBe(false);
    });

    test('should return false after task is deleted', () => {
      const task = dataStore.create({ title: 'Test Task' });
      dataStore.delete(task.id);
      
      expect(dataStore.exists(task.id)).toBe(false);
    });
  });
});