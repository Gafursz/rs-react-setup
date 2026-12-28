import { afterEach, describe, expect, it, vi } from 'vitest';
import { selectTotal } from './cartSelectors';
import { useShopStore } from './useShopStore';

const bag = {
  id: 1,
  title: 'Backpack',
  price: 19.95,
  category: "men's clothing",
  description: 'Canvas backpack',
  image: '/bag.png',
  rating: { rate: 4, count: 2 },
};
const watch = { ...bag, id: 2, title: 'Watch', category: 'electronics', price: 50 };
const key = 'marketly-cart';

afterEach(() => {
  vi.restoreAllMocks();
  useShopStore.setState(useShopStore.getInitialState(), true);
  localStorage.removeItem(key);
});

describe('Cart persistence', () => {
  it('saves only cart products and removes their details when the last unit is removed', () => {
    useShopStore.setState({ productsById: { 1: bag, 2: watch }, isCartOpen: true });
    const { addToCart, decreaseQuantity } = useShopStore.getState();
    addToCart(1);
    addToCart(1);
    const saved = JSON.parse(localStorage.getItem(key) ?? '{}');
    expect(saved.state).toEqual({ cart: { 1: 2 }, productsById: { 1: bag } });

    decreaseQuantity(1);
    decreaseQuantity(1);
    const empty = JSON.parse(localStorage.getItem(key) ?? '{}');
    expect(empty.state).toEqual({ cart: {}, productsById: {} });
  });

  it('keeps the saved total until a matching product is fetched', async () => {
    localStorage.setItem(
      key,
      JSON.stringify({ state: { cart: { 1: 2 }, productsById: { 1: bag } } }),
    );
    const request = vi
      .spyOn(globalThis, 'fetch')
      .mockRejectedValueOnce(new TypeError('Offline'))
      .mockResolvedValueOnce(Response.json([watch]))
      .mockResolvedValueOnce(Response.json([{ ...bag, price: 21 }]));

    await useShopStore.persist.rehydrate();
    const { loadProducts } = useShopStore.getState();
    expect(request).not.toHaveBeenCalled();
    expect(selectTotal(useShopStore.getState())).toBe(39.9);
    await loadProducts('electronics');
    expect(useShopStore.getState().status).toBe('error');
    expect(selectTotal(useShopStore.getState())).toBe(39.9);
    await loadProducts('electronics');
    expect(selectTotal(useShopStore.getState())).toBe(39.9);
    await loadProducts("men's clothing");
    expect(selectTotal(useShopStore.getState())).toBe(42);
    expect(request).toHaveBeenCalledTimes(3);
    const saved = JSON.parse(localStorage.getItem(key) ?? '{}');
    expect(saved.state.productsById[1].price).toBe(21);
  });
});

it('keeps the in-memory cart usable when storage is full', () => {
  vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => {
    throw new DOMException('Storage full', 'QuotaExceededError');
  });
  useShopStore.getState().addToCart(1);
  expect(useShopStore.getState().cart).toEqual({ 1: 1 });
});
