import { useEffect, useState } from 'react';
import { CartButton } from './components/CartButton';
import { CartPanel } from './components/CartPanel';
import { CategoryFilter, CategoryHeading } from './components/CategoryFilter';
import { Icon } from './components/Icon';
import { ProductList } from './components/ProductList';
import { ThemeButton, ThemeProvider } from './components/Theme';
import { useShopStore } from './store/useShopStore';
import './shop.css';

function Catalog() {
  const products = useShopStore((state) => state.products);
  const status = useShopStore((state) => state.status);
  const loadProducts = useShopStore((state) => state.loadProducts);

  if (status === 'error') {
    return (
      <div role="alert" className="notice">
        <p>Failed to load products.</p>
        <button type="button" onClick={() => void loadProducts()}>
          Try again
        </button>
      </div>
    );
  }

  if (status !== 'success') {
    return <output className="notice">Loading products...</output>;
  }

  return (
    <>
      <CategoryHeading count={products.length} />
      <ProductList products={products} />
    </>
  );
}

function useMobileLayout() {
  const [mobile, setMobile] = useState(false);

  useEffect(() => {
    if (!window.matchMedia) {
      return;
    }
    const query = window.matchMedia('(max-width: 800px)');
    const update = () => setMobile(query.matches);
    update();
    query.addEventListener('change', update);
    return () => query.removeEventListener('change', update);
  }, []);

  return mobile;
}

export function App() {
  const open = useShopStore((state) => state.isCartOpen);
  const mobile = useMobileLayout();
  const overlay = mobile && open;

  return (
    <ThemeProvider>
      <header>
        <div className="bar">
          <h1>
            <Icon name="bag" />
            Marketly<span className="sr-only"> Mini-shop</span>
          </h1>
          <ThemeButton />
          <CartButton />
        </div>
      </header>
      <main className={open ? 'with-cart' : ''}>
        <div className="catalog" inert={overlay}>
          <CategoryFilter />
          <Catalog />
        </div>
        {open && <CartPanel />}
      </main>
    </ThemeProvider>
  );
}
