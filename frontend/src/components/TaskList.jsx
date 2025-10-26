import React from 'react';
import TaskItem from './TaskItem';

function TaskList({ tasks, onDeleteTask, searchQuery }) {
  // Filter tasks based on search query
  const filteredTasks = tasks.filter(task => {
    if (!searchQuery || searchQuery.trim() === '') {
      return true;
    }
    
    const query = searchQuery.toLowerCase();
    const titleMatch = task.title.toLowerCase().includes(query);
    const descriptionMatch = task.description && task.description.toLowerCase().includes(query);
    
    return titleMatch || descriptionMatch;
  });

  // Handle empty states
  if (tasks.length === 0) {
    return (
      <div className="task-list">
        <div className="empty-state">
          <h3>No tasks yet</h3>
          <p>Add your first task using the form above.</p>
        </div>
      </div>
    );
  }

  if (filteredTasks.length === 0 && searchQuery) {
    return (
      <div className="task-list">
        <div className="empty-state">
          <h3>No tasks found</h3>
          <p>No tasks match your search for "<strong>{searchQuery}</strong>".</p>
          <p>Try a different search term or clear the search to see all tasks.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="task-list">
      <div className="task-list-header">
        <h2>
          {searchQuery ? (
            <>Tasks matching "{searchQuery}" ({filteredTasks.length})</>
          ) : (
            <>All Tasks ({filteredTasks.length})</>
          )}
        </h2>
      </div>
      
      <div className="task-list-items">
        {filteredTasks.map(task => (
          <TaskItem
            key={task.id}
            task={task}
            onDelete={onDeleteTask}
          />
        ))}
      </div>
    </div>
  );
}

export default TaskList;