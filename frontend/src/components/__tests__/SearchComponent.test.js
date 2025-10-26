import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import '@testing-library/jest-dom';
import SearchComponent from '../SearchComponent';

describe('SearchComponent', () => {
  const mockOnSearchChange = jest.fn();

  beforeEach(() => {
    jest.clearAllMocks();
  });

  test('renders search input with placeholder', () => {
    render(<SearchComponent onSearchChange={mockOnSearchChange} />);
    
    expect(screen.getByPlaceholderText(/search tasks by title or description/i)).toBeInTheDocument();
  });

  test('displays initial search query', () => {
    render(<SearchComponent searchQuery="initial query" onSearchChange={mockOnSearchChange} />);
    
    const input = screen.getByDisplayValue('initial query');
    expect(input).toBeInTheDocument();
  });

  test('updates input value when typing', async () => {
    const user = userEvent.setup({ advanceTimers: jest.advanceTimersByTime });
    render(<SearchComponent onSearchChange={mockOnSearchChange} />);
    
    const input = screen.getByRole('textbox');
    await user.type(input, 'test query');
    
    expect(input.value).toBe('test query');
  });

  test('debounces search calls', async () => {
    const user = userEvent.setup();
    render(<SearchComponent onSearchChange={mockOnSearchChange} />);
    
    const input = screen.getByRole('textbox');
    
    // Type multiple characters quickly
    await user.type(input, 'test');
    
    // Wait for debounce to complete
    await waitFor(() => {
      expect(mockOnSearchChange).toHaveBeenCalledWith('test');
    }, { timeout: 1000 });
  });

  test('shows clear button when input has value', async () => {
    const user = userEvent.setup();
    render(<SearchComponent onSearchChange={mockOnSearchChange} />);
    
    const input = screen.getByRole('textbox');
    await user.type(input, 'test');
    
    expect(screen.getByRole('button', { name: /clear search/i })).toBeInTheDocument();
  });

  test('hides clear button when input is empty', () => {
    render(<SearchComponent onSearchChange={mockOnSearchChange} />);
    
    expect(screen.queryByRole('button', { name: /clear search/i })).not.toBeInTheDocument();
  });

  test('clears search when clear button is clicked', async () => {
    const user = userEvent.setup();
    render(<SearchComponent onSearchChange={mockOnSearchChange} />);
    
    const input = screen.getByRole('textbox');
    await user.type(input, 'test');
    
    const clearButton = screen.getByRole('button', { name: /clear search/i });
    await user.click(clearButton);
    
    expect(input.value).toBe('');
    expect(mockOnSearchChange).toHaveBeenCalledWith('');
  });

  test('shows search info when searching', async () => {
    const user = userEvent.setup();
    render(<SearchComponent onSearchChange={mockOnSearchChange} />);
    
    const input = screen.getByRole('textbox');
    await user.type(input, 'test query');
    
    expect(screen.getByText(/searching for:/i)).toBeInTheDocument();
    expect(screen.getByText('test query')).toBeInTheDocument();
  });

  test('syncs with external searchQuery prop changes', () => {
    const { rerender } = render(
      <SearchComponent searchQuery="initial" onSearchChange={mockOnSearchChange} />
    );
    
    expect(screen.getByDisplayValue('initial')).toBeInTheDocument();
    
    rerender(
      <SearchComponent searchQuery="updated" onSearchChange={mockOnSearchChange} />
    );
    
    expect(screen.getByDisplayValue('updated')).toBeInTheDocument();
  });

  test('handles undefined searchQuery prop', () => {
    render(<SearchComponent onSearchChange={mockOnSearchChange} />);
    
    const input = screen.getByRole('textbox');
    expect(input.value).toBe('');
  });

  test('does not crash when onSearchChange is not provided', async () => {
    const user = userEvent.setup();
    render(<SearchComponent />);
    
    const input = screen.getByRole('textbox');
    
    // Should not crash even without onSearchChange callback
    await expect(user.type(input, 'test')).resolves.not.toThrow();
  });
});