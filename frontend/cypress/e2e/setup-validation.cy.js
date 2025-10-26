describe('E2E Test Setup Validation', () => {
  it('should validate that the application loads correctly', () => {
    cy.visit('/')
    
    // Check that main elements are present
    cy.get('h1').should('contain.text', 'Task Manager')
    cy.get('[data-testid="task-title-input"]').should('be.visible')
    cy.get('[data-testid="add-task-button"]').should('be.visible')
    cy.get('[data-testid="search-input"]').should('be.visible')
  })

  it('should validate that the backend API is accessible', () => {
    // Test the health endpoint
    cy.request('GET', 'http://localhost:3001/health').then((response) => {
      expect(response.status).to.eq(200)
      expect(response.body).to.have.property('status', 'Server is running')
    })

    // Test the tasks endpoint
    cy.request('GET', 'http://localhost:3001/api/tasks').then((response) => {
      expect(response.status).to.eq(200)
      expect(response.body).to.have.property('success', true)
      expect(response.body).to.have.property('data')
    })
  })

  it('should validate that custom commands work', () => {
    // Clear all tasks
    cy.clearAllTasks()
    
    // Visit the app
    cy.visit('/')
    cy.waitForTasksToLoad()
    
    // Test addTask command
    cy.addTask('Test Task', 'Test Description')
    cy.get('[data-testid="task-item"]').should('have.length', 1)
    
    // Test searchTasks command
    cy.searchTasks('Test')
    cy.get('[data-testid="task-item"]').should('have.length', 1)
    
    // Test deleteTaskByTitle command
    cy.deleteTaskByTitle('Test Task')
    cy.get('[data-testid="task-item"]').should('not.exist')
  })
})