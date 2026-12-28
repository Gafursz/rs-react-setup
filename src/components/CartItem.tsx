import { useShopStore } from '../store/useShopStore';
import { formatCurrency, lineTotalCents } from '../utils/formatCurrency';
import { Icon } from './Icon';
import { QuantityControls } from './QuantityControls';

export function CartItem({ id }: { id: number }) {
  const product = useShopStore((state) => state.productsById[id]);
  const quantity = useShopStore((state) => state.cart[id] ?? 0);
  const remove = useShopStore((state) => state.removeFromCart);
  const title = product?.title ?? `Product #${id}`;

  return (
    <li className="cart-item">
      {product && <img src={product.image} alt="" width={60} />}
      <div>
        <h3>{title}</h3>
        {product ? (
          <>
            <p>{formatCurrency(product.price)} each</p>
            <QuantityControls product={product} />
          </>
        ) : (
          <p>Price unavailable · Qty {quantity}</p>
        )}
      </div>
      <div className="line-price">
        {product && (
          <strong>{formatCurrency(lineTotalCents(product.price, quantity) / 100)}</strong>
        )}
        <button
          type="button"
          className="icon-button"
          aria-label={`Remove ${title}`}
          onClick={() => remove(id)}
        >
          <Icon name="remove" />
        </button>
      </div>
    </li>
  );
}
