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

  // The API uses 404 for both empty searches and pages past the last result.
  if (response.status === 404) {
    return { info: { count: 0, pages: 0 }, results: [] };
  }
  if (!response.ok) throw new Error(`Character request failed (${response.status})`);

  return response.json();
}
