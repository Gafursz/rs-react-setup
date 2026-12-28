import type { ShopState } from './useShopStore';
import { lineTotalCents } from '../utils/formatCurrency';

export function selectItemCount({ cart }: ShopState) {
  return Object.values(cart).reduce<number>((sum, quantity) => sum + (quantity ?? 0), 0);
}

export function selectTotal({ cart, productsById }: ShopState) {
  let cents = 0;

  for (const [key, quantity] of Object.entries(cart)) {
    const product = productsById[Number(key)];
    if (!product) {
      return null;
    }
    cents += lineTotalCents(product.price, quantity ?? 0);
  }

  return cents / 100;
}
