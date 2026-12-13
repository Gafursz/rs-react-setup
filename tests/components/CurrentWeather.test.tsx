import { act, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { button, city, deferred, mount, network, reading, ready, setupTests } from '../test-utils';

setupTests();

it('shows loading, makes one lookup and one forecast, then saves the submitted units', async () => {
  const user = userEvent.setup();
  const pending = deferred<Response>();

  network.mockResolvedValueOnce(city()).mockReturnValueOnce(pending.promise);

  mount();

  await user.type(screen.getByRole('searchbox'), 'Urgench{Enter}');
  expect(screen.getByRole('status')).toHaveTextContent('Urgench');

  pending.resolve(reading());

  expect(await screen.findByText('20°C')).toBeVisible();
  expect(network).toHaveBeenCalledTimes(2);
  expect(network.mock.calls[1][0]).toContain('temperature_unit=celsius');

  await user.click(button(/Save city/iu));
  expect(button(/^Saved$/u)).toBeDisabled();

  await user.clear(screen.getByRole('searchbox'));
  await user.type(screen.getByRole('searchbox'), ' Tashkent ');
  await user.click(button(/Fahrenheit/u));

  expect(network).toHaveBeenCalledTimes(2);

  network.mockResolvedValueOnce(city('Tashkent', 2)).mockResolvedValueOnce(reading(77));

  await user.click(button(/^Search$/u));

  expect(await screen.findByText('77°F')).toBeVisible();
  expect(network.mock.calls[2][0]).toContain('name=Tashkent&');
  expect(network.mock.calls[3][0]).toContain('temperature_unit=fahrenheit');

  await user.click(button(/Celsius/u));
  await user.click(button(/Save city/u));

  expect(screen.getAllByRole('listitem')).toHaveLength(2);

  network.mockResolvedValueOnce(reading(86));

  await user.click(button(/Refresh Tashkent/u));

  expect(await screen.findByText('86°F')).toBeVisible();
  expect(network.mock.calls[4][0]).toContain('temperature_unit=fahrenheit');
  expect(screen.getByText('20°C')).toBeVisible();
  expect(localStorage.getItem('weather-app.cities')).toContain('"tempC":30');
});

it('gives useful messages for unknown cities, HTTP failures and missing weather', async () => {
  const user = userEvent.setup();

  network
    .mockResolvedValueOnce(Response.json({}))
    .mockResolvedValueOnce(new Response(null, { status: 503 }))
    .mockResolvedValueOnce(city())
    .mockResolvedValueOnce(Response.json({}));

  ready();
  mount();

  await user.type(screen.getByRole('searchbox'), 'Unknown{Enter}');
  expect(await screen.findByRole('alert')).toHaveTextContent('City not found');

  await user.click(button(/Retry/u));
  expect(await screen.findByRole('alert')).toHaveTextContent('unavailable');

  await user.click(button(/Retry/u));
  expect(await screen.findByRole('alert')).toHaveTextContent('Incomplete');

  await user.click(button(/Retry/u));
  expect(await screen.findByText('20°C')).toBeVisible();
  expect(screen.queryByRole('alert')).toBeNull();
});

it('aborts superseded searches and ignores late results', async () => {
  const user = userEvent.setup();
  const late = deferred<Response>();

  network.mockResolvedValueOnce(city()).mockReturnValueOnce(late.promise);

  mount();

  await user.type(screen.getByRole('searchbox'), 'Urgench{Enter}');
  await waitFor(() => expect(network).toHaveBeenCalledTimes(2));

  network.mockResolvedValueOnce(city('Khiva', 3)).mockResolvedValueOnce(reading(12));

  await user.clear(screen.getByRole('searchbox'));
  await user.type(screen.getByRole('searchbox'), 'Khiva{Enter}');

  expect(await screen.findByText('12°C')).toBeVisible();
  expect(network.mock.calls[1][1]?.signal?.aborted).toBe(true);

  await act(async () => {
    late.resolve(reading(30));
    await late.promise;
  });

  expect(screen.queryByText('30°C')).toBeNull();
});
