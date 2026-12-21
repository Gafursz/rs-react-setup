import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { characterResponse, renderApp, request, setupTests } from '../test-utils';

setupTests();

function rickDetails() {
  return Response.json({
    id: 1,
    name: 'Rick Sanchez',
    image: '/rick.jpeg',
    status: 'Alive',
    species: 'Human',
    gender: 'Male',
    origin: { name: 'Earth (C-137)' },
    location: { name: 'Citadel of Ricks' },
    episode: ['one'],
  });
}

describe('Character details', () => {
  it('opens and closes a card without losing the filtered list', async () => {
    const user = userEvent.setup();
    renderApp('/?page=2&search=rick');
    const card = await screen.findByRole('link', { name: 'Rick Sanchez' });
    expect(screen.queryByRole('complementary', { name: 'Character details' })).toBeNull();
    expect(card).toHaveAttribute('href', '/details/1?page=2&search=rick');
    request.mockResolvedValueOnce(rickDetails());
    await user.click(card);
    expect(await screen.findByText('Earth (C-137)')).toBeInTheDocument();
    expect(card).toHaveAttribute('aria-current', 'page');
    const close = screen.getByRole('link', { name: 'Close details' });
    expect(close).toHaveAttribute('href', '/?page=2&search=rick');
    await user.click(close);
    expect(screen.queryByRole('complementary', { name: 'Character details' })).toBeNull();
    expect(screen.getByText('?page=2&search=rick')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Rick Sanchez' })).toBe(card);
    expect(request).toHaveBeenCalledTimes(2);
  });

  it('opens a direct link and closes the panel when changing pages', async () => {
    const user = userEvent.setup();
    request.mockImplementation((url) =>
      Promise.resolve(
        String(url).endsWith('/1') ? rickDetails() : characterResponse('Rick Sanchez'),
      ),
    );
    renderApp('/details/1?page=1&search=rick');
    expect(await screen.findByText('Citadel of Ricks')).toBeInTheDocument();
    await user.click(await screen.findByRole('button', { name: 'Next page' }));
    await screen.findByText('Rick Sanchez');
    expect(screen.getByText('?page=2&search=rick')).toBeInTheDocument();
    expect(screen.queryByRole('link', { name: 'Close details' })).toBeNull();
  });

  it('cancels a pending detail request when the panel closes', async () => {
    const user = userEvent.setup();
    renderApp('/?page=1');
    const card = await screen.findByRole('link', { name: 'Rick Sanchez' });
    request.mockImplementationOnce(() => new Promise<Response>(() => {}));
    await user.click(card);
    expect(screen.getByText(/loading character details/iu)).toBeInTheDocument();
    const signal = request.mock.calls[1]?.[1]?.signal;
    await user.click(screen.getByRole('link', { name: 'Close details' }));
    expect(signal?.aborted).toBe(true);
    expect(screen.queryByText(/loading character details/iu)).toBeNull();
  });
});

describe('Character detail errors', () => {
  it('rejects invalid IDs without requesting a profile', async () => {
    renderApp('/details/xyz?page=1');
    await screen.findByText('Rick Sanchez');
    expect(screen.getByRole('alert')).toHaveTextContent('Invalid character ID.');
    expect(request).toHaveBeenCalledTimes(1);
  });

  it('supports retry and distinguishes a missing character from a server error', async () => {
    const user = userEvent.setup();
    renderApp('/?page=1');
    const card = await screen.findByRole('link', { name: 'Rick Sanchez' });
    request.mockResolvedValueOnce(new Response(null, { status: 503 }));
    await user.click(card);
    expect(await screen.findByRole('alert')).toHaveTextContent('Could not load this character.');
    request.mockResolvedValueOnce(new Response(null, { status: 404 }));
    await user.click(screen.getByRole('button', { name: 'Try again' }));
    expect(await screen.findByText('Character not found.')).toBeInTheDocument();
    expect(card).toBeInTheDocument();
  });
});
