import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { App } from './App';
import { useShopStore } from './store/useShopStore';

beforeEach(() => {
  useShopStore.setState(useShopStore.getInitialState(), true);

  vi.spyOn(globalThis, 'fetch').mockImplementation(() => Promise.resolve(Response.json([])));
});

afterEach(() => {
  vi.restoreAllMocks();
  window.history.replaceState(null, '', window.location.pathname);
});

describe('App', () => {
  it('renders the starting heading', async () => {
    render(<App />);

    expect(screen.getByRole('heading', { name: /mini-shop/iu })).toBeInTheDocument();

    await screen.findByRole('region', { name: 'Products' });
  });

  it('switches the selected category and resets it', async () => {
    const user = userEvent.setup();

    render(<App />);

    await screen.findByRole('region', { name: 'Products' });

    const all = screen.getByRole('link', { name: 'All products' });
    const electronics = screen.getByRole('link', { name: 'Electronics' });
    expect(all).toHaveAttribute('aria-current', 'page');

    await user.click(electronics);
    await screen.findByRole('link', { name: 'Electronics', current: 'page' });
    expect(window.location.hash).toBe('#/electronics');

    await user.click(all);
    await screen.findByRole('link', { name: 'All products', current: 'page' });
    expect(window.location.hash).toBe('#/all');
    await screen.findByRole('region', { name: 'Products' });
  });

  it('shows an error and retries loading products', async () => {
    const user = userEvent.setup();

    vi.mocked(globalThis.fetch).mockRejectedValueOnce(new TypeError('Network error'));

    render(<App />);

    expect(await screen.findByRole('alert')).toHaveTextContent('Failed to load products.');

    await user.click(screen.getByRole('button', { name: 'Try again' }));

    expect(await screen.findByRole('region', { name: 'Products' })).toBeInTheDocument();

    expect(screen.queryByRole('alert')).not.toBeInTheDocument();
    expect(globalThis.fetch).toHaveBeenCalledTimes(2);
  });
});

describe('Cart panel', () => {
  it('opens an empty cart and closes with Escape or Continue shopping', async () => {
    const user = userEvent.setup();
    render(<App />);
    const button = screen.getByRole('button', { name: /cart/iu });
    await user.click(button);
    expect(screen.getByText('Your cart is empty')).toBeInTheDocument();
    await user.keyboard('{Escape}');
    expect(button).toHaveAttribute('aria-expanded', 'false');
    await user.click(button);
    await user.click(screen.getByRole('button', { name: 'Continue shopping' }));
    expect(screen.queryByRole('complementary')).not.toBeInTheDocument();
  });

  it('keeps items and totals across category changes and updates quantities', async () => {
    const user = userEvent.setup();
    const item = {
      id: 1,
      title: 'Backpack',
      price: 19.95,
      category: "men's clothing",
      description: 'Canvas',
      image: '/bag.png',
      rating: { rate: 4, count: 1 },
    };
    vi.mocked(globalThis.fetch).mockResolvedValueOnce(Response.json([item]));
    render(<App />);
    await user.click(await screen.findByRole('button', { name: 'Add to cart' }));
    const button = screen.getByRole('button', { name: /cart/iu });
    expect(button).toHaveTextContent('$19.95');
    await user.click(button);
    const panel = within(screen.getByRole('complementary', { name: 'Your cart' }));
    await user.click(panel.getByRole('button', { name: 'Increase quantity of Backpack' }));
    expect(panel.getByText('Total (2 items)')).toBeInTheDocument();
    expect(button).toHaveTextContent('$39.90');

    await user.click(screen.getByRole('link', { name: 'Electronics' }));
    await screen.findByRole('link', { name: 'Electronics', current: 'page' });
    expect(screen.queryByRole('article')).not.toBeInTheDocument();
    expect(panel.getByText('Backpack')).toBeInTheDocument();
    expect(button).toHaveTextContent('$39.90');
    await user.click(panel.getByRole('button', { name: 'Decrease quantity of Backpack' }));
    expect(button).toHaveTextContent('$19.95');
    await user.click(panel.getByRole('button', { name: 'Remove Backpack' }));
    expect(panel.getByText('Your cart is empty')).toBeInTheDocument();
    expect(button).toHaveTextContent('$0.00');
  });
});
