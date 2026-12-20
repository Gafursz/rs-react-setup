import { screen } from '@testing-library/react';
import { renderApp, setupTests } from './test-utils';

setupTests();

it('shows the catalog and the Characters page by default', async () => {
  renderApp();
  expect(await screen.findByText('Rick Sanchez')).toBeInTheDocument();
  expect(screen.getByText('?page=1')).toBeInTheDocument();
  expect(screen.getByRole('heading', { name: 'Character Catalog', level: 1 })).toBeInTheDocument();
  expect(screen.getByRole('heading', { name: 'Characters' })).toBeInTheDocument();
});
