import { useState } from 'react';
import type { Search, Units } from '../types';
import { Icon } from './Icon';

export function SearchBar({ onSearch }: { onSearch: (query: Search) => void }) {
  const [city, setCity] = useState('');
  const [units, setUnits] = useState<Units>('metric');

  return (
    <form
      onSubmit={(event) => {
        event.preventDefault();
        if (city.trim()) onSearch({ city: city.trim(), units });
      }}
    >
      <label className="field">
        <Icon name="search" />
        <input
          type="search"
          aria-label="City"
          placeholder="Search for a city"
          value={city}
          onChange={(event) => setCity(event.target.value)}
          required
          pattern=".*\S.*"
        />
      </label>

      <fieldset className="units" aria-label="Temperature units">
        <button
          type="button"
          aria-label="Metric, Celsius"
          aria-pressed={units === 'metric'}
          onClick={() => setUnits('metric')}
        >
          °C
        </button>

        <button
          type="button"
          aria-label="Imperial, Fahrenheit"
          aria-pressed={units === 'imperial'}
          onClick={() => setUnits('imperial')}
        >
          °F
        </button>
      </fieldset>

      <button className="primary">Search</button>
    </form>
  );
}
