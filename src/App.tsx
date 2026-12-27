import { useShopStore } from './store/useShopStore';

export function App() {
  const selectedCategory = useShopStore((state) => state.selectedCategory);

  const setCategory = useShopStore((state) => state.setCategory);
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
    </main>
  );
}
