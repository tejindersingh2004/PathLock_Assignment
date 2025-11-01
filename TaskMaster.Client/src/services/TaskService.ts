// src/services/TaskService.ts
import axios from 'axios';
import { type TaskItem, type NewTask } from '../models/TaskItem'; // Use 'type' for safety

// 🛑 CRITICAL: Update this port (e.g., 5193) based on your dotnet run output
const API_BASE_URL = 'http://localhost:5041/api/tasks'; 

export const TaskService = {
    getAllTasks: async (): Promise<TaskItem[]> => {
        const response = await axios.get<TaskItem[]>(API_BASE_URL);
        return response.data;
    },
    addTask: async (newTask: NewTask): Promise<TaskItem> => {
        const response = await axios.post<TaskItem>(API_BASE_URL, newTask);
        return response.data;
    },
    toggleTaskStatus: async (id: string): Promise<void> => {
        await axios.put(`${API_BASE_URL}/${id}`);
    },
    deleteTask: async (id: string): Promise<void> => {
        await axios.delete(`${API_BASE_URL}/${id}`);
    }
};