import { render, screen } from '@testing-library/react';
import { App } from './App';
import userEvent from '@testing-library/user-event';

// Smoke test — proves the Vitest + RTL + jsdom + jest-dom setup works.
// Replace / expand with real behavior tests as you build the app (see docs/TASK.md, Feature 8).
describe('App', () => {
  it('renders the starting heading', () => {
    render(<App />);
    expect(screen.getByRole('heading', { name: /mini-shop/iu })).toBeInTheDocument();
  });
});
it('switches the selected category and resets it', async () => {
  const user = userEvent.setup();

  render(<App />);

  expect(screen.getByText('Selected category: all')).toBeInTheDocument();

  await user.click(screen.getByRole('button', { name: 'Electronics' }));

  expect(screen.getByText('Selected category: electronics')).toBeInTheDocument();

  await user.click(screen.getByRole('button', { name: 'All products' }));

  expect(screen.getByText('Selected category: all')).toBeInTheDocument();
});
