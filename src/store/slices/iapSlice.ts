import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';
import type { IAPState, Purchase, Product } from '../types';

interface IAPStore extends IAPState {
  // Actions
  setPremium: (isPremium: boolean) => void;
  addPurchase: (purchase: Purchase) => void;
  setProducts: (products: Product[]) => void;
  setRestoring: (isRestoring: boolean) => void;
  reset: () => void;
}

const initialState: IAPState = {
  isPremium: false,
  purchases: [],
  products: [],
  isRestoring: false,
};

export const useIAPStore = create<IAPStore>()(
  persist(
    (set) => ({
      ...initialState,

      setPremium: (isPremium) => set({ isPremium }),

      addPurchase: (purchase) =>
        set((state) => ({
          purchases: [purchase, ...state.purchases.filter((p) => p.productId !== purchase.productId)],
          isPremium: true,
        })),

      setProducts: (products) => set({ products }),

      setRestoring: (isRestoring) => set({ isRestoring }),

      reset: () => set(initialState),
    }),
    {
      name: 'iap-storage',
      storage: createJSONStorage(() => AsyncStorage),
    }
  )
);
