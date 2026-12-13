import type { SavedLocation } from '../types';
import { condition, temperature } from '../utils/weather';
import { Icon } from './Icon';

export function Reading({ place }: { place: SavedLocation }) {
  const { name, weather, units, status, error } = place;

  return (
    <div className="reading">
      <h3>
        <Icon name="pin" />
        {name}
      </h3>

      {weather && (
        <>
          <strong>{temperature(weather.tempC, units)}</strong>
          <span>{condition(weather.code)}</span>
          <small>
            Updated{' '}
            {new Date(weather.fetchedAt).toLocaleString('en-GB', {
              day: 'numeric',
              month: 'short',
              hour: '2-digit',
              minute: '2-digit',
            })}
          </small>
        </>
      )}

      {status === 'loading' && <output>Refreshing…</output>}

      {error && <span role="alert">{error}</span>}
    </div>
  );
}
