import React from 'react';
import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import TaskList from '../TaskList';

describe('TaskList Component', () => {
  const mockTasks = [
    {
      id: '1',
      title: 'First Task',
      description: 'First description',
      createdAt: '2023-01-01T00:00:00.000Z'
    },
    {
      id: '2',
      title: 'Second Task',
      description: 'Second description',
      createdAt: '2023-01-02T00:00:00.000Z'
    },
    {
      id: '3',
      title: 'Third Task',
      description: '',
      createdAt: '2023-01-03T00:00:00.000Z'
    }
  ];

  const mockOnDeleteTask = jest.fn();

  beforeEach(() => {
    jest.clearAllMocks();
  });

  test('renders all tasks when no search query', () => {
    render(<TaskList tasks={mockTasks} onDeleteTask={mockOnDeleteTask} />);
    
    expect(screen.getByText('All Tasks (3)')).toBeInTheDocument();
    expect(screen.getByText('First Task')).toBeInTheDocument();
    expect(screen.getByText('Second Task')).toBeInTheDocument();
    expect(screen.getByText('Third Task')).toBeInTheDocument();
  });

  test('filters tasks by title', () => {
    render(<TaskList tasks={mockTasks} onDeleteTask={mockOnDeleteTask} searchQuery="First" />);
    
    expect(screen.getByText('Tasks matching "First" (1)')).toBeInTheDocument();
    expect(screen.getByText('First Task')).toBeInTheDocument();
    expect(screen.queryByText('Second Task')).not.toBeInTheDocument();
    expect(screen.queryByText('Third Task')).not.toBeInTheDocument();
  });

  test('filters tasks by description', () => {
    render(<TaskList tasks={mockTasks} onDeleteTask={mockOnDeleteTask} searchQuery="Second description" />);
    
    expect(screen.getByText('Tasks matching "Second description" (1)')).toBeInTheDocument();
    expect(screen.getByText('Second Task')).toBeInTheDocument();
    expect(screen.queryByText('First Task')).not.toBeInTheDocument();
    expect(screen.queryByText('Third Task')).not.toBeInTheDocument();
  });

  test('performs case-insensitive search', () => {
    render(<TaskList tasks={mockTasks} onDeleteTask={mockOnDeleteTask} searchQuery="FIRST" />);
    
    expect(screen.getByText('First Task')).toBeInTheDocument();
  });

  test('shows empty state when no tasks exist', () => {
    render(<TaskList tasks={[]} onDeleteTask={mockOnDeleteTask} />);
    
    expect(screen.getByText('No tasks yet')).toBeInTheDocument();
    expect(screen.getByText('Add your first task using the form above.')).toBeInTheDocument();
  });

  test('shows no results state when search has no matches', () => {
    render(<TaskList tasks={mockTasks} onDeleteTask={mockOnDeleteTask} searchQuery="nonexistent" />);
    
    expect(screen.getByText('No tasks found')).toBeInTheDocument();
    expect(screen.getByText(/no tasks match your search for/i)).toBeInTheDocument();
    expect(screen.getByText('nonexistent')).toBeInTheDocument();
  });

  test('handles empty search query', () => {
    render(<TaskList tasks={mockTasks} onDeleteTask={mockOnDeleteTask} searchQuery="" />);
    
    expect(screen.getByText('All Tasks (3)')).toBeInTheDocument();
    expect(screen.getByText('First Task')).toBeInTheDocument();
    expect(screen.getByText('Second Task')).toBeInTheDocument();
    expect(screen.getByText('Third Task')).toBeInTheDocument();
  });

  test('handles whitespace-only search query', () => {
    render(<TaskList tasks={mockTasks} onDeleteTask={mockOnDeleteTask} searchQuery="   " />);
    
    // The component shows the search query as-is in the header, but treats it as showing all tasks
    expect(screen.getByText(/tasks matching/i)).toBeInTheDocument();
    expect(screen.getByText('First Task')).toBeInTheDocument();
    expect(screen.getByText('Second Task')).toBeInTheDocument();
    expect(screen.getByText('Third Task')).toBeInTheDocument();
  });

  test('matches partial text in title and description', () => {
    render(<TaskList tasks={mockTasks} onDeleteTask={mockOnDeleteTask} searchQuery="Task" />);
    
    expect(screen.getByText('Tasks matching "Task" (3)')).toBeInTheDocument();
    expect(screen.getByText('First Task')).toBeInTheDocument();
    expect(screen.getByText('Second Task')).toBeInTheDocument();
    expect(screen.getByText('Third Task')).toBeInTheDocument();
  });

  test('handles tasks without description in search', () => {
    render(<TaskList tasks={mockTasks} onDeleteTask={mockOnDeleteTask} searchQuery="description" />);
    
    expect(screen.getByText('Tasks matching "description" (2)')).toBeInTheDocument();
    expect(screen.getByText('First Task')).toBeInTheDocument();
    expect(screen.getByText('Second Task')).toBeInTheDocument();
    expect(screen.queryByText('Third Task')).not.toBeInTheDocument();
  });

  test('passes onDeleteTask to TaskItem components', () => {
    render(<TaskList tasks={mockTasks} onDeleteTask={mockOnDeleteTask} />);
    
    // Check that delete buttons are rendered (indicating TaskItem components received onDeleteTask)
    const deleteButtons = screen.getAllByRole('button', { name: /delete/i });
    expect(deleteButtons).toHaveLength(3);
  });
});