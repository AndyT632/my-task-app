import React, { useState, useEffect } from 'react';
import AddTaskForm from './AddTaskForm';
import SearchComponent from './SearchComponent';
import TaskList from './TaskList';
import { taskService } from '../services/taskService';

function TaskManagerApp() {
  const [tasks, setTasks] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Load tasks on component mount and when search query changes
  useEffect(() => {
    loadTasks();
  }, [searchQuery]);

  // Load tasks from API
  const loadTasks = async () => {
    setLoading(true);
    setError(null);
    
    try {
      const tasksData = await taskService.getTasks(searchQuery);
      setTasks(Array.isArray(tasksData) ? tasksData : []);
    } catch (err) {
      setError(err.message || 'Failed to load tasks');
      console.error('Error loading tasks:', err);
    } finally {
      setLoading(false);
    }
  };

  // Add new task
  const handleAddTask = async (taskData) => {
    setError(null);
    
    try {
      const newTask = await taskService.createTask(taskData);
      
      // If we're not searching, add the task to the current list
      // If we are searching, reload to ensure proper filtering
      if (!searchQuery) {
        setTasks(prevTasks => [newTask, ...prevTasks]);
      } else {
        await loadTasks();
      }
    } catch (err) {
      const errorMessage = err.message || 'Failed to add task';
      setError(errorMessage);
      throw new Error(errorMessage); // Re-throw for form error handling
    }
  };

  // Delete task
  const handleDeleteTask = async (taskId) => {
    setError(null);
    
    try {
      await taskService.deleteTask(taskId);
      setTasks(prevTasks => prevTasks.filter(task => task.id !== taskId));
    } catch (err) {
      setError(err.message || 'Failed to delete task');
      console.error('Error deleting task:', err);
    }
  };

  // Update search query
  const handleSearchChange = (query) => {
    setSearchQuery(query);
  };

  return (
    <div className="task-manager-app">
      <header className="app-header">
        <h1>Task Manager</h1>
        <p className="app-subtitle">Manage your tasks efficiently</p>
      </header>

      <main className="app-main" role="main">
        {/* Global error display */}
        {error && (
          <div className="error-banner" role="alert" aria-live="polite">
            <span className="error-icon" aria-hidden="true">⚠️</span>
            <span className="error-message">{error}</span>
            <button 
              className="error-dismiss"
              onClick={() => setError(null)}
              aria-label="Dismiss error message"
              type="button"
            >
              ×
            </button>
          </div>
        )}

        {/* Add Task Form */}
        <section className="add-task-section" aria-labelledby="add-task-heading">
          <AddTaskForm onAddTask={handleAddTask} />
        </section>

        {/* Search Component */}
        <section className="search-section" aria-labelledby="search-heading">
          <h2 id="search-heading" className="visually-hidden">Search Tasks</h2>
          <SearchComponent 
            searchQuery={searchQuery}
            onSearchChange={handleSearchChange}
          />
        </section>

        {/* Loading indicator */}
        {loading && (
          <div className="loading-indicator" role="status" aria-live="polite" data-testid="loading-indicator">
            <div className="loading-spinner" aria-hidden="true"></div>
            <span className="loading-text">Loading tasks...</span>
          </div>
        )}

        {/* Task List */}
        <section className="task-list-section" aria-labelledby="task-list-heading">
          <h2 id="task-list-heading" className="visually-hidden">Your Tasks</h2>
          <TaskList 
            tasks={tasks}
            onDeleteTask={handleDeleteTask}
            searchQuery={searchQuery}
          />
        </section>
      </main>

      {/* Skip to main content link for accessibility */}
      <a href="#main-content" className="skip-link">Skip to main content</a>
    </div>
  );
}

export default TaskManagerApp;