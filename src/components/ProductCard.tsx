import type { Product } from '../types/Product';
import { formatCurrency } from '../utils/formatCurrency';
import { QuantityControls } from './QuantityControls';

export function ProductCard({ product }: { product: Product }) {
  return (
    <article className="product">
      <img src={product.image} alt={product.title} width={150} />
      <h2 title={product.title}>{product.title}</h2>
      <p className="rating">Rating: {product.rating.rate} / 5</p>
      <strong>{formatCurrency(product.price)}</strong>
      <QuantityControls product={product} />
    </article>
  );
}
