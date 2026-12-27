import type { Product } from '../types/Product';

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  return (
    <article>
      <img src={product.image} alt={product.title} width={150} />

      <h2>{product.title}</h2>

      <p>Rating: {product.rating.rate} / 5</p>

      <p>${product.price.toFixed(2)}</p>
    </article>
  );
}
