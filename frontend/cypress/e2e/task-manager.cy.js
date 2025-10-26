describe('Task Manager E2E Tests', () => {
  beforeEach(() => {
    // Clear all tasks before each test
    cy.clearAllTasks()
    
    // Visit the application
    cy.visit('/')
    
    // Wait for the page to load
    cy.waitForTasksToLoad()
  })

  describe('Add Task Workflow', () => {
    it('should successfully add a new task and display it in the list', () => {
      const taskTitle = 'Test Task Title'
      const taskDescription = 'This is a test task description'

      // Add a new task
      cy.addTask(taskTitle, taskDescription)

      // Verify the task appears in the list
      cy.get('[data-testid="task-item"]').should('have.length', 1)
      cy.get('[data-testid="task-item"]').should('contain.text', taskTitle)
      cy.get('[data-testid="task-item"]').should('contain.text', taskDescription)

      // Verify form is cleared after submission
      cy.get('[data-testid="task-title-input"]').should('have.value', '')
      cy.get('[data-testid="task-description-input"]').should('have.value', '')
    })

    it('should show validation error for empty title', () => {
      // Try to submit form with empty title
      cy.get('[data-testid="add-task-button"]').click()

      // Verify validation error is shown
      cy.get('.error-message').should('contain.text', 'Title is required')

      // Verify no task was added
      cy.get('[data-testid="task-item"]').should('not.exist')
    })

    it('should add task with title only (no description)', () => {
      const taskTitle = 'Task Without Description'

      // Add task with title only
      cy.addTask(taskTitle)

      // Verify the task appears in the list
      cy.get('[data-testid="task-item"]').should('have.length', 1)
      cy.get('[data-testid="task-item"]').should('contain.text', taskTitle)
    })
  })

  describe('Search Functionality', () => {
    beforeEach(() => {
      // Add multiple tasks for search testing
      cy.addTask('Buy groceries', 'Need to buy milk, bread, and eggs')
      cy.addTask('Complete project', 'Finish the React task manager application')
      cy.addTask('Call dentist', 'Schedule appointment for next week')
      cy.addTask('Read book', 'Continue reading JavaScript guide')
    })

    it('should filter tasks by title', () => {
      // Search for tasks containing "project"
      cy.searchTasks('project')

      // Should show only the matching task
      cy.get('[data-testid="task-item"]').should('have.length', 1)
      cy.get('[data-testid="task-item"]').should('contain.text', 'Complete project')
    })

    it('should filter tasks by description', () => {
      // Search for tasks containing "JavaScript"
      cy.searchTasks('JavaScript')

      // Should show only the matching task
      cy.get('[data-testid="task-item"]').should('have.length', 1)
      cy.get('[data-testid="task-item"]').should('contain.text', 'Read book')
    })

    it('should be case insensitive', () => {
      // Search with different case
      cy.searchTasks('GROCERIES')

      // Should still find the task
      cy.get('[data-testid="task-item"]').should('have.length', 1)
      cy.get('[data-testid="task-item"]').should('contain.text', 'Buy groceries')
    })

    it('should show all tasks when search is cleared', () => {
      // First search for something
      cy.searchTasks('project')
      cy.get('[data-testid="task-item"]').should('have.length', 1)

      // Clear the search
      cy.get('[data-testid="search-input"]').clear()

      // Should show all tasks again
      cy.get('[data-testid="task-item"]').should('have.length', 4)
    })

    it('should show no results message when no tasks match', () => {
      // Search for something that doesn't exist
      cy.searchTasks('nonexistent task')

      // Should show no tasks
      cy.get('[data-testid="task-item"]').should('not.exist')
      
      // Should show empty state message
      cy.get('.empty-state').should('be.visible')
      cy.get('.empty-state').should('contain.text', 'No tasks found')
    })

    it('should update search results in real-time', () => {
      // Start typing a search query
      cy.get('[data-testid="search-input"]').type('Call')

      // Should immediately filter results
      cy.get('[data-testid="task-item"]').should('have.length', 1)
      cy.get('[data-testid="task-item"]').should('contain.text', 'Call dentist')

      // Continue typing to narrow results
      cy.get('[data-testid="search-input"]').type(' dentist')

      // Should still show the same result
      cy.get('[data-testid="task-item"]').should('have.length', 1)
      cy.get('[data-testid="task-item"]').should('contain.text', 'Call dentist')
    })
  })

  describe('Delete Task Workflow', () => {
    beforeEach(() => {
      // Add some tasks for deletion testing
      cy.addTask('Task to Delete', 'This task will be deleted')
      cy.addTask('Task to Keep', 'This task should remain')
    })

    it('should successfully delete a task and update the list', () => {
      // Verify we start with 2 tasks
      cy.get('[data-testid="task-item"]').should('have.length', 2)

      // Delete the first task
      cy.deleteTaskByTitle('Task to Delete')

      // Verify the task is removed from the list
      cy.get('[data-testid="task-item"]').should('have.length', 1)
      cy.get('[data-testid="task-item"]').should('not.contain.text', 'Task to Delete')
      cy.get('[data-testid="task-item"]').should('contain.text', 'Task to Keep')
    })

    it('should delete the correct task when multiple tasks exist', () => {
      // Add a third task
      cy.addTask('Another Task', 'Another task for testing')

      // Verify we have 3 tasks
      cy.get('[data-testid="task-item"]').should('have.length', 3)

      // Delete the middle task
      cy.deleteTaskByTitle('Task to Keep')

      // Verify only the correct task was deleted
      cy.get('[data-testid="task-item"]').should('have.length', 2)
      cy.get('[data-testid="task-item"]').should('not.contain.text', 'Task to Keep')
      cy.get('[data-testid="task-item"]').should('contain.text', 'Task to Delete')
      cy.get('[data-testid="task-item"]').should('contain.text', 'Another Task')
    })

    it('should update search results after deleting a task', () => {
      // Search for tasks
      cy.searchTasks('Task')

      // Should show both tasks
      cy.get('[data-testid="task-item"]').should('have.length', 2)

      // Delete one task
      cy.deleteTaskByTitle('Task to Delete')

      // Search results should update automatically
      cy.get('[data-testid="task-item"]').should('have.length', 1)
      cy.get('[data-testid="task-item"]').should('contain.text', 'Task to Keep')
    })
  })

  describe('Error Handling', () => {
    it('should handle network failures gracefully when adding tasks', () => {
      // Intercept the API call and make it fail
      cy.intercept('POST', '/api/tasks', { forceNetworkError: true }).as('createTaskError')

      // Try to add a task
      cy.addTask('Test Task', 'This should fail')

      // Wait for the failed request
      cy.wait('@createTaskError')

      // Should show error message
      cy.get('.error-banner').should('be.visible')
      cy.get('.error-banner').should('contain.text', 'Network error')

      // Task should not appear in the list
      cy.get('[data-testid="task-item"]').should('not.exist')
    })

    it('should handle network failures when loading tasks', () => {
      // Intercept the API call and make it fail
      cy.intercept('GET', '/api/tasks*', { forceNetworkError: true }).as('getTasksError')

      // Visit the page (which triggers task loading)
      cy.visit('/')

      // Wait for the failed request
      cy.wait('@getTasksError')

      // Should show error message
      cy.get('.error-banner').should('be.visible')
      cy.get('.error-banner').should('contain.text', 'Network error')
    })

    it('should handle network failures when deleting tasks', () => {
      // First add a task
      cy.addTask('Task to Delete', 'This task deletion will fail')

      // Intercept the delete API call and make it fail
      cy.intercept('DELETE', '/api/tasks/*', { forceNetworkError: true }).as('deleteTaskError')

      // Try to delete the task
      cy.deleteTaskByTitle('Task to Delete')

      // Wait for the failed request
      cy.wait('@deleteTaskError')

      // Should show error message
      cy.get('.error-banner').should('be.visible')
      cy.get('.error-banner').should('contain.text', 'Network error')

      // Task should still be in the list
      cy.get('[data-testid="task-item"]').should('have.length', 1)
      cy.get('[data-testid="task-item"]').should('contain.text', 'Task to Delete')
    })

    it('should allow dismissing error messages', () => {
      // Intercept the API call and make it fail
      cy.intercept('POST', '/api/tasks', { forceNetworkError: true }).as('createTaskError')

      // Try to add a task to trigger an error
      cy.addTask('Test Task', 'This should fail')
      cy.wait('@createTaskError')

      // Error should be visible
      cy.get('.error-banner').should('be.visible')

      // Click the dismiss button
      cy.get('.error-dismiss').click()

      // Error should be hidden
      cy.get('.error-banner').should('not.exist')
    })
  })

  describe('Complete User Workflows', () => {
    it('should support a complete task management session', () => {
      // Add multiple tasks
      cy.addTask('Morning Exercise', 'Go for a 30-minute run')
      cy.addTask('Team Meeting', 'Weekly standup at 10 AM')
      cy.addTask('Code Review', 'Review pull requests from team')
      cy.addTask('Grocery Shopping', 'Buy ingredients for dinner')

      // Verify all tasks are added
      cy.get('[data-testid="task-item"]').should('have.length', 4)

      // Search for specific tasks
      cy.searchTasks('meeting')
      cy.get('[data-testid="task-item"]').should('have.length', 1)
      cy.get('[data-testid="task-item"]').should('contain.text', 'Team Meeting')

      // Clear search to see all tasks
      cy.get('[data-testid="search-input"]').clear()
      cy.get('[data-testid="task-item"]').should('have.length', 4)

      // Delete completed tasks
      cy.deleteTaskByTitle('Morning Exercise')
      cy.deleteTaskByTitle('Team Meeting')

      // Verify remaining tasks
      cy.get('[data-testid="task-item"]').should('have.length', 2)
      cy.get('[data-testid="task-item"]').should('contain.text', 'Code Review')
      cy.get('[data-testid="task-item"]').should('contain.text', 'Grocery Shopping')

      // Add another task
      cy.addTask('Plan Weekend', 'Decide on weekend activities')

      // Final verification
      cy.get('[data-testid="task-item"]').should('have.length', 3)
    })

    it('should maintain search state while adding and deleting tasks', () => {
      // Add tasks with different keywords
      cy.addTask('Work Task 1', 'Complete project documentation')
      cy.addTask('Personal Task 1', 'Call family members')
      cy.addTask('Work Task 2', 'Attend team meeting')
      cy.addTask('Personal Task 2', 'Plan vacation')

      // Search for work tasks
      cy.searchTasks('work')
      cy.get('[data-testid="task-item"]').should('have.length', 2)

      // Add another work task while search is active
      cy.addTask('Work Task 3', 'Review code changes')

      // Should automatically show the new work task in search results
      cy.get('[data-testid="task-item"]').should('have.length', 3)
      cy.get('[data-testid="task-item"]').should('contain.text', 'Work Task 3')

      // Delete a work task
      cy.deleteTaskByTitle('Work Task 1')

      // Search results should update
      cy.get('[data-testid="task-item"]').should('have.length', 2)
      cy.get('[data-testid="task-item"]').should('not.contain.text', 'Work Task 1')
    })
  })
})