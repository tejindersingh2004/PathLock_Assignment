// src/App.tsx
import React, { useState, useEffect } from 'react';
import { type TaskItem, type NewTask } from './models/TaskItem'; // Note the 'type' keyword for modern TypeScript
import { TaskService } from './services/TaskService';

const App: React.FC = () => {
  // 1. State for holding the fetched task list (React Hook: useState)
  const [tasks, setTasks] = useState<TaskItem[]>([]);
  
  // 2. State for the new task input field
  const [newTaskDescription, setNewTaskDescription] = useState<string>('');
  
  // 3. State for handling loading or connection errors
  const [error, setError] = useState<string | null>(null);

  // Function to handle the GET request and update state
  const fetchTasks = async () => {
    try {
      setError(null);
      const data = await TaskService.getAllTasks(); // Calls your C# API
      setTasks(data);
    } catch (err) {
      console.error("Error fetching tasks:", err);
      // Display a helpful error message to the user
      setError("Failed to load tasks from the API. Ensure your C# backend is running.");
    }
  };

  // React Hook: useEffect runs once when the component first loads (GET)
  useEffect(() => {
    fetchTasks();
  }, []); // Empty dependency array means it only runs on mount

  // Handler for adding a new task (POST request)
  const handleAddTask = async (e: React.FormEvent) => {
    e.preventDefault(); 
    if (!newTaskDescription.trim()) return;

    const newTask: NewTask = { description: newTaskDescription };

    try {
      setError(null);
      await TaskService.addTask(newTask); 
      // Re-fetch the entire list to update the UI
      await fetchTasks();
      
      setNewTaskDescription('');
    } catch (err) {
      console.error("Error adding task:", err);
      setError("Failed to add task.");
    }
  };

  // Handler for toggling completion status (PUT request)
  const handleToggleStatus = async (id: string) => {
    try {
      setError(null);
      await TaskService.toggleTaskStatus(id);
      
      // Optimistic update: instantly update the UI for a faster user experience
      setTasks(prevTasks => 
        prevTasks.map(task => 
          task.id === id ? { ...task, isCompleted: !task.isCompleted } : task
        )
      );
    } catch (err) {
      console.error("Error toggling status:", err);
      setError("Failed to toggle task status.");
    }
  };

  // Handler for deleting a task (DELETE request)
  const handleDeleteTask = async (id: string) => {
    try {
      setError(null);
      await TaskService.deleteTask(id);
      
      // Filter the task out of the local state
      setTasks(prevTasks => prevTasks.filter(task => task.id !== id));
    } catch (err) {
      console.error("Error deleting task:", err);
      setError("Failed to delete task.");
    }
  };

  return (
    <div style={{ padding: '20px', maxWidth: '600px', margin: '0 auto', fontFamily: 'Arial' }}>
      <h1>Basic Task Manager</h1>

      {/* Error Display */}
      {error && <p style={{ color: 'red', border: '1px solid red', padding: '10px' }}>{error}</p>}

      {/* Add Task Form (Handles POST) */}
      <form onSubmit={handleAddTask} style={{ display: 'flex', gap: '10px', marginBottom: '30px' }}>
        <input
          type="text"
          value={newTaskDescription}
          onChange={(e) => setNewTaskDescription(e.target.value)}
          placeholder="Enter new task description"
          style={{ flexGrow: 1, padding: '10px', border: '1px solid #ccc' }}
        />
        <button type="submit" disabled={!newTaskDescription.trim()} style={{ padding: '10px 15px', backgroundColor: '#4CAF50', color: 'white', border: 'none', cursor: 'pointer' }}>
          Add Task
        </button>
      </form>

      {/* Task List (Handles GET, PUT, and DELETE interaction) */}
      <ul style={{ listStyle: 'none', padding: 0 }}>
        {tasks.map(task => (
          <li 
            key={task.id} 
            style={{ 
              display: 'flex', 
              justifyContent: 'space-between', 
              alignItems: 'center', 
              padding: '10px 0', 
              borderBottom: '1px solid #eee' 
            }}
          >
            {/* Task Description (Click to Toggle Completion - PUT) */}
            <span 
              onClick={() => handleToggleStatus(task.id)}
              style={{
                cursor: 'pointer',
                textDecoration: task.isCompleted ? 'line-through' : 'none',
                color: task.isCompleted ? '#888' : '#333',
                flexGrow: 1
              }}
            >
              {task.description}
            </span>

            {/* Delete Button (DELETE) */}
            <button
              onClick={() => handleDeleteTask(task.id)}
              style={{ 
                padding: '5px 10px', 
                backgroundColor: '#f44336', 
                color: 'white', 
                border: 'none', 
                cursor: 'pointer',
                marginLeft: '10px'
              }}
            >
              Delete
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default App;