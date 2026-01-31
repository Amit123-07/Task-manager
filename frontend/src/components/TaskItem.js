import React, { useState, useEffect } from 'react';
import './TaskItem.css';

const TaskItem = ({ task, isEditing, onEdit, onCancelEdit, onSaveEdit, onDelete }) => {
  const [editData, setEditData] = useState({
    title: task.title,
    description: task.description,
    status: task.status
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (isEditing) {
      setEditData({
        title: task.title,
        description: task.description,
        status: task.status
      });
    }
  }, [isEditing, task]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setEditData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSave = async () => {
    if (!editData.title.trim()) {
      alert('Title cannot be empty');
      return;
    }
    setIsSubmitting(true);
    try {
      await onSaveEdit(editData);
    } catch (error) {
      console.error('Error saving task:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'completed':
        return '#28a745';
      case 'in-progress':
        return '#ffc107';
      case 'pending':
        return '#6c757d';
      default:
        return '#6c757d';
    }
  };

  const getStatusLabel = (status) => {
    return status.split('-').map(word => 
      word.charAt(0).toUpperCase() + word.slice(1)
    ).join(' ');
  };

  if (isEditing) {
    return (
      <div className="task-item editing">
        <div className="task-edit-form">
          <div className="form-group">
            <label>Title *</label>
            <input
              type="text"
              name="title"
              value={editData.title}
              onChange={handleChange}
              disabled={isSubmitting}
            />
          </div>
          <div className="form-group">
            <label>Description</label>
            <textarea
              name="description"
              value={editData.description}
              onChange={handleChange}
              rows="3"
              disabled={isSubmitting}
            />
          </div>
          <div className="form-group">
            <label>Status</label>
            <select
              name="status"
              value={editData.status}
              onChange={handleChange}
              disabled={isSubmitting}
            >
              <option value="pending">Pending</option>
              <option value="in-progress">In Progress</option>
              <option value="completed">Completed</option>
            </select>
          </div>
          <div className="task-actions">
            <button
              onClick={handleSave}
              className="save-btn"
              disabled={isSubmitting}
            >
              {isSubmitting ? 'Saving...' : 'Save'}
            </button>
            <button
              onClick={onCancelEdit}
              className="cancel-btn"
              disabled={isSubmitting}
            >
              Cancel
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="task-item">
      <div className="task-content">
        <div className="task-header">
          <h3 className="task-title">{task.title}</h3>
          <span
            className="task-status"
            style={{ backgroundColor: getStatusColor(task.status) }}
          >
            {getStatusLabel(task.status)}
          </span>
        </div>
        {task.description && (
          <p className="task-description">{task.description}</p>
        )}
        <div className="task-meta">
          <span className="task-date">
            Created: {new Date(task.createdAt).toLocaleDateString()}
          </span>
        </div>
      </div>
      <div className="task-actions">
        <button onClick={onEdit} className="edit-btn">
          Edit
        </button>
        <button onClick={onDelete} className="delete-btn">
          Delete
        </button>
      </div>
    </div>
  );
};

export default TaskItem;
