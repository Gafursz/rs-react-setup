import { useEffect, useState } from 'react';

export function useLocalStorage<T>(key: string, initial: T, restore: (raw: unknown) => T) {
  const [value, setValue] = useState(() => {
    try {
      const raw = localStorage.getItem(key);
      return raw === null ? initial : restore(JSON.parse(raw));
    } catch {
      return initial;
    }
  });

  const [failed, setFailed] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
      const warning = setTimeout(() => setFailed(true), 0);
      return () => clearTimeout(warning);
    }
  }, [key, value]);

  return [value, setValue, failed] as const;
}
