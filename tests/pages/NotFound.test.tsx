import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { renderApp, setupTests } from '../test-utils';

setupTests();

it('shows a 404 for an unknown path and links back to the first catalog page', async () => {
  const user = userEvent.setup();
  renderApp('/unknown/path?page=3');
  expect(screen.getByText(/404 — Page not found/iu)).toBeInTheDocument();
  const back = screen.getByRole('link', { name: 'Back to characters' });
  expect(back).toHaveAttribute('href', '/?page=1');
  await user.click(back);
  expect(await screen.findByText('Rick Sanchez')).toBeInTheDocument();
  expect(screen.getByText('?page=1')).toBeInTheDocument();
});
