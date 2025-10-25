import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';
import type { CameraState } from '../types';

interface CameraStore extends CameraState {
  // Actions
  setActive: (isActive: boolean) => void;
  toggleFlash: () => void;
  toggleCamera: () => void;
  setZoom: (zoom: number) => void;
  setCapturing: (isCapturing: boolean) => void;
  setLastCaptured: (uri: string) => void;
  reset: () => void;
}

const initialState: CameraState = {
  isActive: false,
  flash: 'auto',
  cameraType: 'back',
  zoom: 1,
  isCapturing: false,
  lastCapturedUri: undefined,
};

export const useCameraStore = create<CameraStore>()(
  persist(
    (set) => ({
      ...initialState,

      setActive: (isActive) => set({ isActive }),

      toggleFlash: () =>
        set((state) => ({
          flash: state.flash === 'off' ? 'on' : state.flash === 'on' ? 'auto' : 'off',
        })),

      toggleCamera: () =>
        set((state) => ({
          cameraType: state.cameraType === 'back' ? 'front' : 'back',
        })),

      setZoom: (zoom) => set({ zoom: Math.max(1, Math.min(zoom, 10)) }),

      setCapturing: (isCapturing) => set({ isCapturing }),

      setLastCaptured: (uri) => set({ lastCapturedUri: uri }),

      reset: () => set(initialState),
    }),
    {
      name: 'camera-storage',
      storage: createJSONStorage(() => AsyncStorage),
      partialize: (state) => ({
        flash: state.flash,
        cameraType: state.cameraType,
      }),
    }
  )
);
