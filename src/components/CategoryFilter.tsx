import { useEffect } from 'react';
import { useShopStore } from '../store/useShopStore';
import { Icon } from './Icon';

const categories = [
  { hash: '#/all', value: 'all', label: 'All products', icon: 'grid' },
  { hash: '#/men', value: "men's clothing", label: "Men's clothing", icon: 'shirt' },
  { hash: '#/women', value: "women's clothing", label: "Women's clothing", icon: 'dress' },
  { hash: '#/jewelry', value: 'jewelery', label: 'Jewelry', icon: 'gem' },
  { hash: '#/electronics', value: 'electronics', label: 'Electronics', icon: 'monitor' },
] as const;

export function CategoryHeading({ count }: { count: number }) {
  const selected = useShopStore((state) => state.selectedCategory);
  const category = categories.find((item) => item.value === selected);

  return (
    <div className="catalog-heading">
      <h2>{category?.label ?? 'All products'}</h2>
      <span>
        {count} {count === 1 ? 'product' : 'products'}
      </span>
    </div>
  );
}

export function CategoryFilter() {
  const selected = useShopStore((state) => state.selectedCategory);
  const setCategory = useShopStore((state) => state.setCategory);

  useEffect(() => {
    function syncCategory() {
      const category = categories.find((item) => item.hash === window.location.hash);
      setCategory(category?.value ?? 'all');
    }

    syncCategory();
    window.addEventListener('hashchange', syncCategory);
    return () => window.removeEventListener('hashchange', syncCategory);
  }, [setCategory]);

  return (
    <nav aria-label="Product categories">
      {categories.map(({ hash, value, label, icon }) => (
        <a key={hash} href={hash} aria-current={selected === value ? 'page' : undefined}>
          <Icon name={icon} />
          {label}
        </a>
      ))}
    </nav>
  );
}
