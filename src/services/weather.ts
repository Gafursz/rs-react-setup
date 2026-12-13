import type { SavedLocation, Search } from '../types';

async function get<T>(url: string, signal: AbortSignal): Promise<T> {
  const response = await fetch(url, { signal });

  if (!response.ok) throw new Error('Weather service unavailable. Please try again.');

  return response.json();
}

export async function forecast(place: SavedLocation, signal: AbortSignal): Promise<SavedLocation> {
  const { latitude, longitude, units } = place;
  const unit = units === 'metric' ? 'celsius' : 'fahrenheit';

  const { current } = await get<{
    current?: {
      temperature_2m: number;
      weather_code: number;
    };
  }>(
    'https://api.open-meteo.com/v1/forecast?latitude=' +
      latitude +
      '&longitude=' +
      longitude +
      '&current=temperature_2m,weather_code&temperature_unit=' +
      unit,
    signal,
  );

  if (
    !current ||
    !Number.isFinite(current.temperature_2m) ||
    !Number.isInteger(current.weather_code)
  ) {
    throw new Error('Incomplete weather data. Please try again.');
  }

  const value = current.temperature_2m;
  const tempC = units === 'metric' ? value : (value - 32) / 1.8;

  return {
    ...place,
    status: 'success',
    error: undefined,
    weather: {
      tempC,
      code: current.weather_code,
      fetchedAt: Date.now(),
    },
  };
}

export async function search({ city, units }: Search, signal: AbortSignal) {
  type Match = {
    id: number;
    name: string;
    country?: string;
    latitude: number;
    longitude: number;
  };

  const data = await get<{ results?: Match[] }>(
    'https://geocoding-api.open-meteo.com/v1/search?name=' +
      encodeURIComponent(city) +
      '&count=1&language=en',
    signal,
  );

  const match = data.results?.[0];

  if (!match) throw new Error('City not found. Check the spelling and try again.');

  const { id, name, country, latitude, longitude } = match;

  signal.throwIfAborted();

  return forecast(
    {
      id: id + '-' + units,
      name: [name, country].filter(Boolean).join(', '),
      latitude,
      longitude,
      units,
      status: 'idle',
    },
    signal,
  );
}

export function request(
  load: (signal: AbortSignal) => Promise<SavedLocation>,
  done: (item: SavedLocation) => void,
  fail: (message: string) => void,
) {
  const controller = new AbortController();
  const { signal } = controller;

  const timer = setTimeout(async () => {
    try {
      const item = await load(signal);

      if (!signal.aborted) done(item);
    } catch (error) {
      if (!signal.aborted)
        fail(
          error instanceof Error && error.constructor === Error
            ? error.message
            : 'Could not load weather. Check your connection and try again.',
        );
    }
  }, 0);

  return () => {
    clearTimeout(timer);
    controller.abort();
  };
}
