import { useEffect, useRef, useState } from 'react';
import { Link, useLocation, useParams } from 'react-router';
import { getCharacter, type CharacterDetails } from '../services/characters';
import './CharacterPanel.css';

export function CharacterPanel() {
  const { id = '' } = useParams();
  const { search } = useLocation();
  const closeLink = useRef<HTMLAnchorElement>(null);
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    if (id) closeLink.current?.focus();
  }, [id]);

  return (
    <aside className="character-panel" aria-label="Character details">
      <Link
        ref={closeLink}
        className="close-details"
        aria-label="Close details"
        to={{ pathname: '/', search }}
      >
        ×
      </Link>
      {/^[1-9]\d*$/u.test(id) && Number.isSafeInteger(Number(id)) ? (
        <Profile key={`${id}:${attempt}`} id={id} retry={() => setAttempt(attempt + 1)} />
      ) : (
        <p role="alert">Invalid character ID.</p>
      )}
    </aside>
  );
}

function Profile({ id, retry }: { id: string; retry: () => void }) {
  const [character, setCharacter] = useState<CharacterDetails | null>(null);
  const [status, setStatus] = useState<'loading' | 'ready' | 'error'>('loading');

  useEffect(() => {
    const controller = new AbortController();
    getCharacter(id, controller.signal)
      .then((data) => {
        if (!controller.signal.aborted) {
          setCharacter(data);
          setStatus('ready');
        }
      })
      .catch(() => {
        if (!controller.signal.aborted) setStatus('error');
      });
    return () => controller.abort();
  }, [id]);

  if (status === 'loading') return <output>Loading character details…</output>;
  if (status === 'error') {
    return (
      <div role="alert">
        <p>Could not load this character.</p>
        <button type="button" onClick={retry}>
          Try again
        </button>
      </div>
    );
  }
  if (!character) return <p role="alert">Character not found.</p>;

  return <Biography character={character} />;
}

function Biography({ character }: { character: CharacterDetails }) {
  const facts = [
    ['Character ID', `#${String(character.id).padStart(3, '0')}`],
    ['Gender', character.gender],
    ['Origin', character.origin.name],
    ['Last location', character.location.name],
    ['Episodes', character.episode.length],
  ] as const;

  return (
    <>
      <div className="portrait">
        <img src={character.image} alt="" width="164" height="164" />
      </div>
      <h3>{character.name}</h3>
      <span data-status={character.status}>
        {character.status} · {character.species}
      </span>
      <dl>
        {facts.map(([label, value]) => (
          <div key={label}>
            <dt>{label}</dt>
            <dd>{value}</dd>
          </div>
        ))}
      </dl>
    </>
  );
}
