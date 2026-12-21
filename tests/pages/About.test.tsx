import { screen } from '@testing-library/react';
import { renderApp, setupTests } from '../test-utils';

setupTests();

it('opens About directly inside the shared layout', () => {
  renderApp('/about');
  expect(screen.getByRole('heading', { name: 'About' })).toBeInTheDocument();
  expect(screen.getByRole('link', { name: 'Characters' })).toHaveAttribute('href', '/?page=1');
  expect(screen.getByRole('link', { name: 'Gafursz' })).toHaveAttribute(
    'href',
    'https://github.com/Gafursz',
  );
  expect(screen.getByRole('link', { name: 'RS School React course' })).toHaveAttribute(
    'href',
    'https://rs.school/courses/reactjs',
  );
});
