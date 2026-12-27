import { render, screen } from '@testing-library/react';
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

    expect(screen.getByText('Selected category: all')).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: 'Electronics' }));

    expect(screen.getByText('Selected category: electronics')).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: 'All products' }));

    expect(screen.getByText('Selected category: all')).toBeInTheDocument();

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
