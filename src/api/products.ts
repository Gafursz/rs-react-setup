import type { Product } from '../types/Product';

const API_URL = 'https://fakestoreapi.com/products';

export async function fetchProducts(): Promise<Product[]> {
  const response = await fetch(API_URL);

  if (!response.ok) {
    throw new Error(`Failed to fetch products: ${response.status}`);
  }

  const products: unknown = await response.json();

  if (!Array.isArray(products)) {
    throw new TypeError('Invalid products response');
  }

  return products;
}
