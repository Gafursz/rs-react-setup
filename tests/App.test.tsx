import { screen } from '@testing-library/react';
import { mount, network, setupTests } from './test-utils';

setupTests();

it('starts with no selected city and does not request weather', () => {
  mount();
  expect(screen.getByRole('searchbox')).toHaveValue('');
  expect(screen.getByText('Search for a city to see its weather.')).toBeVisible();
  expect(network).not.toHaveBeenCalled();
});
