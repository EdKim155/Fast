import { create } from 'zustand';
import type { User, Order, OrderAnswers, Template } from '../types';

interface AppState {
  user: User | null;
  currentOrder: Order | null;
  currentAnswers: Partial<OrderAnswers>;
  selectedTemplate: Template | null;
  isLoading: boolean;
  error: string | null;
  
  setUser: (user: User | null) => void;
  setCurrentOrder: (order: Order | null) => void;
  setCurrentAnswers: (answers: Partial<OrderAnswers>) => void;
  updateAnswers: (answers: Partial<OrderAnswers>) => void;
  setSelectedTemplate: (template: Template | null) => void;
  setLoading: (loading: boolean) => void;
  setError: (error: string | null) => void;
  reset: () => void;
}

export const useStore = create<AppState>((set) => ({
  user: null,
  currentOrder: null,
  currentAnswers: {
    recipientName: '',
    hobbies: [],
    fromName: '',
  },
  selectedTemplate: null,
  isLoading: false,
  error: null,

  setUser: (user) => set({ user }),
  
  setCurrentOrder: (currentOrder) => set({ currentOrder }),
  
  setCurrentAnswers: (answers) => set({ currentAnswers: answers }),
  
  updateAnswers: (answers) =>
    set((state) => ({
      currentAnswers: { ...state.currentAnswers, ...answers },
    })),
  
  setSelectedTemplate: (selectedTemplate) => set({ selectedTemplate }),
  
  setLoading: (isLoading) => set({ isLoading }),
  
  setError: (error) => set({ error }),
  
  reset: () =>
    set({
      currentOrder: null,
      currentAnswers: {
        recipientName: '',
        hobbies: [],
        fromName: '',
      },
      selectedTemplate: null,
      error: null,
    }),
}));
