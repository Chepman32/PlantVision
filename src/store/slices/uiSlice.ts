import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';
import type { UIState } from '../types';
import { AccessibilityInfo } from 'react-native';

interface UIStore extends UIState {
  // Actions
  setTheme: (theme: UIState['theme']) => void;
  completeOnboarding: () => void;
  setLastSync: (date: string) => void;
  checkReduceMotion: () => Promise<void>;
  reset: () => void;
}

const initialState: UIState = {
  theme: 'auto',
  isOnboarded: false,
  lastSync: undefined,
  reduceMotion: false,
};

export const useUIStore = create<UIStore>()(
  persist(
    (set) => ({
      ...initialState,

      setTheme: (theme) => set({ theme }),

      completeOnboarding: () => set({ isOnboarded: true }),

      setLastSync: (date) => set({ lastSync: date }),

      checkReduceMotion: async () => {
        const reduceMotionEnabled = await AccessibilityInfo.isReduceMotionEnabled();
        set({ reduceMotion: reduceMotionEnabled });
      },

      reset: () => set(initialState),
    }),
    {
      name: 'ui-storage',
      storage: createJSONStorage(() => AsyncStorage),
    }
  )
);
