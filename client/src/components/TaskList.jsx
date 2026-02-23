import React from 'react';

const TaskList = ({ tasks = [] }) => {
  // Defensive check: ensure tasks is an array before checking .length
  const isArray = Array.isArray(tasks);

  return (
    <div>
      <h2>Task List</h2>
      {!isArray || tasks.length === 0 ? (
        <p>No tasks yet or error loading data.</p>
      ) : (
        <ul style={{ listStyle: 'none', padding: 0 }}>
          {tasks.map((task) => (
            <li 
              key={task._id} 
              style={{ 
                padding: '10px', 
                borderBottom: '1px solid #ddd',
                background: task?.completed ? '#f9f9f9' : '#fff'
              }}
            >
              {task.title}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default TaskList;