import type { SavedLocation } from '../types';

export function restoreCities(raw: unknown): SavedLocation[] {
  if (!Array.isArray(raw)) return [];

  return raw
    .filter(
      (item: SavedLocation) =>
        typeof item?.id === 'string' &&
        typeof item.name === 'string' &&
        Number.isFinite(item.latitude) &&
        Number.isFinite(item.longitude) &&
        (item.units === 'metric' || item.units === 'imperial') &&
        (!item.weather ||
          (Number.isFinite(item.weather.tempC) &&
            Number.isInteger(item.weather.code) &&
            Number.isFinite(item.weather.fetchedAt))),
    )
    .map((item: SavedLocation) => ({
      ...item,
      status: item.weather ? 'success' : 'idle',
      error: undefined,
    }));
}

export function updateCity(list: SavedLocation[], next: SavedLocation) {
  return list.map((item) => (item.id === next.id ? next : item));
}
