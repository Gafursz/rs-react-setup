import { render } from '@testing-library/react';
import { MemoryRouter, useLocation } from 'react-router';
import { App } from '../src/App';

function CurrentURL() {
  const { search } = useLocation();
  return <span>{search}</span>;
}

export function characterResponse(name: string) {
  return Response.json({
    info: { count: 22, pages: 2 },
    results: [{ id: 1, name, status: 'Alive', species: 'Human', image: '/rick.jpeg' }],
  });
}

export const request = vi.fn<typeof fetch>();

export function setupTests() {
  beforeEach(() => {
    request
      .mockReset()
      .mockImplementation(() => Promise.resolve(characterResponse('Rick Sanchez')));
    vi.stubGlobal('fetch', request);
  });

  afterEach(() => {
    vi.unstubAllGlobals();
  });
}

export function renderApp(path = '/') {
  render(
    <MemoryRouter initialEntries={[path]}>
      <App />
      <CurrentURL />
    </MemoryRouter>,
  );
}
