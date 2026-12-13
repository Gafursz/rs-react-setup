import { restoreCities, updateCity } from '../../src/utils/storage';
import type { SavedLocation } from '../../src/types';

const place: SavedLocation = {
  name: 'Urgench',
  id: '1',
  latitude: 41,
  longitude: 60,
  units: 'metric',
  status: 'idle',
};

it('updates only the matching city without mutating the original list', () => {
  const other = { ...place, id: '2' };
  const initial = [place, other];
  const next = updateCity(initial, { ...place, status: 'loading' });

  expect(initial[0].status).toBe('idle');
  expect(next[0].status).toBe('loading');
  expect(next[1]).toBe(other);
  expect(updateCity([], place)).toEqual([]);
});

it('discards invalid data and clears interrupted requests', () => {
  expect(restoreCities({})).toEqual([]);

  expect(restoreCities([null, {}, { ...place, status: 'loading' }])).toEqual([place]);
});
