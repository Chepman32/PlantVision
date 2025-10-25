import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';
import type { GardenState, UserPlant } from '../types';

interface GardenStore extends GardenState {
  // Actions
  addPlant: (plant: UserPlant) => void;
  updatePlant: (id: string, updates: Partial<UserPlant>) => void;
  removePlant: (id: string) => void;
  setSortBy: (sortBy: GardenState['sortBy']) => void;
  setGroupBy: (groupBy: GardenState['groupBy']) => void;
  setFilterRoom: (room: string | undefined) => void;
  reorderPlants: (plants: UserPlant[]) => void;
  reset: () => void;
}

const initialState: GardenState = {
  plants: [],
  sortBy: 'date',
  groupBy: 'none',
  filterRoom: undefined,
};

export const useGardenStore = create<GardenStore>()(
  persist(
    (set) => ({
      ...initialState,

      addPlant: (plant) =>
        set((state) => ({
          plants: [plant, ...state.plants],
        })),

      updatePlant: (id, updates) =>
        set((state) => ({
          plants: state.plants.map((p) => (p.id === id ? { ...p, ...updates, updatedAt: new Date().toISOString() } : p)),
        })),

      removePlant: (id) =>
        set((state) => ({
          plants: state.plants.filter((p) => p.id !== id),
        })),

      setSortBy: (sortBy) => set({ sortBy }),

      setGroupBy: (groupBy) => set({ groupBy }),

      setFilterRoom: (filterRoom) => set({ filterRoom }),

      reorderPlants: (plants) => set({ plants }),

      reset: () => set(initialState),
    }),
    {
      name: 'garden-storage',
      storage: createJSONStorage(() => AsyncStorage),
    }
  )
);

// Selectors
export const selectPlantsByRoom = (state: GardenStore) => {
  const { plants, filterRoom } = state;
  if (!filterRoom) return plants;
  return plants.filter((p) => p.room === filterRoom);
};

export const selectSortedPlants = (state: GardenStore) => {
  const plants = selectPlantsByRoom(state);
  const { sortBy } = state;

  return [...plants].sort((a, b) => {
    switch (sortBy) {
      case 'name':
        return (a.nickname || '').localeCompare(b.nickname || '');
      case 'room':
        return (a.room || '').localeCompare(b.room || '');
      case 'date':
      default:
        return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
    }
  });
};
