import { useEffect } from 'react';
import { useShallow } from 'zustand/react/shallow';
import { selectItemCount, selectTotal } from '../store/cartSelectors';
import { useShopStore } from '../store/useShopStore';
import { formatCurrency } from '../utils/formatCurrency';
import { CartItem } from './CartItem';
import { Icon } from './Icon';

function CartTotal() {
  const count = useShopStore(selectItemCount);
  const total = useShopStore(selectTotal);

  return (
    <p className="total" aria-live="polite">
      <span>
        Total ({count} {count === 1 ? 'item' : 'items'})
      </span>
      <strong>{total === null ? 'Price unavailable' : formatCurrency(total)}</strong>
    </p>
  );
}

function EmptyCart() {
  return (
    <div className="empty">
      <Icon name="bag" />
      <p>Your cart is empty</p>
    </div>
  );
}

export function CartPanel() {
  const ids = useShopStore(useShallow((state) => Object.keys(state.cart)));
  const setCartOpen = useShopStore((state) => state.setCartOpen);
  const close = () => setCartOpen(false);

  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setCartOpen(false);
      }
    }
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [setCartOpen]);

  return (
    <>
      <button
        type="button"
        aria-label="Dismiss cart"
        className="backdrop"
        tabIndex={-1}
        onClick={close}
      />
      <aside id="cart-panel" aria-label="Your cart">
        <div className="cart-heading">
          <h2>Your cart</h2>
          <button type="button" className="icon-button" aria-label="Close cart" onClick={close}>
            <Icon name="close" />
          </button>
        </div>
        {ids.length > 0 ? (
          <ul>
            {ids.map((id) => (
              <CartItem key={id} id={Number(id)} />
            ))}
          </ul>
        ) : (
          <EmptyCart />
        )}
        <CartTotal />
        <button type="button" className="continue" onClick={close}>
          Continue shopping
        </button>
      </aside>
    </>
  );
}
