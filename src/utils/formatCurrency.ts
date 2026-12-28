const usd = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' });

export function formatCurrency(amount: number) {
  return usd.format(amount);
}

export function lineTotalCents(price: number, quantity: number) {
  return Math.round(price * 100) * quantity;
}
