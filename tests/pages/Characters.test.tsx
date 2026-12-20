import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { renderApp, request, setupTests } from '../test-utils';

setupTests();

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
