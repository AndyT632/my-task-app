const { DataStore } = require('../dataStore');

describe('DataStore Search Functionality', () => {
  let dataStore;

  beforeEach(() => {
    dataStore = new DataStore();
    
    // Create test data with various scenarios
    dataStore.create({ 
      title: 'Buy groceries', 
      description: 'Need to buy milk, bread, and eggs from the store' 
    });
    dataStore.create({ 
      title: 'Complete project report', 
      description: 'Finish the quarterly analysis report for management' 
    });
    dataStore.create({ 
      title: 'Schedule doctor appointment', 
      description: 'Call clinic to book annual checkup' 
    });
    dataStore.create({ 
      title: 'Learn JavaScript', 
      description: 'Study advanced JavaScript concepts and frameworks' 
    });
    dataStore.create({ 
      title: 'Plan vacation', 
      description: 'Research destinations and book flights for summer trip' 
    });
    dataStore.create({ 
      title: 'Fix kitchen sink', 
      description: 'The faucet is leaking and needs repair' 
    });
    dataStore.create({ 
      title: 'URGENT: Submit tax documents', 
      description: 'Deadline is approaching for tax filing' 
    });
  });

  describe('Title-based search', () => {
    test('should find tasks by exact title match', () => {
      const results = dataStore.getAll('Buy groceries');
      
      expect(results).toHaveLength(1);
      expect(results[0].title).toBe('Buy groceries');
    });

    test('should find tasks by partial title match', () => {
      const results = dataStore.getAll('project');
      
      expect(results).toHaveLength(1);
      expect(results[0].title).toBe('Complete project report');
    });

    test('should be case insensitive for title search', () => {
      const results = dataStore.getAll('JAVASCRIPT');
      
      expect(results).toHaveLength(1);
      expect(results[0].title).toBe('Learn JavaScript');
    });

    test('should find multiple tasks with common title words', () => {
      // Add another task with 'plan' in title
      dataStore.create({ title: 'Plan meeting', description: 'Schedule team meeting' });
      
      const results = dataStore.getAll('plan');
      
      expect(results).toHaveLength(2);
      expect(results.map(t => t.title)).toContain('Plan vacation');
      expect(results.map(t => t.title)).toContain('Plan meeting');
    });
  });

  describe('Description-based search', () => {
    test('should find tasks by description content', () => {
      const results = dataStore.getAll('milk');
      
      expect(results).toHaveLength(1);
      expect(results[0].title).toBe('Buy groceries');
    });

    test('should find tasks by partial description match', () => {
      const results = dataStore.getAll('report');
      
      expect(results).toHaveLength(1);
      expect(results[0].title).toBe('Complete project report');
    });

    test('should be case insensitive for description search', () => {
      const results = dataStore.getAll('CLINIC');
      
      expect(results).toHaveLength(1);
      expect(results[0].title).toBe('Schedule doctor appointment');
    });

    test('should find tasks by multiple words in description', () => {
      const results = dataStore.getAll('advanced concepts');
      
      expect(results).toHaveLength(1);
      expect(results[0].title).toBe('Learn JavaScript');
    });
  });

  describe('Combined title and description search', () => {
    test('should find tasks matching in either title or description', () => {
      const results = dataStore.getAll('tax');
      
      expect(results).toHaveLength(1);
      expect(results[0].title).toBe('URGENT: Submit tax documents');
    });

    test('should find tasks with search term in both title and description', () => {
      // Create a task where search term appears in both
      dataStore.create({ 
        title: 'Book flight tickets', 
        description: 'Need to book flights for the vacation trip' 
      });
      
      const results = dataStore.getAll('book');
      
      expect(results).toHaveLength(2);
      expect(results.map(t => t.title)).toContain('Plan vacation');
      expect(results.map(t => t.title)).toContain('Book flight tickets');
    });
  });

  describe('Edge cases and special scenarios', () => {
    test('should return empty array for non-matching search', () => {
      const results = dataStore.getAll('nonexistent');
      
      expect(results).toEqual([]);
    });

    test('should handle special characters in search', () => {
      const results = dataStore.getAll('URGENT:');
      
      expect(results).toHaveLength(1);
      expect(results[0].title).toBe('URGENT: Submit tax documents');
    });

    test('should handle numeric search terms', () => {
      // Add task with numbers
      dataStore.create({ 
        title: 'Call 911 emergency', 
        description: 'Emergency contact number is 911' 
      });
      
      const results = dataStore.getAll('911');
      
      expect(results).toHaveLength(1);
      expect(results[0].title).toBe('Call 911 emergency');
    });

    test('should handle single character search', () => {
      const results = dataStore.getAll('a');
      
      // Should find tasks containing 'a' in title or description
      expect(results.length).toBeGreaterThan(0);
      results.forEach(task => {
        expect(
          task.title.toLowerCase().includes('a') || 
          task.description.toLowerCase().includes('a')
        ).toBe(true);
      });
    });

    test('should handle search with leading/trailing whitespace', () => {
      const results = dataStore.getAll('  groceries  ');
      
      expect(results).toHaveLength(1);
      expect(results[0].title).toBe('Buy groceries');
    });

    test('should return all tasks for whitespace-only search', () => {
      const results = dataStore.getAll('   ');
      
      expect(results).toHaveLength(7); // All original test tasks
    });
  });

  describe('Performance and multiple matches', () => {
    test('should find multiple tasks with common search terms', () => {
      const results = dataStore.getAll('the');
      
      // Should find tasks containing 'the' in title or description
      expect(results.length).toBeGreaterThan(1);
      results.forEach(task => {
        expect(
          task.title.toLowerCase().includes('the') || 
          task.description.toLowerCase().includes('the')
        ).toBe(true);
      });
    });

    test('should maintain task order in search results', () => {
      // Create tasks in specific order
      const newStore = new DataStore();
      const task1 = newStore.create({ title: 'First test task', description: 'test' });
      const task2 = newStore.create({ title: 'Second task', description: 'another test' });
      const task3 = newStore.create({ title: 'Third test task', description: 'final' });
      
      const results = newStore.getAll('test');
      
      expect(results).toHaveLength(3);
      // Results should maintain creation order
      expect(results[0].id).toBe(task1.id);
      expect(results[1].id).toBe(task2.id);
      expect(results[2].id).toBe(task3.id);
    });

    test('should handle empty search on populated store', () => {
      const results = dataStore.getAll('');
      
      expect(results).toHaveLength(7); // All test tasks
    });

    test('should handle search with no results', () => {
      const results = dataStore.getAll('xyznomatch');
      
      expect(results).toEqual([]);
      expect(Array.isArray(results)).toBe(true);
    });
  });
});