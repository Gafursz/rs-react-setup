import { afterEach, describe, expect, it, vi } from 'vitest';
import { fetchProducts } from './products';

afterEach(() => {
  vi.restoreAllMocks();
});
describe('fetchProducts', () => {
  it('fetches all products successfully', async () => {
    const mockProducts = [
      {
        id: 1,
        title: 'Wireless Headphones',
        price: 49.99,
        description: 'Bluetooth headphones',
        category: 'electronics',
        image: '/headphones.jpg',
        rating: {
          rate: 4.5,
          count: 120,
        },
      },
    ];

    const fetchMock = vi.spyOn(globalThis, 'fetch').mockResolvedValue(Response.json(mockProducts));

    const products = await fetchProducts();

    expect(fetchMock).toHaveBeenCalledWith('https://fakestoreapi.com/products', { signal: null });

    expect(products).toEqual(mockProducts);
  });
});
describe('fetchProducts category and error handling', () => {
  it('fetches products by category', async () => {
    const fetchMock = vi.spyOn(globalThis, 'fetch').mockResolvedValue(Response.json([]));

    await fetchProducts('electronics');

    expect(fetchMock).toHaveBeenCalledWith(
      'https://fakestoreapi.com/products/category/electronics',
      { signal: null },
    );
  });

  it('throws an error for unsuccessful HTTP responses', async () => {
    vi.spyOn(globalThis, 'fetch').mockResolvedValue(new Response(null, { status: 500 }));

    await expect(fetchProducts()).rejects.toThrow('Failed to fetch products: 500');
  });

  it('throws a TypeError for invalid product data', async () => {
    vi.spyOn(globalThis, 'fetch').mockResolvedValue(Response.json({ message: 'Invalid data' }));

    await expect(fetchProducts()).rejects.toThrow(TypeError);
  });

  it('passes the abort signal to fetch', async () => {
    const controller = new AbortController();

    const fetchMock = vi.spyOn(globalThis, 'fetch').mockResolvedValue(Response.json([]));

    await fetchProducts('electronics', controller.signal);

    expect(fetchMock.mock.calls[0]?.[1]?.signal).toBe(controller.signal);
  });
});
