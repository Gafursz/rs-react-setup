import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { renderApp, setupTests } from '../test-utils';

setupTests();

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
