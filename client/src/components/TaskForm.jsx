import React, { useState } from 'react';
import api from '../api/axiosConfig';

const TaskForm = ({ onTaskAdded }) => {
  const [title, setTitle] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!title.trim()) return;

    try {
      const response = await api.post('/tasks', { title });
      onTaskAdded(response.data); // Pass new task to parent
      setTitle(''); // Clear input
    } catch (error) {
      console.error('Error adding task:', error);
    }
  };

  return (
    <form onSubmit={handleSubmit} style={{ marginBottom: '20px' }}>
      <input
        type="text"
        placeholder="Enter a task title..."
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        style={{ padding: '8px', width: '250px' }}
      />
      <button type="submit" style={{ padding: '8px 15px', marginLeft: '10px' }}>
        Add Task
      </button>
    </form>
  );
};

export default TaskForm;