import { useEffect } from 'react';
import { forecast, request } from '../services/weather';
import { updateCity } from '../utils/storage';
import type { SavedLocation, SetCities } from '../types';
import { Reading } from './Reading';
import { Icon } from './Icon';

export function SavedCity({ place, setList }: { place: SavedLocation; setList: SetCities }) {
  useEffect(() => {
    if (place.status !== 'loading') return;

    function finish(next: SavedLocation) {
      setList((list) => updateCity(list, next));
    }

    return request(
      (signal) => forecast(place, signal),
      finish,
      (error) => finish({ ...place, status: 'error', error }),
    );
  }, [place, setList]);

  const label = place.name + ' (' + place.units + ')';

  return (
    <li>
      <Reading place={place} />

      <div className="actions">
        <button
          disabled={place.status === 'loading'}
          aria-label={'Refresh ' + label}
          onClick={() =>
            setList((list) =>
              updateCity(list, {
                ...place,
                status: 'loading',
                error: undefined,
              }),
            )
          }
        >
          <Icon name="refresh" />
        </button>

        <button
          aria-label={'Remove ' + label}
          onClick={() => setList((list) => list.filter((item) => item.id !== place.id))}
        >
          <Icon name="remove" />
        </button>
      </div>
    </li>
  );
}
