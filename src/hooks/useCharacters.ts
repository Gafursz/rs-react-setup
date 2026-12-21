import { useEffect, useState } from 'react';
import { getCharacters, type CharacterPage } from '../services/characters';

export function useCharacters(page: number, search: string) {
  const [data, setData] = useState<CharacterPage | null>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const controller = new AbortController();
    getCharacters(page, search, controller.signal)
      .then((result) => {
        if (!controller.signal.aborted) setData(result);
      })
      .catch(() => {
        if (!controller.signal.aborted) setFailed(true);
      });
    return () => controller.abort();
  }, [page, search]);

  return { data, failed };
}
