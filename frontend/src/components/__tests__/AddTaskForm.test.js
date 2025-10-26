import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import '@testing-library/jest-dom';
import AddTaskForm from '../AddTaskForm';

describe('AddTaskForm Component', () => {
  const mockOnAddTask = jest.fn();

  beforeEach(() => {
    jest.clearAllMocks();
  });

  test('renders form elements', () => {
    render(<AddTaskForm onAddTask={mockOnAddTask} />);
    
    expect(screen.getByText('Add New Task')).toBeInTheDocument();
    expect(screen.getByLabelText(/title/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/description/i)).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /add task/i })).toBeInTheDocument();
  });

  test('shows validation error for empty title', async () => {
    const user = userEvent.setup();
    render(<AddTaskForm onAddTask={mockOnAddTask} />);
    
    const submitButton = screen.getByRole('button', { name: /add task/i });
    await user.click(submitButton);
    
    expect(screen.getByText('Title is required')).toBeInTheDocument();
    expect(mockOnAddTask).not.toHaveBeenCalled();
  });

  test('respects maxlength attribute for title input', async () => {
    const user = userEvent.setup();
    render(<AddTaskForm onAddTask={mockOnAddTask} />);
    
    const titleInput = screen.getByLabelText(/title/i);
    const longTitle = 'a'.repeat(150); // Try to type more than maxlength
    
    await user.type(titleInput, longTitle);
    
    // Should be limited to 100 characters by maxlength attribute
    expect(titleInput.value).toHaveLength(100);
  });

  test('respects maxlength attribute for description input', async () => {
    const user = userEvent.setup();
    render(<AddTaskForm onAddTask={mockOnAddTask} />);
    
    const descriptionInput = screen.getByLabelText(/description/i);
    const longDescription = 'a'.repeat(600); // Try to type more than maxlength
    
    await user.type(descriptionInput, longDescription);
    
    // Should be limited to 500 characters by maxlength attribute
    expect(descriptionInput.value).toHaveLength(500);
  });

  test('submits form with valid data', async () => {
    const user = userEvent.setup();
    mockOnAddTask.mockResolvedValue();
    
    render(<AddTaskForm onAddTask={mockOnAddTask} />);
    
    const titleInput = screen.getByLabelText(/title/i);
    const descriptionInput = screen.getByLabelText(/description/i);
    
    await user.type(titleInput, 'Test Task');
    await user.type(descriptionInput, 'Test Description');
    await user.click(screen.getByRole('button', { name: /add task/i }));
    
    await waitFor(() => {
      expect(mockOnAddTask).toHaveBeenCalledWith({
        title: 'Test Task',
        description: 'Test Description'
      });
    });
  });

  test('resets form after successful submission', async () => {
    const user = userEvent.setup();
    mockOnAddTask.mockResolvedValue();
    
    render(<AddTaskForm onAddTask={mockOnAddTask} />);
    
    const titleInput = screen.getByLabelText(/title/i);
    const descriptionInput = screen.getByLabelText(/description/i);
    
    await user.type(titleInput, 'Test Task');
    await user.type(descriptionInput, 'Test Description');
    await user.click(screen.getByRole('button', { name: /add task/i }));
    
    await waitFor(() => {
      expect(titleInput.value).toBe('');
      expect(descriptionInput.value).toBe('');
    });
  });

  test('shows error message on submission failure', async () => {
    const user = userEvent.setup();
    mockOnAddTask.mockRejectedValue(new Error('API Error'));
    
    render(<AddTaskForm onAddTask={mockOnAddTask} />);
    
    const titleInput = screen.getByLabelText(/title/i);
    await user.type(titleInput, 'Test Task');
    await user.click(screen.getByRole('button', { name: /add task/i }));
    
    await waitFor(() => {
      expect(screen.getByText('Failed to add task. Please try again.')).toBeInTheDocument();
    });
  });

  test('disables form during submission', async () => {
    const user = userEvent.setup();
    let resolvePromise;
    const promise = new Promise(resolve => { resolvePromise = resolve; });
    mockOnAddTask.mockReturnValue(promise);
    
    render(<AddTaskForm onAddTask={mockOnAddTask} />);
    
    const titleInput = screen.getByLabelText(/title/i);
    const submitButton = screen.getByRole('button', { name: /add task/i });
    
    await user.type(titleInput, 'Test Task');
    await user.click(submitButton);
    
    expect(titleInput).toBeDisabled();
    expect(screen.getByText('Adding...')).toBeInTheDocument();
    
    resolvePromise();
    await waitFor(() => {
      expect(titleInput).not.toBeDisabled();
    });
  });
});