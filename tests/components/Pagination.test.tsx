import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { characterResponse, renderApp, request, setupTests } from '../test-utils';

setupTests();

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
