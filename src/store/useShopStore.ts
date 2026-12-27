import { create } from 'zustand';
import type { Product } from '../types/Product';
import { fetchProducts } from '../api/products';

type LoadingStatus = 'idle' | 'loading' | 'success' | 'error';

interface ShopState {
  selectedCategory: string;
  setCategory: (category: string) => void;

  products: Product[];
  status: LoadingStatus;
  loadProducts: () => Promise<void>;
}

export const useShopStore = create<ShopState>()((set, get) => ({
  selectedCategory: 'all',

  setCategory: (category) => set({ selectedCategory: category }),
  products: [],
  status: 'idle',

  loadProducts: async () => {
    const { status } = get();

    if (status === 'loading' || status === 'success') {
      return;
    }

    set({ status: 'loading' });

    try {
      const products = await fetchProducts();

      set({
        products,
        status: 'success',
      });
    } catch {
      set({ status: 'error' });
    }
  },
}));
