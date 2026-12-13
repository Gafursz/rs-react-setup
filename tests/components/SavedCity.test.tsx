import { act, screen, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { button, deferred, mount, network, reading, ready, setupTests } from '../test-utils';

setupTests();

it('restores the last reading, handles failed refresh and removes the item', async () => {
  const user = userEvent.setup();

  ready();

  const first = mount();

  await user.type(screen.getByRole('searchbox'), 'Urgench{Enter}');
  await user.click(await screen.findByText('Save city'));

  first.unmount();
  mount();

  expect(within(screen.getByRole('listitem')).getByText('20°C')).toBeVisible();
  expect(screen.getByText('Search for a city to see its weather.')).toBeVisible();
  expect(network).toHaveBeenCalledTimes(2);

  network.mockRejectedValueOnce(new TypeError('offline'));

  await user.click(button(/Refresh Urgench/u));

  expect(await screen.findByRole('alert')).toHaveTextContent(/connection/u);
  expect(screen.getByText('20°C')).toBeVisible();

  await user.click(button(/Remove Urgench/u));

  expect(screen.queryByRole('list')).toBeNull();
  expect(localStorage.getItem('weather-app.cities')).toBe('[]');
});

it('does not restore a removed city when its refresh finishes', async () => {
  const user = userEvent.setup();

  ready();
  mount();

  await user.type(screen.getByRole('searchbox'), 'Urgench{Enter}');
  await user.click(await screen.findByText('Save city'));

  const late = deferred<Response>();

  network.mockReturnValueOnce(late.promise);

  await user.click(button(/Refresh Urgench/u));

  expect(screen.getByRole('status')).toHaveTextContent('Refreshing');
  await waitFor(() => expect(network).toHaveBeenCalledTimes(3));

  await user.click(button(/Remove Urgench/u));

  expect(network.mock.calls[2][1]?.signal?.aborted).toBe(true);

  await act(async () => {
    late.resolve(reading());
    await late.promise;
  });

  expect(screen.queryByRole('list')).toBeNull();
});
