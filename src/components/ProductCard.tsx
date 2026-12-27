import type { Product } from '../types/Product';
import { useShopStore } from '../store/useShopStore';

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const quantity = useShopStore((state) => state.cart[product.id] ?? 0);
  const addToCart = useShopStore((state) => state.addToCart);
  const decreaseQuantity = useShopStore((state) => state.decreaseQuantity);

  return (
    <article>
      <img src={product.image} alt={product.title} width={150} />

      <h2>{product.title}</h2>

      <p>Rating: {product.rating.rate} / 5</p>

      <p>${product.price.toFixed(2)}</p>

      {quantity === 0 ? (
        <button type="button" onClick={() => addToCart(product.id)}>
          Add to cart
        </button>
      ) : (
        <div>
          <button
            type="button"
            aria-label={`Decrease quantity of ${product.title}`}
            onClick={() => decreaseQuantity(product.id)}
          >
            −
          </button>

          <output>{quantity}</output>

          <button
            type="button"
            aria-label={`Increase quantity of ${product.title}`}
            onClick={() => addToCart(product.id)}
          >
            +
          </button>
        </div>
      )}
    </article>
  );
}
