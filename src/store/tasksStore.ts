import { create } from 'zustand';
import { loadState, saveState } from './storage';

export type TaskStatus = 'active' | 'done';

export interface Task {
  id: string;
  title: string;
  status: TaskStatus;
  createdAt: string;
  updatedAt: string;
  dueDate?: string;
}

interface TaskState {
  tasks: Task[];
  addTask: (title: string, dueDate?: string) => void;
  toggleTask: (id: string) => void;
  removeTask: (id: string) => void;
}

const KEY = 'friday_tasks_v1';
const initial: Task[] = loadState<Task[]>(KEY, []);

export const useTaskStore = create<TaskState>((set, get) => ({
  tasks: initial,
  addTask: (title, dueDate) => {
    const next = [
      ...get().tasks,
      {
        id: crypto.randomUUID(),
        title: title.trim(),
        status: 'active',
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        dueDate,
      },
    ];
    saveState(KEY, next);
    set({ tasks: next });
  },
  toggleTask: (id) => {
    const next = get().tasks.map((t) =>
      t.id === id
        ? {
            ...t,
            status: t.status === 'active' ? 'done' : 'active',
            updatedAt: new Date().toISOString(),
          }
        : t,
    );
    saveState(KEY, next);
    set({ tasks: next });
  },
  removeTask: (id) => {
    const next = get().tasks.filter((t) => t.id != id);
    saveState(KEY, next);
    set({ tasks: next });
  },
}));