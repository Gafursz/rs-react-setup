import { useState } from 'react';
import { useLocalStorage } from './hooks/useLocalStorage';
import { restoreCities } from './utils/storage';
import { Header } from './components/Header';
import { CurrentWeather } from './components/CurrentWeather';
import { SavedCity } from './components/SavedCity';
import { Icon } from './components/Icon';

export function App() {
  const [saved, setSaved, failed] = useLocalStorage('weather-app.cities', [], restoreCities);

  const [crash, setCrash] = useState(false);

  if (crash) throw new Error('Intentional boundary test');

  return (
    <>
      <Header />

      <main>
        <h1>Weather dashboard</h1>

        <CurrentWeather saved={saved} setSaved={setSaved} />

        <h2>
          Saved cities <span>{saved.length}</span>
        </h2>

        {failed && <p role="alert">Storage unavailable. Changes may be lost on reload.</p>}

        {saved.length > 0 ? (
          <ul>
            {saved.map((place) => (
              <SavedCity key={place.id} place={place} setList={setSaved} />
            ))}
          </ul>
        ) : (
          <div className="empty">
            <Icon name="save" />

            <div>
              <b>No saved cities yet</b>
              <p>Select “Save city” to keep the weather here.</p>
            </div>
          </div>
        )}
      </main>

      <footer>
        <a href="https://open-meteo.com/">Data by Open-Meteo</a>

        <button onClick={() => setCrash(true)}>Test error boundary</button>
      </footer>
    </>
  );
}
