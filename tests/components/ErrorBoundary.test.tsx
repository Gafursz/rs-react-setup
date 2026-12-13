import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { vi } from 'vitest';
import { button, mount, network, ready, setupTests } from '../test-utils';

setupTests();

it('logs a deliberate rendering failure and recovers', async () => {
  const user = userEvent.setup();
  const log = vi.spyOn(console, 'error').mockImplementation(() => {});

  ready();
  mount();

  await user.type(screen.getByRole('searchbox'), 'Urgench{Enter}');
  await screen.findByText('20°C');

  await user.click(button(/Test error boundary/u));

  expect(screen.getByRole('alert')).toHaveTextContent('Something went wrong');
  expect(log).toHaveBeenCalledWith('Dashboard render failed', expect.any(Error));

  await user.click(button(/Try again/u));

  expect(screen.getByText('Search for a city to see its weather.')).toBeVisible();
  expect(network).toHaveBeenCalledTimes(2);
});
