const API_BASE_URL = 'http://localhost:3001/api';

// Helper function for making HTTP requests with error handling
const makeRequest = async (url, options = {}) => {
  try {
    const response = await fetch(url, {
      headers: {
        'Content-Type': 'application/json',
        ...options.headers,
      },
      ...options,
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw new Error(errorData.error || `HTTP error! status: ${response.status}`);
    }

    return await response.json();
  } catch (error) {
    if (error.name === 'TypeError' && error.message.includes('fetch')) {
      throw new Error('Network error: Unable to connect to server');
    }
    throw error;
  }
};

export const taskService = {
  // GET /api/tasks - Retrieve all tasks or filtered tasks
  async getTasks(searchQuery = '') {
    const url = searchQuery 
      ? `${API_BASE_URL}/tasks?search=${encodeURIComponent(searchQuery)}`
      : `${API_BASE_URL}/tasks`;
    
    const response = await makeRequest(url);
    return response.data || response; // Handle both wrapped and direct responses
  },

  // POST /api/tasks - Create a new task
  async createTask(taskData) {
    const response = await makeRequest(`${API_BASE_URL}/tasks`, {
      method: 'POST',
      body: JSON.stringify(taskData),
    });
    return response.data || response; // Handle both wrapped and direct responses
  },

  // DELETE /api/tasks/:id - Delete a specific task
  async deleteTask(taskId) {
    const response = await makeRequest(`${API_BASE_URL}/tasks/${taskId}`, {
      method: 'DELETE',
    });
    return response;
  },
};