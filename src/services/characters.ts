export interface Character {
  id: number;
  name: string;
  image: string;
  species: string;
  status: 'Alive' | 'Dead' | 'unknown';
}

export interface CharacterPage {
  info: { count: number; pages: number };
  results: Character[];
}

export async function getCharacters(
  page: number,
  search: string,
  signal?: AbortSignal,
): Promise<CharacterPage> {
  const url = new URL('https://rickandmortyapi.com/api/character/');
  url.searchParams.set('page', String(page));
  if (search) url.searchParams.set('name', search);

  const response = await fetch(url.href, { signal });

  if (response.status === 404) {
    return { info: { count: 0, pages: 0 }, results: [] };
  }
  if (!response.ok) throw new Error(`Character request failed (${response.status})`);

  return response.json();
}

export interface CharacterDetails extends Character {
  gender: string;
  origin: { name: string };
  location: { name: string };
  episode: string[];
}

export async function getCharacter(
  id: string,
  signal: AbortSignal,
): Promise<CharacterDetails | null> {
  const response = await fetch(`https://rickandmortyapi.com/api/character/${id}`, { signal });
  if (response.status === 404) return null;
  if (!response.ok) throw new Error(`Character request failed (${response.status})`);
  return response.json();
}
