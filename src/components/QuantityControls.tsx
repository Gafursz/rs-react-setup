import { useShopStore } from '../store/useShopStore';
import type { Product } from '../types/Product';

export function QuantityControls({ product }: { product: Product }) {
  const quantity = useShopStore((state) => state.cart[product.id] ?? 0);
  const add = useShopStore((state) => state.addToCart);
  const decrease = useShopStore((state) => state.decreaseQuantity);

  if (!quantity) {
    return (
      <button type="button" className="add" onClick={() => add(product.id)}>
        <span aria-hidden="true">+</span> Add to cart
      </button>
    );
  }

  return (
    <div className="stepper">
      <button
        type="button"
        aria-label={`Decrease quantity of ${product.title}`}
        onClick={() => decrease(product.id)}
      >
        −
      </button>
      <output aria-label={`Quantity of ${product.title}`}>{quantity}</output>
      <button
        type="button"
        aria-label={`Increase quantity of ${product.title}`}
        onClick={() => add(product.id)}
      >
        +
      </button>
    </div>
  );
}
