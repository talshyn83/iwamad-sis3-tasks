import React, { createContext, useContext, useState } from 'react';
import { INITIAL_TASKS } from '../data/tasks';
import { Task } from '../types/task';

interface TasksContextValue {
  tasks: Task[];
  addTask: (title: string, notes: string, priority: Task['priority']) => void;
  deleteTask: (id: number) => void;
}

const TasksContext = createContext<TasksContextValue | undefined>(undefined);

export function TasksProvider({ children }: { children: React.ReactNode }) {
  const [tasks, setTasks] = useState<Task[]>(INITIAL_TASKS);

  const addTask = (title: string, notes: string, priority: Task['priority']) => {
    const nextId = tasks.length > 0 ? Math.max(...tasks.map((t) => t.id)) + 1 : 1;
    const today = new Date().toISOString().split('T')[0];
    const newTask: Task = {
      id: nextId,
      title: title.trim(),
      notes: notes.trim(),
      priority,
      createdAt: today,
    };
    setTasks((prev) => [newTask, ...prev]);
  };

  const deleteTask = (id: number) => {
    setTasks((prev) => prev.filter((task) => task.id !== id));
  };

  return (
    <TasksContext.Provider value={{ tasks, addTask, deleteTask }}>
      {children}
    </TasksContext.Provider>
  );
}

export function useTasks(): TasksContextValue {
  const context = useContext(TasksContext);
  if (!context) {
    throw new Error('useTasks must be used within a TasksProvider');
  }
  return context;
}
