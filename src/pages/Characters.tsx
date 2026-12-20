import { useState } from 'react';
import { Navigate, NavLink, Outlet, useLocation, useNavigate, useSearchParams } from 'react-router';
import { Pagination } from '../components/Pagination';
import { useCharacters } from '../hooks/useCharacters';
import type { Character } from '../services/characters';
import './Characters.css';

function SearchBar({ search }: { search: string }) {
  const [params] = useSearchParams();
  const navigate = useNavigate();
  function changeSearch(value: string) {
    const next = new URLSearchParams(params);
    next.set('page', '1');
    if (value) next.set('search', value);
    else next.delete('search');
    navigate({ pathname: '/', search: next.toString() });
  }

  return (
    <section aria-label="Character search">
      <form
        onSubmit={(event) => {
          event.preventDefault();
          const data = new FormData(event.currentTarget);
          changeSearch(String(data.get('search') ?? '').trim());
        }}
      >
        <input
          name="search"
          type="search"
          aria-label="Search characters"
          placeholder="Search characters…"
          defaultValue={search}
        />
        <button type="submit">Search</button>
      </form>
      {search && (
        <button className="clear" type="button" onClick={() => changeSearch('')}>
          Clear search
        </button>
      )}
    </section>
  );
}

function FirstPage() {
  const [params] = useSearchParams();
  const next = new URLSearchParams(params);
  next.set('page', '1');
  return <Navigate to={{ search: next.toString() }} replace />;
}

export function Characters() {
  const [params] = useSearchParams();
  const [attempt, setAttempt] = useState(0);
  const page = Number(params.get('page'));
  const search = params.get('search') ?? '';
  const validPage =
    Number.isSafeInteger(page) &&
    page > 0 &&
    params.get('page') === String(page) &&
    params.getAll('page').length === 1;

  return (
    <>
      <div className="catalog-header">
        <h2>Characters</h2>
        <SearchBar key={params.toString()} search={search} />
      </div>
      {validPage ? (
        <div className="catalog-body">
          <div className="catalog-results">
            <Results
              key={`${page}:${attempt}:${search}`}
              page={page}
              search={search}
              retry={() => setAttempt(attempt + 1)}
            />
          </div>
          <Outlet />
        </div>
      ) : (
        <FirstPage />
      )}
    </>
  );
}

type ResultsProps = { page: number; search: string; retry: () => void };

function Results({ page, search, retry }: ResultsProps) {
  const { data, failed } = useCharacters(page, search);

  if (failed) {
    return (
      <div role="alert">
        <p>Could not load characters. Check your connection and try again.</p>
        <button type="button" onClick={retry}>
          Try again
        </button>
      </div>
    );
  }
  if (!data) return <output>Loading characters…</output>;
  if (data.results.length === 0) {
    if (page > 1) return <FirstPage />;
    return <output>No characters found. Try another name.</output>;
  }

  return (
    <>
      <output className="catalog-count">
        Page {page} of {data.info.pages} · {data.info.count} results
      </output>
      <CharacterGrid characters={data.results} />
      <Pagination page={page} total={data.info.pages} />
    </>
  );
}

function CharacterGrid({ characters }: { characters: Character[] }) {
  const { search } = useLocation();
  return (
    <ul className="character-grid">
      {characters.map((character) => (
        <li key={character.id}>
          <NavLink
            className="character-card"
            to={{ pathname: `/details/${character.id}`, search }}
            aria-label={character.name}
          >
            <img src={character.image} loading="lazy" alt="" width="150" height="150" />
            <h3>{character.name}</h3>
            <span data-status={character.status}>
              {character.status} · {character.species}
            </span>
          </NavLink>
        </li>
      ))}
    </ul>
  );
}
