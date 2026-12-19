import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter, useLocation } from 'react-router';
import { App } from './App';

function CurrentURL() {
  const { search } = useLocation();
  return <span>{search}</span>;
}

function characterResponse(name: string) {
  return Response.json({
    info: { count: 22, pages: 2 },
    results: [{ id: 1, name, status: 'Alive', species: 'Human', image: '/rick.jpeg' }],
  });
}

const request = vi.fn<typeof fetch>();

beforeEach(() => {
  request.mockReset().mockImplementation(() => Promise.resolve(characterResponse('Rick Sanchez')));
  vi.stubGlobal('fetch', request);
});

afterEach(() => {
  vi.unstubAllGlobals();
});

function renderApp(path = '/') {
  render(
    <MemoryRouter initialEntries={[path]}>
      <App />
      <CurrentURL />
    </MemoryRouter>,
  );
}

describe('App', () => {
  it('shows the catalog and the Characters page by default', async () => {
    renderApp();
    expect(await screen.findByText('Rick Sanchez')).toBeInTheDocument();
    expect(screen.getByText('?page=1')).toBeInTheDocument();
    expect(
      screen.getByRole('heading', { name: 'Character Catalog', level: 1 }),
    ).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Characters' })).toBeInTheDocument();
  });

  it('changes the active page while keeping the same navigation', async () => {
    const user = userEvent.setup();
    renderApp();
    const navigation = screen.getByRole('navigation', { name: 'Main' });
    const about = screen.getByRole('link', { name: 'About' });
    const characters = screen.getByRole('link', { name: 'Characters' });

    await user.click(about);
    expect(await screen.findByRole('heading', { name: 'About' })).toBeInTheDocument();
    expect(about).toHaveAttribute('aria-current', 'page');
    expect(characters).not.toHaveAttribute('aria-current');
    expect(screen.getByRole('navigation', { name: 'Main' })).toBe(navigation);

    await user.click(characters);
    expect(await screen.findByRole('heading', { name: 'Characters' })).toBeInTheDocument();
    expect(await screen.findByText('Rick Sanchez')).toBeInTheDocument();
    expect(characters).toHaveAttribute('aria-current', 'page');
    expect(screen.queryByRole('heading', { name: 'About' })).not.toBeInTheDocument();
  });

  it('opens About directly inside the shared layout', () => {
    renderApp('/about');
    expect(screen.getByRole('heading', { name: 'About' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Characters' })).toHaveAttribute('href', '/?page=1');
  });
});

describe('Catalog pagination', () => {
  it('preserves the search when switching pages and resets the page on a new search', async () => {
    const user = userEvent.setup();
    request
      .mockResolvedValueOnce(characterResponse('Rick Sanchez'))
      .mockResolvedValueOnce(characterResponse('Mechanical Rick'))
      .mockResolvedValueOnce(characterResponse('Morty Smith'));

    renderApp('/?page=1&search=rick');
    await screen.findByText('Rick Sanchez');
    expect(screen.getByRole('button', { name: 'Previous page' })).toBeDisabled();
    await user.click(screen.getByRole('button', { name: 'Next page' }));
    await screen.findByText('Mechanical Rick');
    expect(screen.getByText('?page=2&search=rick')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Next page' })).toBeDisabled();
    expect(request).toHaveBeenLastCalledWith(
      'https://rickandmortyapi.com/api/character/?page=2&name=rick',
      expect.anything(),
    );

    const field = screen.getByRole('searchbox');
    await user.clear(field);
    await user.type(field, 'Morty{Enter}');
    await screen.findByText('Morty Smith');
    expect(screen.getByText('?page=1&search=Morty')).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: 'Clear search' }));
    await screen.findByText('Rick Sanchez');
    expect(screen.getByText('?page=1')).toBeInTheDocument();
  });

  it('corrects invalid pages and keeps the search filter', async () => {
    renderApp('/?page=-2&search=rick');
    await screen.findByText('Rick Sanchez');
    expect(screen.getByText('?page=1&search=rick')).toBeInTheDocument();
  });

  it('returns to the first page if a bookmarked page no longer exists', async () => {
    request.mockResolvedValueOnce(new Response(null, { status: 404 }));
    renderApp('/?page=500');
    await screen.findByText('Rick Sanchez');
    expect(screen.getByText('?page=1')).toBeInTheDocument();
  });
});

describe('Catalog feedback', () => {
  it('hides the pagination controls when no characters match', async () => {
    request.mockResolvedValueOnce(new Response(null, { status: 404 }));
    renderApp('/?page=1&search=xyz');
    await screen.findByText(/no characters found/iu);
    expect(screen.queryByRole('navigation', { name: 'Character pages' })).not.toBeInTheDocument();
  });

  it('shows loading and lets the user retry a failed request', async () => {
    const user = userEvent.setup();
    request.mockResolvedValueOnce(new Response(null, { status: 503 }));
    renderApp('/?page=1');
    expect(screen.getByText(/loading characters/iu)).toBeInTheDocument();
    await user.click(await screen.findByRole('button', { name: 'Try again' }));
    expect(await screen.findByText('Rick Sanchez')).toBeInTheDocument();
  });
});
