import { create, type StoreApi } from 'zustand';
import { persist } from 'zustand/middleware';
import { cartPersistence } from './cartPersistence';
import type { Product } from '../types/Product';
import { fetchProducts } from '../api/products';

export interface ShopState {
  isCartOpen: boolean;
  setCartOpen: (isOpen: boolean) => void;
  selectedCategory: string;
  products: Product[];
  productsById: Partial<Record<number, Product>>;
  cart: Partial<Record<number, number>>;
  status: 'idle' | 'loading' | 'success' | 'error';

  setCategory: (category: string) => void;
  addToCart: (productId: number) => void;
  decreaseQuantity: (productId: number) => void;
  removeFromCart: (productId: number) => void;
  loadProducts: (category?: string) => Promise<void>;
}

function createProductLoader(store: StoreApi<ShopState>) {
  let activeController: AbortController | null = null;

  return async (category = store.getState().selectedCategory) => {
    const { status, selectedCategory } = store.getState();

    if (category === selectedCategory && (status === 'loading' || status === 'success')) {
      return;
    }

    activeController?.abort();
    activeController = new AbortController();

    const { signal } = activeController;

    store.setState({ selectedCategory: category, status: 'loading' });

    try {
      const products = await fetchProducts(category, signal);

      if (signal.aborted) {
        return;
      }

      const productsById = { ...store.getState().productsById };

      for (const product of products) {
        productsById[product.id] = product;
      }

      store.setState({ products, productsById, status: 'success' });
    } catch {
      if (!signal.aborted) {
        store.setState({ status: 'error' });
      }
    } finally {
      if (!signal.aborted) {
        activeController = null;
      }
    }
  };
}

export const useShopStore = create<ShopState>()(
  persist(
    (set, get, store) => ({
      selectedCategory: 'all',
      products: [],
      productsById: {},
      cart: {},
      isCartOpen: false,
      setCartOpen: (isOpen) => set({ isCartOpen: isOpen }),
      status: 'idle',

      loadProducts: createProductLoader(store),

      setCategory: (category) => void get().loadProducts(category),

      addToCart: (productId) => {
        const { cart } = get();
        set({ cart: { ...cart, [productId]: (cart[productId] ?? 0) + 1 } });
      },

      decreaseQuantity: (productId) => {
        const { cart, removeFromCart } = get();
        const quantity = cart[productId];

        if (!quantity) {
          return;
        }

        if (quantity === 1) {
          removeFromCart(productId);
          return;
        }

        set({ cart: { ...cart, [productId]: quantity - 1 } });
      },

      removeFromCart: (productId) => {
        const cart = { ...get().cart };
        delete cart[productId];
        set({ cart });
      },
    }),
    cartPersistence,
  ),
);
