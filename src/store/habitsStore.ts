import { create } from 'zustand';
import { loadState, saveState } from './storage';

export type HabitType = 'binary' | 'count';

export interface Habit {
  id: string;
  name: string;
  type: HabitType;
  target: number;
  color: string;
}

export interface HabitLog {
  id: string;
  habitId: string;
  date: string;
  value: number;
}

interface HabitState {
  habits: Habit[];
  logs: HabitLog[];
  addHabit: (habit: Omit<Habit, 'id'>) => void;
  addProgress: (habitId: string, date: string, delta?: number) => void;
}

const KEY = 'friday_habits_v1';
const initial = loadState<{ habits: Habit[]; logs: HabitLog[] }>(KEY, {
  habits: [],
  logs: [],
});

function persist(habits: Habit[], logs: HabitLog[]) {
  saveState(KEY, { habits, logs });
}

export const useHabitStore = create<HabitState>((set, get) => ({
  habits: initial.habits,
  logs: initial.logs,
  addHabit: (habit) => {
    const h: Habit = { ...habit, id: crypto.randomUUID() };
    const habits = [...get().habits, h];
    const logs = get().logs;
    persist(habits, logs);
    set({ habits, logs });
  },
  addProgress: (habitId, date, delta = 1) => {
    const { habits, logs } = get();
    const existing = logs.find(
      (l) => l.habitId === habitId && l.date === date,
    );
    let nextLogs: HabitLog[];
    if (!existing) {
      nextLogs = [
        ...logs,
        { id: crypto.randomUUID(), habitId, date, value: delta },
      ];
    } else {
      nextLogs = logs.map((l) =>
        l.id === existing.id
          ? { ...l, value: Math.max(0, l.value + delta) }
          : l,
      );
    }
    persist(habits, nextLogs);
    set({ habits, logs: nextLogs });
  },
}));