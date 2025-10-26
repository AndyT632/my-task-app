import React from 'react';

function TaskItem({ task, onDelete }) {
  const handleDelete = () => {
    if (onDelete) {
      onDelete(task.id);
    }
  };

  return (
    <div className="task-item" data-testid="task-item">
      <div className="task-content">
        <h3 className="task-title">{task.title}</h3>
        {task.description && (
          <p className="task-description">{task.description}</p>
        )}
        <span className="task-date">
          Created: {new Date(task.createdAt).toLocaleDateString()}
        </span>
      </div>
      <button 
        className="delete-button"
        onClick={handleDelete}
        aria-label={`Delete task: ${task.title}`}
        data-testid="delete-task-button"
      >
        Delete
      </button>
    </div>
  );
}

export default TaskItem;