import { selectItemCount, selectTotal } from '../store/cartSelectors';
import { useShopStore } from '../store/useShopStore';
import { formatCurrency } from '../utils/formatCurrency';
import { Icon } from './Icon';

export function CartButton() {
  const open = useShopStore((state) => state.isCartOpen);
  const setCartOpen = useShopStore((state) => state.setCartOpen);
  const count = useShopStore(selectItemCount);
  const total = useShopStore(selectTotal);

  return (
    <button
      type="button"
      className="cart-button"
      aria-expanded={open}
      aria-controls={open ? 'cart-panel' : undefined}
      onClick={() => setCartOpen(!open)}
    >
      <Icon name="cart" />
      Cart <span className="badge">{count}</span>
      <span className="cart-price">{total === null ? 'Pending' : formatCurrency(total)}</span>
    </button>
  );
}
