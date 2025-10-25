import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';
import type { RemindersState, Reminder } from '../types';

interface RemindersStore extends RemindersState {
  // Actions
  addReminder: (reminder: Reminder) => void;
  updateReminder: (id: string, updates: Partial<Reminder>) => void;
  removeReminder: (id: string) => void;
  toggleReminder: (id: string) => void;
  completeReminder: (id: string) => void;
  snoozeReminder: (id: string, hours: number) => void;
  refreshDueLists: () => void;
  reset: () => void;
}

const initialState: RemindersState = {
  reminders: [],
  dueToday: [],
  upcoming: [],
};

const isDueToday = (reminder: Reminder): boolean => {
  if (!reminder.enabled) return false;
  const nextDate = new Date(reminder.nextAt);
  const today = new Date();
  return (
    nextDate.getDate() === today.getDate() &&
    nextDate.getMonth() === today.getMonth() &&
    nextDate.getFullYear() === today.getFullYear() &&
    nextDate <= today
  );
};

const isUpcoming = (reminder: Reminder): boolean => {
  if (!reminder.enabled) return false;
  const nextDate = new Date(reminder.nextAt);
  const today = new Date();
  const weekFromNow = new Date(today.getTime() + 7 * 24 * 60 * 60 * 1000);
  return nextDate > today && nextDate <= weekFromNow;
};

const refreshLists = (reminders: Reminder[]) => ({
  dueToday: reminders.filter(isDueToday),
  upcoming: reminders.filter(isUpcoming),
});

export const useRemindersStore = create<RemindersStore>()(
  persist(
    (set, get) => ({
      ...initialState,

      addReminder: (reminder) =>
        set((state) => {
          const newReminders = [...state.reminders, reminder];
          return {
            reminders: newReminders,
            ...refreshLists(newReminders),
          };
        }),

      updateReminder: (id, updates) =>
        set((state) => {
          const newReminders = state.reminders.map((r) => (r.id === id ? { ...r, ...updates } : r));
          return {
            reminders: newReminders,
            ...refreshLists(newReminders),
          };
        }),

      removeReminder: (id) =>
        set((state) => {
          const newReminders = state.reminders.filter((r) => r.id !== id);
          return {
            reminders: newReminders,
            ...refreshLists(newReminders),
          };
        }),

      toggleReminder: (id) =>
        set((state) => {
          const newReminders = state.reminders.map((r) => (r.id === id ? { ...r, enabled: !r.enabled } : r));
          return {
            reminders: newReminders,
            ...refreshLists(newReminders),
          };
        }),

      completeReminder: (id) =>
        set((state) => {
          const reminder = state.reminders.find((r) => r.id === id);
          if (!reminder || !reminder.everyDays) return state;

          const nextDate = new Date(reminder.nextAt);
          nextDate.setDate(nextDate.getDate() + reminder.everyDays);

          const newReminders = state.reminders.map((r) =>
            r.id === id
              ? {
                  ...r,
                  nextAt: nextDate.toISOString(),
                }
              : r
          );

          return {
            reminders: newReminders,
            ...refreshLists(newReminders),
          };
        }),

      snoozeReminder: (id, hours) =>
        set((state) => {
          const nextDate = new Date();
          nextDate.setHours(nextDate.getHours() + hours);

          const newReminders = state.reminders.map((r) =>
            r.id === id
              ? {
                  ...r,
                  nextAt: nextDate.toISOString(),
                }
              : r
          );

          return {
            reminders: newReminders,
            ...refreshLists(newReminders),
          };
        }),

      refreshDueLists: () =>
        set((state) => ({
          ...refreshLists(state.reminders),
        })),

      reset: () => set(initialState),
    }),
    {
      name: 'reminders-storage',
      storage: createJSONStorage(() => AsyncStorage),
    }
  )
);
