import { create } from 'zustand';
import type { Product } from '../types/Product';
import { fetchProducts } from '../api/products';

type LoadingStatus = 'idle' | 'loading' | 'success' | 'error';

interface ShopState {
  selectedCategory: string;
  setCategory: (category: string) => void;
  products: Product[];
  status: LoadingStatus;
  loadProducts: (category?: string) => Promise<void>;
}

let activeController: AbortController | null = null;

export const useShopStore = create<ShopState>()((set, get) => ({
  selectedCategory: 'all',
  products: [],
  status: 'idle',

  setCategory: (category) => {
    void get().loadProducts(category);
  },

  loadProducts: async (category = get().selectedCategory) => {
    const { status, selectedCategory } = get();

    if (category === selectedCategory && (status === 'loading' || status === 'success')) {
      return;
    }

    activeController?.abort();

    const controller = new AbortController();
    activeController = controller;

    set({ selectedCategory: category, status: 'loading' });

    try {
      const products = await fetchProducts(category, controller.signal);

      if (activeController !== controller) {
        return;
      }

      set({ products, status: 'success' });
    } catch {
      if (activeController !== controller) {
        return;
      }

      set({ status: 'error' });
    } finally {
      if (activeController === controller) {
        activeController = null;
      }
    }
  },
}));
