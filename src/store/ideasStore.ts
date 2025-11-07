import { create } from 'zustand';
import { loadState, saveState } from './storage';

export interface Idea {
  id: string;
  title: string;
  description?: string;
  createdAt: string;
}

interface IdeaState {
  ideas: Idea[];
  addIdea: (title: string, description?: string) => void;
}

const KEY = 'friday_ideas_v1';
const initial: Idea[] = loadState<Idea[]>(KEY, []);

export const useIdeaStore = create<IdeaState>((set, get) => ({
  ideas: initial,
  addIdea: (title, description) => {
    const next = [
      ...get().ideas,
      {
        id: crypto.randomUUID(),
        title: title.trim(),
        description: description?.trim() || undefined,
        createdAt: new Date().toISOString(),
      },
    ];
    saveState(KEY, next);
    set({ ideas: next });
  },
}));