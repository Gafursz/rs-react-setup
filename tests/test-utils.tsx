import { StrictMode } from 'react';
import { render, screen } from '@testing-library/react';
import { vi } from 'vitest';
import { App } from '../src/App';
import { ErrorBoundary } from '../src/components/ErrorBoundary';

export function deferred<T>() {
  let resolve!: (value: T | PromiseLike<T>) => void;

  const promise = new Promise<T>((done) => {
    resolve = done;
  });

  return { promise, resolve };
}

export const network = vi.fn<typeof fetch>();

export const city = (name = 'Urgench', id = 1) =>
  Response.json({
    results: [
      {
        id,
        name,
        country: 'Uzbekistan',
        latitude: 41,
        longitude: 60,
      },
    ],
  });

export const reading = (temp = 20) =>
  Response.json({
    current: {
      temperature_2m: temp,
      weather_code: 2,
    },
  });

export const button = (name: RegExp) => screen.getByRole('button', { name });

export const mount = () =>
  render(
    <StrictMode>
      <ErrorBoundary>
        <App />
      </ErrorBoundary>
    </StrictMode>,
  );

export function ready() {
  network.mockResolvedValueOnce(city()).mockResolvedValueOnce(reading());
}

export function setupTests() {
  beforeEach(() => {
    localStorage.clear();
    vi.stubGlobal('fetch', network);
  });

  afterEach(() => {
    network.mockReset();
    vi.unstubAllGlobals();
    vi.restoreAllMocks();
  });
}
