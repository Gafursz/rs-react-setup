import type { Page } from '@playwright/test';
import type { CharacterDetails } from '../src/services/characters';

// Embedded initials keep test portraits independent of the live API.
function portrait(initial: string) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><text x="6" y="18">${initial}</text></svg>`;
  return `data:image/svg+xml,${encodeURIComponent(svg)}`;
}

const characters: CharacterDetails[] = [
  {
    id: 1,
    name: 'Rick Sanchez',
    image: portrait('R'),
    status: 'Alive',
    species: 'Human',
    gender: 'Male',
    origin: { name: 'Earth (C-137)' },
    location: { name: 'Citadel of Ricks' },
    episode: ['1', '2'],
  },
  {
    id: 2,
    name: 'Morty Smith',
    image: portrait('M'),
    status: 'Alive',
    species: 'Human',
    gender: 'Male',
    origin: { name: 'unknown' },
    location: { name: 'Citadel of Ricks' },
    episode: ['1'],
  },
];

export async function mockCharacterApi(page: Page) {
  await page.route('https://rickandmortyapi.com/api/character/**', (route) => {
    const url = new URL(route.request().url());
    const id = url.pathname.split('/').pop();
    const missing = { status: 404, json: { error: 'There is nothing here' } };

    if (id) {
      const profile = characters.find((item) => String(item.id) === id);
      return route.fulfill(profile ? { json: profile } : missing);
    }

    // The app sends the search term to the API as "name".
    const name = url.searchParams.get('name')?.toLowerCase() ?? '';
    const matches = characters.filter((item) => item.name.toLowerCase().includes(name));
    // One character per page makes pagination visible with just two records.
    const number = Number(url.searchParams.get('page') ?? '1');
    const character = matches[number - 1];
    if (!character) return route.fulfill(missing);

    return route.fulfill({
      json: { info: { count: matches.length, pages: matches.length }, results: [character] },
    });
  });
}
