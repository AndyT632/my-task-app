# End-to-End Tests

This directory contains Cypress end-to-end tests for the Task Manager application.

## Prerequisites

Before running the E2E tests, make sure both servers are running:

1. **Backend Server**: Start the backend API server
   ```bash
   cd backend
   npm start
   ```
   The backend should be running on `http://localhost:3001`

2. **Frontend Server**: Start the React development server
   ```bash
   cd frontend
   npm start
   ```
   The frontend should be running on `http://localhost:3000`

## Running the Tests

### Interactive Mode (Cypress Test Runner)
```bash
cd frontend
npm run cypress:open
```

### Headless Mode (CI/Command Line)
```bash
cd frontend
npm run cypress:run
```

### Alternative: Run specific test file
```bash
cd frontend
npx cypress run --spec "cypress/e2e/task-manager.cy.js"
```

## Test Coverage

The E2E tests cover the following scenarios:

### Add Task Workflow
- ✅ Successfully add a new task and display it in the list
- ✅ Show validation error for empty title
- ✅ Add task with title only (no description)

### Search Functionality
- ✅ Filter tasks by title
- ✅ Filter tasks by description
- ✅ Case insensitive search
- ✅ Show all tasks when search is cleared
- ✅ Show no results message when no tasks match
- ✅ Update search results in real-time

### Delete Task Workflow
- ✅ Successfully delete a task and update the list
- ✅ Delete the correct task when multiple tasks exist
- ✅ Update search results after deleting a task

### Error Handling
- ✅ Handle network failures when adding tasks
- ✅ Handle network failures when loading tasks
- ✅ Handle network failures when deleting tasks
- ✅ Allow dismissing error messages

### Complete User Workflows
- ✅ Support a complete task management session
- ✅ Maintain search state while adding and deleting tasks

## Test Data Management

The tests use a special API endpoint (`DELETE /api/tasks/clear`) to clear all tasks before each test, ensuring test isolation and consistency.

## Custom Commands

The tests use custom Cypress commands defined in `cypress/support/commands.js`:

- `cy.addTask(title, description)` - Add a new task
- `cy.searchTasks(query)` - Search for tasks
- `cy.deleteTaskByTitle(title)` - Delete a task by its title
- `cy.waitForTasksToLoad()` - Wait for tasks to finish loading
- `cy.clearAllTasks()` - Clear all tasks (test cleanup)

## Troubleshooting

### Server Connection Issues
If tests fail with connection errors:
1. Verify both servers are running on the correct ports
2. Check that no firewall is blocking the connections
3. Ensure the backend API is accessible at `http://localhost:3001`
4. Ensure the frontend is accessible at `http://localhost:3000`

### Test Failures
If tests fail unexpectedly:
1. Check the Cypress screenshots in `cypress/screenshots/`
2. Review the test video recordings in `cypress/videos/`
3. Verify that the application UI elements have the correct `data-testid` attributes
4. Check browser console for JavaScript errors