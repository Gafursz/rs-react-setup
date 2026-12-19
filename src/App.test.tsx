import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router';
import { App } from './App';

function renderApp(path = '/') {
  render(
    <MemoryRouter initialEntries={[path]}>
      <App />
    </MemoryRouter>,
  );
}

describe('App', () => {
  it('shows the catalog and the Characters page by default', () => {
    renderApp();
    expect(
      screen.getByRole('heading', { name: 'Character Catalog', level: 1 }),
    ).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Characters' })).toBeInTheDocument();
  });

  it('changes the active page while keeping the same navigation', async () => {
    const user = userEvent.setup();
    renderApp();
    const navigation = screen.getByRole('navigation');
    const about = screen.getByRole('link', { name: 'About' });
    const characters = screen.getByRole('link', { name: 'Characters' });

    await user.click(about);
    expect(await screen.findByRole('heading', { name: 'About' })).toBeInTheDocument();
    expect(about).toHaveAttribute('aria-current', 'page');
    expect(characters).not.toHaveAttribute('aria-current');
    expect(screen.getByRole('navigation')).toBe(navigation);

    await user.click(characters);
    expect(await screen.findByRole('heading', { name: 'Characters' })).toBeInTheDocument();
    expect(characters).toHaveAttribute('aria-current', 'page');
    expect(screen.queryByRole('heading', { name: 'About' })).not.toBeInTheDocument();
  });

  it('opens About directly inside the shared layout', () => {
    renderApp('/about');
    expect(screen.getByRole('heading', { name: 'About' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Characters' })).toHaveAttribute('href', '/');
  });
});
