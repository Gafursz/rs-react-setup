import type { Product } from '../types/Product';

const API_URL = 'https://fakestoreapi.com/products';

export async function fetchProducts(
  category = 'all',
  signal: AbortSignal | null = null,
): Promise<Product[]> {
  const url = category === 'all' ? API_URL : `${API_URL}/category/${encodeURIComponent(category)}`;

  const response = await fetch(url, { signal });

  if (!response.ok) {
    throw new Error(`Failed to fetch products: ${response.status}`);
  }

  const products: unknown = await response.json();

  if (!Array.isArray(products)) {
    throw new TypeError('Invalid products response');
  }

  return products;
}
