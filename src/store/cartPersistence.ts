import { createJSONStorage, type PersistOptions } from 'zustand/middleware';
import type { ShopState } from './useShopStore';

type SavedCart = Pick<ShopState, 'cart' | 'productsById'>;

function cartSnapshot(state: SavedCart): SavedCart {
  const cart: SavedCart['cart'] = {};
  const productsById: SavedCart['productsById'] = {};

  for (const key of Object.keys(state.cart)) {
    const id = Number(key);
    const quantity = state.cart[id];
    if (!quantity || !Number.isSafeInteger(quantity) || quantity < 1) {
      continue;
    }

    cart[id] = quantity;
    const product = state.productsById[id];
    if (product?.id === id && typeof product.title === 'string' && Number.isFinite(product.price)) {
      productsById[id] = product;
    }
  }

  return { cart, productsById };
}

export const cartPersistence: PersistOptions<ShopState, SavedCart> = {
  name: 'marketly-cart',
  partialize: cartSnapshot,

  merge: (saved, current) => {
    const data = saved as SavedCart | undefined;
    if (!data?.cart || !data.productsById) {
      return current;
    }

    return { ...current, ...cartSnapshot(data) };
  },

  storage: createJSONStorage(() => ({
    getItem: (key) => localStorage.getItem(key),
    removeItem: (key) => localStorage.removeItem(key),
    setItem: (key, value) => {
      try {
        localStorage.setItem(key, value);
      } catch {
        // A full or blocked storage area should not interrupt shopping.
      }
    },
  })),
};
