import React, { useState } from 'react';
import './TaskList.css';
import TaskItem from './TaskItem';

const TaskList = ({ tasks, onUpdateTask, onDeleteTask }) => {
  const [editingId, setEditingId] = useState(null);

  const handleEdit = (id) => {
    setEditingId(id);
  };

  const handleCancelEdit = () => {
    setEditingId(null);
  };

  const handleSaveEdit = async (id, taskData) => {
    await onUpdateTask(id, taskData);
    setEditingId(null);
  };

  if (tasks.length === 0) {
    return (
      <div className="task-list-container">
        <h2>Your Tasks</h2>
        <div className="empty-state">
          <p>No tasks yet. Add your first task above!</p>
        </div>
      </div>
    );
  }

  return (
    <div className="task-list-container">
      <h2>Your Tasks ({tasks.length})</h2>
      <div className="task-list">
        {tasks.map(task => (
          <TaskItem
            key={task._id}
            task={task}
            isEditing={editingId === task._id}
            onEdit={() => handleEdit(task._id)}
            onCancelEdit={handleCancelEdit}
            onSaveEdit={(taskData) => handleSaveEdit(task._id, taskData)}
            onDelete={() => onDeleteTask(task._id)}
          />
        ))}
      </div>
    </div>
  );
};

export default TaskList;
