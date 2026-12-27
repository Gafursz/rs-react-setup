import { create } from 'zustand';

interface ShopState {
  selectedCategory: string;
  setCategory: (category: string) => void;
}

export const useShopStore = create<ShopState>()((set) => ({
  selectedCategory: 'all',

  setCategory: (category) => set({ selectedCategory: category }),
}));
