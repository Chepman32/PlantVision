import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';
import type { IdentifyState, IdentificationResult } from '../types';

interface IdentifyStore extends IdentifyState {
  // Actions
  startIdentifying: () => void;
  setResult: (result: IdentificationResult) => void;
  setError: (error: string) => void;
  clearError: () => void;
  clearCurrent: () => void;
  reset: () => void;
}

const initialState: IdentifyState = {
  isIdentifying: false,
  currentResult: undefined,
  history: [],
  error: undefined,
};

export const useIdentifyStore = create<IdentifyStore>()(
  persist(
    (set) => ({
      ...initialState,

      startIdentifying: () => set({ isIdentifying: true, error: undefined }),

      setResult: (result) =>
        set((state) => ({
          isIdentifying: false,
          currentResult: result,
          history: [result, ...state.history].slice(0, 50), // Keep last 50
          error: undefined,
        })),

      setError: (error) =>
        set({
          isIdentifying: false,
          error,
        }),

      clearError: () => set({ error: undefined }),

      clearCurrent: () => set({ currentResult: undefined }),

      reset: () => set(initialState),
    }),
    {
      name: 'identify-storage',
      storage: createJSONStorage(() => AsyncStorage),
      partialize: (state) => ({
        history: state.history,
      }),
    }
  )
);
