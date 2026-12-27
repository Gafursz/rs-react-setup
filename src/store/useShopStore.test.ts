import { beforeEach, describe, expect, it } from 'vitest';
import { useShopStore } from './useShopStore';

beforeEach(() => {
  useShopStore.setState(useShopStore.getInitialState(), true);
});

describe('Adding products to the cart', () => {
  it('adds a product to the cart', () => {
    useShopStore.getState().addToCart(1);

    expect(useShopStore.getState().cart).toEqual({ 1: 1 });
  });

  it('increases the quantity of an existing product', () => {
    const { addToCart } = useShopStore.getState();

    addToCart(1);
    addToCart(1);

    expect(useShopStore.getState().cart).toEqual({ 1: 2 });
  });
});

describe('Decreasing and removing products', () => {
  it('decreases product quantity', () => {
    const { addToCart, decreaseQuantity } = useShopStore.getState();

    addToCart(1);
    addToCart(1);
    decreaseQuantity(1);

    expect(useShopStore.getState().cart).toEqual({ 1: 1 });
  });

  it('removes a product when quantity reaches zero', () => {
    const { addToCart, decreaseQuantity } = useShopStore.getState();

    addToCart(1);
    decreaseQuantity(1);

    expect(useShopStore.getState().cart).toEqual({});
  });

  it('removes a product without affecting other products', () => {
    const { addToCart, removeFromCart } = useShopStore.getState();

    addToCart(1);
    addToCart(1);
    addToCart(2);
    removeFromCart(1);

    expect(useShopStore.getState().cart).toEqual({ 2: 1 });
  });

  it('ignores decreasing a missing product', () => {
    useShopStore.getState().decreaseQuantity(99);

    expect(useShopStore.getState().cart).toEqual({});
  });
});
