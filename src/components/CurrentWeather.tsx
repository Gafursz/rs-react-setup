import { useEffect, useState } from 'react';
import { request, search } from '../services/weather';
import type { SavedLocation, Search, SetCities } from '../types';
import { SearchBar } from './SearchBar';
import { Reading } from './Reading';
import { Icon } from './Icon';

type CurrentWeatherProps = {
  saved: SavedLocation[];
  setSaved: SetCities;
};

export function CurrentWeather({ saved, setSaved }: CurrentWeatherProps) {
  const [query, setQuery] = useState<Search | null>(null);
  const [result, setResult] = useState<SavedLocation | string>();

  function handleSearch(next: Search) {
    setResult(undefined);
    setQuery(next);
  }

  useEffect(() => {
    if (!query) return;
    return request((signal) => search(query, signal), setResult, setResult);
  }, [query]);

  const added = typeof result === 'object' && saved.some((item) => item.id === result.id);

  return (
    <>
      <SearchBar onSearch={handleSearch} />

      <section className="hero" aria-label="Current weather" aria-live="polite">
        {query === null ? (
          <p>Search for a city to see its weather.</p>
        ) : result === undefined ? (
          <output>Loading weather for {query.city}…</output>
        ) : typeof result === 'string' ? (
          <div>
            <p role="alert">{result}</p>
            <button onClick={() => handleSearch({ ...query })}>Retry</button>
          </div>
        ) : (
          <>
            <Reading place={result} />
            <button disabled={added} onClick={() => setSaved((list) => [result, ...list])}>
              <Icon name="save" />
              {added ? 'Saved' : 'Save city'}
            </button>
          </>
        )}
      </section>
    </>
  );
}
