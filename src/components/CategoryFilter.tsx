import { useShopStore } from '../store/useShopStore';

const categories = [
  { value: 'all', label: 'All products' },
  { value: 'electronics', label: 'Electronics' },
  { value: "men's clothing", label: "Men's clothing" },
  { value: "women's clothing", label: "Women's clothing" },
  { value: 'jewelery', label: 'Jewelry' },
];

export function CategoryFilter() {
  const selectedCategory = useShopStore((state) => state.selectedCategory);
  const setCategory = useShopStore((state) => state.setCategory);

  return (
    <section aria-label="Product categories">
      {categories.map((category) => (
        <button
          key={category.value}
          type="button"
          aria-pressed={selectedCategory === category.value}
          onClick={() => setCategory(category.value)}
        >
          {category.label}
        </button>
      ))}

      <p>Selected category: {selectedCategory}</p>
    </section>
  );
}
