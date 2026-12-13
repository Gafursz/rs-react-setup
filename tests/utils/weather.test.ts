import { condition } from '../../src/utils/weather';

it.each([
  [0, 'Clear sky'],
  [48, 'Fog'],
  [55, 'Drizzle'],
  [63, 'Rain'],
  [75, 'Snow'],
  [81, 'Rain showers'],
  [86, 'Snow'],
  [95, 'Thunderstorms'],
  [10, 'Unknown conditions'],
] as const)('describes code %i', (code, label) => {
  expect(condition(code)).toBe(label);
});
