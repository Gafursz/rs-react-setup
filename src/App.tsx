import { useEffect } from 'react';
import { CategoryFilter } from './components/CategoryFilter';
import { ProductList } from './components/ProductList';
import { useShopStore } from './store/useShopStore';

export function App() {
  const products = useShopStore((state) => state.products);
  const status = useShopStore((state) => state.status);
  const loadProducts = useShopStore((state) => state.loadProducts);

  useEffect(() => {
    void loadProducts();
  }, [loadProducts]);

  return (
    <main>
      <h1>Marketly Mini-shop</h1>

      <CategoryFilter />

      {(status === 'idle' || status === 'loading') && <output>Loading products...</output>}

      {status === 'error' && (
        <div role="alert">
          <p>Failed to load products.</p>

          <button type="button" onClick={() => void loadProducts()}>
            Try again
          </button>
        </div>
      )}

      {status === 'success' && <ProductList products={products} />}
    </main>
  );
}
