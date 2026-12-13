import type { Units } from '../types';

export function temperature(tempC: number, units: Units) {
  const metric = units === 'metric';

  return Math.round(metric ? tempC : tempC * 1.8 + 32) + (metric ? '°C' : '°F');
}

export function condition(code: number) {
  if (code < 4) return ['Clear sky', 'Mainly clear', 'Partly cloudy', 'Overcast'][code];
  if (code === 45 || code === 48) return 'Fog';
  if (code >= 95) return 'Thunderstorms';
  if ((code >= 71 && code <= 77) || code === 85 || code === 86) return 'Snow';
  if (code >= 80) return 'Rain showers';
  if (code >= 61) return 'Rain';
  if (code >= 51) return 'Drizzle';

  return 'Unknown conditions';
}
