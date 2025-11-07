import { create } from 'zustand';
import { loadState, saveState } from './storage';

export type TransactionType = 'income' | 'expense';

export interface Transaction {
  id: string;
  type: TransactionType;
  amount: number;
  category: string;
  note?: string;
  date: string;
}

interface FinanceState {
  transactions: Transaction[];
  addTransaction: (input: Omit<Transaction, 'id'>) => void;
}

const KEY = 'friday_finance_v1';
const initial: Transaction[] = loadState<Transaction[]>(KEY, []);

export const useFinanceStore = create<FinanceState>((set, get) => ({
  transactions: initial,
  addTransaction: (input) => {
    const next = [...get().transactions, { ...input, id: crypto.randomUUID() }];
    saveState(KEY, next);
    set({ transactions: next });
  },
}));