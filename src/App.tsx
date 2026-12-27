import { ProductList } from './components/ProductList';
import { useShopStore } from './store/useShopStore';
import { useEffect } from 'react';

export function App() {
  const selectedCategory = useShopStore((state) => state.selectedCategory);
  const setCategory = useShopStore((state) => state.setCategory);
  const products = useShopStore((state) => state.products);
  const status = useShopStore((state) => state.status);
  const loadProducts = useShopStore((state) => state.loadProducts);

  useEffect(() => {
    loadProducts();
  }, [loadProducts]);

  return (
    <main>
      <h1>Marketly Mini-shop</h1>
      <button type="button" onClick={() => setCategory('all')}>
        All products
      </button>
      <button type="button" onClick={() => setCategory('electronics')}>
        Electronics
      </button>
      <p>Selected category: {selectedCategory}</p>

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
