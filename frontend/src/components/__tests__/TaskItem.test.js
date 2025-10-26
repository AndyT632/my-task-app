import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import '@testing-library/jest-dom';
import TaskItem from '../TaskItem';

describe('TaskItem Component', () => {
  const mockTask = {
    id: '1',
    title: 'Test Task',
    description: 'Test Description',
    createdAt: '2023-01-01T00:00:00.000Z'
  };

  const mockOnDelete = jest.fn();

  beforeEach(() => {
    jest.clearAllMocks();
  });

  test('renders task title and description', () => {
    render(<TaskItem task={mockTask} onDelete={mockOnDelete} />);
    
    expect(screen.getByText('Test Task')).toBeInTheDocument();
    expect(screen.getByText('Test Description')).toBeInTheDocument();
  });

  test('renders task without description', () => {
    const taskWithoutDescription = { ...mockTask, description: '' };
    render(<TaskItem task={taskWithoutDescription} onDelete={mockOnDelete} />);
    
    expect(screen.getByText('Test Task')).toBeInTheDocument();
    expect(screen.queryByText('Test Description')).not.toBeInTheDocument();
  });

  test('renders creation date', () => {
    render(<TaskItem task={mockTask} onDelete={mockOnDelete} />);
    
    expect(screen.getByText(/Created:/)).toBeInTheDocument();
  });

  test('renders delete button with proper aria-label', () => {
    render(<TaskItem task={mockTask} onDelete={mockOnDelete} />);
    
    const deleteButton = screen.getByRole('button', { name: /delete task: test task/i });
    expect(deleteButton).toBeInTheDocument();
  });

  test('calls onDelete with task id when delete button is clicked', () => {
    render(<TaskItem task={mockTask} onDelete={mockOnDelete} />);
    
    const deleteButton = screen.getByRole('button', { name: /delete/i });
    fireEvent.click(deleteButton);
    
    expect(mockOnDelete).toHaveBeenCalledTimes(1);
    expect(mockOnDelete).toHaveBeenCalledWith('1');
  });

  test('does not crash when onDelete is not provided', () => {
    render(<TaskItem task={mockTask} />);
    
    const deleteButton = screen.getByRole('button', { name: /delete/i });
    expect(() => fireEvent.click(deleteButton)).not.toThrow();
  });
});