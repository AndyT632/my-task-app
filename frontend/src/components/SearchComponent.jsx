import React, { useState, useEffect, useCallback } from 'react';

function SearchComponent({ searchQuery, onSearchChange }) {
  const [inputValue, setInputValue] = useState(searchQuery || '');

  // Debounce function to prevent excessive API calls
  const debounce = useCallback((func, delay) => {
    let timeoutId;
    return (...args) => {
      clearTimeout(timeoutId);
      timeoutId = setTimeout(() => func(...args), delay);
    };
  }, []);

  // Debounced search function
  const debouncedSearch = useCallback(
    debounce((query) => {
      if (onSearchChange) {
        onSearchChange(query);
      }
    }, 300),
    [onSearchChange, debounce]
  );

  // Handle input changes
  const handleInputChange = (e) => {
    const value = e.target.value;
    setInputValue(value);
    debouncedSearch(value);
  };

  // Handle clear search
  const handleClearSearch = () => {
    setInputValue('');
    if (onSearchChange) {
      onSearchChange('');
    }
  };

  // Sync with external searchQuery prop changes
  useEffect(() => {
    setInputValue(searchQuery || '');
  }, [searchQuery]);

  return (
    <div className="search-component">
      <div className="search-input-container">
        <input
          type="text"
          className="search-input"
          placeholder="Search tasks by title or description..."
          value={inputValue}
          onChange={handleInputChange}
          aria-label="Search tasks"
          data-testid="search-input"
        />
        {inputValue && (
          <button
            className="clear-search-button"
            onClick={handleClearSearch}
            aria-label="Clear search"
            type="button"
          >
            ×
          </button>
        )}
      </div>
      {inputValue && (
        <div className="search-info">
          Searching for: "<span className="search-term">{inputValue}</span>"
        </div>
      )}
    </div>
  );
}

export default SearchComponent;