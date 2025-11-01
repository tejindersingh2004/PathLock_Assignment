// src/App.tsx
import React, { useState } from 'react';
import { useTasks } from './useTasks'; // Import the new custom hook

// --- Filter Types ---
type FilterType = 'All' | 'Active' | 'Completed';

const App: React.FC = () => {
  // Use the custom hook for state and CRUD operations. 'error' is REMOVED.
  const { tasks, addTask, toggleTaskStatus, deleteTask } = useTasks();
  
  // State for the new task input field
  const [newTaskDescription, setNewTaskDescription] = useState<string>('');
  
  // State for task filtering
  const [filter, setFilter] = useState<FilterType>('All');
  
  // --- Filtering Logic ---
  const filteredTasks = tasks.filter(task => {
    if (filter === 'Active') return !task.isCompleted;
    if (filter === 'Completed') return task.isCompleted;
    return true; // 'All'
  });

  // Handler for adding a new task
  const handleAddTask = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTaskDescription.trim()) return;

    addTask(newTaskDescription); 
    setNewTaskDescription('');
  };

  // --- JSX (UI Rendering with Bootstrap Classes) ---
  return (
    <div className="container-fluid p-4" style={{ maxWidth: '600px', margin: '0 auto', fontFamily: 'Arial' }}>
      <h1 className="text-center mb-4">TaskMaster</h1>

      {/* The Error Display Block has been deleted */}

      {/* 1. Add Task Form */}
      <form onSubmit={handleAddTask} className="d-flex mb-4">
        <input
          type="text"
          value={newTaskDescription}
          onChange={(e) => setNewTaskDescription(e.target.value)}
          placeholder="Enter new task description"
          className="form-control me-2"
        />
        <button type="submit" className="btn btn-success" disabled={!newTaskDescription.trim()}>
          Add Task
        </button>
      </form>

      {/* 2. Filter Buttons (Filtering Enhancement) */}
      <div className="btn-group mb-3" role="group">
        {['All', 'Active', 'Completed'].map((f) => (
          <button
            key={f}
            type="button"
            className={`btn ${filter === f ? 'btn-primary' : 'btn-outline-primary'}`}
            onClick={() => setFilter(f as FilterType)}
          >
            {f}
          </button>
        ))}
      </div>

      {/* 3. Task List */}
      <ul className="list-group">
        {filteredTasks.map(task => (
          <li 
            key={task.id} 
            className="list-group-item d-flex justify-content-between align-items-center"
          >
            {/* Task Description (Click to Toggle Status) */}
            <span 
              onClick={() => toggleTaskStatus(task.id)}
              style={{
                cursor: 'pointer',
                textDecoration: task.isCompleted ? 'line-through' : 'none',
                color: task.isCompleted ? '#888' : '#333',
                flexGrow: 1
              }}
            >
              {task.description}
            </span>

            {/* Delete Button */}
            <button
              onClick={() => deleteTask(task.id)}
              className="btn btn-danger btn-sm"
            >
              Delete
            </button>
          </li>
        ))}
        {filteredTasks.length === 0 && <li className="list-group-item text-center text-muted">No {filter} tasks found.</li>}
      </ul>
    </div>
  );
};

export default App;