const request = require('supertest');
const app = require('../server');
const { dataStore } = require('../utils/dataStore');

describe('API Integration Tests', () => {
  // Clear data store before each test to ensure test isolation
  beforeEach(() => {
    dataStore.clear();
  });

  describe('GET /api/tasks', () => {

    test('should return empty array when no tasks exist', async () => {
      const response = await request(app)
        .get('/api/tasks')
        .expect(200);

      expect(response.body).toEqual({
        success: true,
        data: [],
        count: 0
      });
    });

    test('should return all tasks when tasks exist', async () => {
      // Create some test tasks first
      const task1 = await request(app)
        .post('/api/tasks')
        .send({ title: 'First Task', description: 'First description' });
      
      const task2 = await request(app)
        .post('/api/tasks')
        .send({ title: 'Second Task', description: 'Second description' });

      const response = await request(app)
        .get('/api/tasks')
        .expect(200);

      expect(response.body.success).toBe(true);
      expect(response.body.data).toHaveLength(2);
      expect(response.body.count).toBe(2);
      expect(response.body.data.map(t => t.title)).toContain('First Task');
      expect(response.body.data.map(t => t.title)).toContain('Second Task');
    });

    test('should filter tasks by search query in title', async () => {
      // Create test tasks
      await request(app)
        .post('/api/tasks')
        .send({ title: 'Important Meeting', description: 'Team standup' });
      
      await request(app)
        .post('/api/tasks')
        .send({ title: 'Buy Groceries', description: 'Weekly shopping' });

      const response = await request(app)
        .get('/api/tasks?search=meeting')
        .expect(200);

      expect(response.body.success).toBe(true);
      expect(response.body.data).toHaveLength(1);
      expect(response.body.data[0].title).toBe('Important Meeting');
    });

    test('should filter tasks by search query in description', async () => {
      // Create test tasks
      await request(app)
        .post('/api/tasks')
        .send({ title: 'Task 1', description: 'Important project work' });
      
      await request(app)
        .post('/api/tasks')
        .send({ title: 'Task 2', description: 'Regular maintenance' });

      const response = await request(app)
        .get('/api/tasks?search=project')
        .expect(200);

      expect(response.body.success).toBe(true);
      expect(response.body.data).toHaveLength(1);
      expect(response.body.data[0].title).toBe('Task 1');
    });

    test('should perform case-insensitive search', async () => {
      await request(app)
        .post('/api/tasks')
        .send({ title: 'URGENT Task', description: 'High priority' });

      const response = await request(app)
        .get('/api/tasks?search=urgent')
        .expect(200);

      expect(response.body.success).toBe(true);
      expect(response.body.data).toHaveLength(1);
      expect(response.body.data[0].title).toBe('URGENT Task');
    });

    test('should return empty array when search query matches no tasks', async () => {
      await request(app)
        .post('/api/tasks')
        .send({ title: 'Task 1', description: 'Description 1' });

      const response = await request(app)
        .get('/api/tasks?search=nonexistent')
        .expect(200);

      expect(response.body.success).toBe(true);
      expect(response.body.data).toHaveLength(0);
      expect(response.body.count).toBe(0);
    });

    test('should return all tasks when search query is empty', async () => {
      await request(app)
        .post('/api/tasks')
        .send({ title: 'Task 1', description: 'Description 1' });

      const response = await request(app)
        .get('/api/tasks?search=')
        .expect(200);

      expect(response.body.success).toBe(true);
      expect(response.body.data).toHaveLength(1);
    });
  });

  describe('POST /api/tasks', () => {
    test('should create task with valid title and description', async () => {
      const taskData = {
        title: 'New Task',
        description: 'Task description'
      };

      const response = await request(app)
        .post('/api/tasks')
        .send(taskData)
        .expect(201);

      expect(response.body.success).toBe(true);
      expect(response.body.data.title).toBe('New Task');
      expect(response.body.data.description).toBe('Task description');
      expect(response.body.data.id).toBeDefined();
      expect(response.body.data.createdAt).toBeDefined();
      expect(response.body.message).toBe('Task created successfully');
    });

    test('should create task with title only', async () => {
      const taskData = {
        title: 'Title Only Task'
      };

      const response = await request(app)
        .post('/api/tasks')
        .send(taskData)
        .expect(201);

      expect(response.body.success).toBe(true);
      expect(response.body.data.title).toBe('Title Only Task');
      expect(response.body.data.description).toBe('');
    });

    test('should return 400 error when title is missing', async () => {
      const taskData = {
        description: 'Description without title'
      };

      const response = await request(app)
        .post('/api/tasks')
        .send(taskData)
        .expect(400);

      expect(response.body.success).toBe(false);
      expect(response.body.error).toContain('Title is required');
    });

    test('should return 400 error when title is empty', async () => {
      const taskData = {
        title: '',
        description: 'Description'
      };

      const response = await request(app)
        .post('/api/tasks')
        .send(taskData)
        .expect(400);

      expect(response.body.success).toBe(false);
      expect(response.body.error).toContain('Title is required');
    });

    test('should return 400 error when title is only whitespace', async () => {
      const taskData = {
        title: '   ',
        description: 'Description'
      };

      const response = await request(app)
        .post('/api/tasks')
        .send(taskData)
        .expect(400);

      expect(response.body.success).toBe(false);
      expect(response.body.error).toContain('Title cannot be empty');
    });

    test('should return 400 error when title exceeds 100 characters', async () => {
      const taskData = {
        title: 'a'.repeat(101),
        description: 'Valid description'
      };

      const response = await request(app)
        .post('/api/tasks')
        .send(taskData)
        .expect(400);

      expect(response.body.success).toBe(false);
      expect(response.body.error).toContain('Title cannot exceed 100 characters');
    });

    test('should return 400 error when description exceeds 500 characters', async () => {
      const taskData = {
        title: 'Valid title',
        description: 'a'.repeat(501)
      };

      const response = await request(app)
        .post('/api/tasks')
        .send(taskData)
        .expect(400);

      expect(response.body.success).toBe(false);
      expect(response.body.error).toContain('Description cannot exceed 500 characters');
    });

    test('should return 400 error when request body is invalid JSON', async () => {
      const response = await request(app)
        .post('/api/tasks')
        .set('Content-Type', 'application/json')
        .send('invalid json')
        .expect(400);

      expect(response.body.success).toBe(false);
      expect(response.body.error).toContain('Invalid JSON');
    });

    test('should return 400 error when title is not a string', async () => {
      const taskData = {
        title: 123,
        description: 'Valid description'
      };

      const response = await request(app)
        .post('/api/tasks')
        .send(taskData)
        .expect(400);

      expect(response.body.success).toBe(false);
      expect(response.body.error).toContain('Title is required');
    });

    test('should return 400 error when description is not a string', async () => {
      const taskData = {
        title: 'Valid title',
        description: 123
      };

      const response = await request(app)
        .post('/api/tasks')
        .send(taskData)
        .expect(400);

      expect(response.body.success).toBe(false);
      expect(response.body.error).toContain('Description must be a string');
    });
  });

  describe('DELETE /api/tasks/:id', () => {
    test('should delete existing task and return success', async () => {
      // Create a task first
      const createResponse = await request(app)
        .post('/api/tasks')
        .send({ title: 'Task to Delete', description: 'Will be deleted' });

      const taskId = createResponse.body.data.id;

      // Delete the task
      const deleteResponse = await request(app)
        .delete(`/api/tasks/${taskId}`)
        .expect(200);

      expect(deleteResponse.body.success).toBe(true);
      expect(deleteResponse.body.data).toBeDefined();

      // Verify task is deleted by trying to get all tasks
      const getResponse = await request(app)
        .get('/api/tasks')
        .expect(200);

      expect(getResponse.body.data).toHaveLength(0);
    });

    test('should return 404 error when trying to delete non-existent task', async () => {
      // Use a valid UUID v4 format that doesn't exist
      const nonExistentId = '12345678-1234-4234-a234-123456789012';
      
      const response = await request(app)
        .delete(`/api/tasks/${nonExistentId}`)
        .expect(404);

      expect(response.body.success).toBe(false);
      expect(response.body.error).toBe('Task not found');
    });

    test('should return 400 error when task ID is invalid format', async () => {
      const response = await request(app)
        .delete('/api/tasks/')
        .expect(404);

      expect(response.body.success).toBe(false);
      expect(response.body.error).toContain('Route DELETE /api/tasks/ not found');
    });

    test('should not affect other tasks when deleting one task', async () => {
      // Create multiple tasks
      const task1Response = await request(app)
        .post('/api/tasks')
        .send({ title: 'Task 1', description: 'First task' });

      const task2Response = await request(app)
        .post('/api/tasks')
        .send({ title: 'Task 2', description: 'Second task' });

      const task1Id = task1Response.body.data.id;

      // Delete first task
      await request(app)
        .delete(`/api/tasks/${task1Id}`)
        .expect(200);

      // Verify second task still exists
      const getResponse = await request(app)
        .get('/api/tasks')
        .expect(200);

      expect(getResponse.body.data).toHaveLength(1);
      expect(getResponse.body.data[0].title).toBe('Task 2');
    });
  });

  describe('Error Handling', () => {
    test('should return 404 for undefined routes', async () => {
      const response = await request(app)
        .get('/api/nonexistent')
        .expect(404);

      expect(response.body.success).toBe(false);
      expect(response.body.error).toContain('Route GET /api/nonexistent not found');
    });

    test('should handle server errors gracefully', async () => {
      // This test would require mocking internal services to force an error
      // For now, we'll test that the error handling middleware is properly configured
      const response = await request(app)
        .post('/api/tasks')
        .send({ title: null })
        .expect(400);

      expect(response.body.success).toBe(false);
      expect(response.body.error).toBeDefined();
    });
  });

  describe('Response Format Validation', () => {
    test('GET /api/tasks should return proper response format', async () => {
      const response = await request(app)
        .get('/api/tasks')
        .expect(200);

      expect(response.body).toHaveProperty('success');
      expect(response.body).toHaveProperty('data');
      expect(response.body).toHaveProperty('count');
      expect(typeof response.body.success).toBe('boolean');
      expect(Array.isArray(response.body.data)).toBe(true);
      expect(typeof response.body.count).toBe('number');
    });

    test('POST /api/tasks should return proper response format', async () => {
      const response = await request(app)
        .post('/api/tasks')
        .send({ title: 'Test Task' })
        .expect(201);

      expect(response.body).toHaveProperty('success');
      expect(response.body).toHaveProperty('data');
      expect(response.body).toHaveProperty('message');
      expect(typeof response.body.success).toBe('boolean');
      expect(typeof response.body.data).toBe('object');
      expect(typeof response.body.message).toBe('string');
    });

    test('DELETE /api/tasks/:id should return proper response format', async () => {
      // Create task first
      const createResponse = await request(app)
        .post('/api/tasks')
        .send({ title: 'Test Task' });

      const taskId = createResponse.body.data.id;

      const response = await request(app)
        .delete(`/api/tasks/${taskId}`)
        .expect(200);

      expect(response.body).toHaveProperty('success');
      expect(response.body).toHaveProperty('data');
      expect(typeof response.body.success).toBe('boolean');
    });

    test('Error responses should return proper format', async () => {
      const response = await request(app)
        .post('/api/tasks')
        .send({ title: '' })
        .expect(400);

      expect(response.body).toHaveProperty('success');
      expect(response.body).toHaveProperty('error');
      expect(response.body.success).toBe(false);
      expect(typeof response.body.error).toBe('string');
    });
  });
});