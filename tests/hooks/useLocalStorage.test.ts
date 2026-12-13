import { act, renderHook, waitFor } from '@testing-library/react';
import { useLocalStorage } from '../../src/hooks/useLocalStorage';

function useCount() {
  return useLocalStorage('count', 0, Number);
}

afterEach(() => {
  vi.restoreAllMocks();
  localStorage.clear();
});

it('uses a fallback on broken JSON and persists the next value', () => {
  localStorage.setItem('count', '{');

  const { result, unmount } = renderHook(useCount);

  expect(result.current[0]).toBe(0);

  act(() => result.current[1](5));

  unmount();

  expect(renderHook(useCount).result.current[0]).toBe(5);
});

it('reports blocked storage without losing in-memory changes', async () => {
  vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => {
    throw new Error('quota');
  });

  const { result } = renderHook(() => useLocalStorage('count', 0, Number));

  act(() => result.current[1](1));

  await waitFor(() => expect(result.current[2]).toBe(true));

  expect(result.current[0]).toBe(1);
});
