// ***********************************************
// This example commands.js shows you how to
// create various custom commands and overwrite
// existing commands.
//
// For more comprehensive examples of custom
// commands please read more here:
// https://on.cypress.io/custom-commands
// ***********************************************

// Custom command to add a task
Cypress.Commands.add('addTask', (title, description = '') => {
  cy.get('[data-testid="task-title-input"]').type(title)
  if (description) {
    cy.get('[data-testid="task-description-input"]').type(description)
  }
  cy.get('[data-testid="add-task-button"]').click()
})

// Custom command to search for tasks
Cypress.Commands.add('searchTasks', (searchQuery) => {
  cy.get('[data-testid="search-input"]').clear().type(searchQuery)
})

// Custom command to delete a task by title
Cypress.Commands.add('deleteTaskByTitle', (title) => {
  cy.contains('[data-testid="task-item"]', title)
    .find('[data-testid="delete-task-button"]')
    .click()
})

// Custom command to wait for tasks to load
Cypress.Commands.add('waitForTasksToLoad', () => {
  cy.get('[data-testid="loading-indicator"]').should('not.exist')
})

// Custom command to clear all tasks (for test cleanup)
Cypress.Commands.add('clearAllTasks', () => {
  cy.request('DELETE', 'http://localhost:3001/api/tasks/clear').then((response) => {
    expect(response.status).to.eq(200)
  })
})