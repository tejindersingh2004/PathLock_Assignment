// src/models/TaskItem.ts
export interface TaskItem {
    id: string; 
    description: string;
    isCompleted: boolean;
}
export interface NewTask {
    description: string;
}