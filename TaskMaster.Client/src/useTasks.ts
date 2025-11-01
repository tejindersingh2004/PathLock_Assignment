// src/useTasks.ts
import { useState, useEffect } from 'react'; 
import { type TaskItem } from './models/TaskItem'; // 'NewTask' is also removed

// The key we will use to save/load from the browser's local storage
const LOCAL_STORAGE_KEY = 'taskmaster_tasks';

// Define Initial Seed Data
const INITIAL_SEED_DATA: TaskItem[] = [
    { id: '1', description: "Review Assignment Requirements", isCompleted: true },
    { id: '2', description: "Implement Frontend UI Logic", isCompleted: false }
];

// Define and Export the Custom Hook
export const useTasks = () => {
    
    // --- State Initialization ---
    
    // State is initialized by checking localStorage first.
    // If empty, it falls back to INITIAL_SEED_DATA.
    const [tasks, setTasks] = useState<TaskItem[]>(() => {
        const savedTasks = localStorage.getItem(LOCAL_STORAGE_KEY);
        // Use the initial seed data only if localStorage is truly empty
        return savedTasks ? JSON.parse(savedTasks) : INITIAL_SEED_DATA;
    });
    
    // --- Side Effect: Persistence ---
    
    // useEffect 1: Synchronize tasks to localStorage whenever the tasks state changes
    useEffect(() => {
        localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(tasks));
    }, [tasks]); // Runs every time 'tasks' changes

    
    // --- CRUD Operations (Update Local State Only) ---

    const addTask = (description: string) => { 
        if (!description.trim()) return;
        
        // Create a unique ID based on a timestamp (simple for localStorage)
        const newTask: TaskItem = {
            id: Date.now().toString(), 
            description,
            isCompleted: false,
        };
        
        // Update local state: adds the new task to the beginning of the list
        setTasks(prevTasks => [newTask, ...prevTasks]);
    };

    const toggleTaskStatus = (id: string) => {
        setTasks(prevTasks => 
            prevTasks.map(task => 
                task.id === id ? { ...task, isCompleted: !task.isCompleted } : task
            )
        );
    };

    const deleteTask = (id: string) => {
        // Filter out the task with the matching ID
        setTasks(prevTasks => prevTasks.filter(task => task.id !== id));
    };

    // 3. Return the state and functions for the component to use
    return { tasks, addTask, toggleTaskStatus, deleteTask }; 
};