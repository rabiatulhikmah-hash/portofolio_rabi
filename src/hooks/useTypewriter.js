import { useEffect, useState } from 'react';

/**
 * Types out `fullText` one character at a time, `speedMs` apart.
 * Returns the substring typed so far.
 */
export function useTypewriter(fullText, speedMs) {
  const [typed, setTyped] = useState('');

  useEffect(() => {
    setTyped('');
    let i = 0;

    const interval = setInterval(() => {
      i += 1;
      setTyped(fullText.slice(0, i));
      if (i >= fullText.length) {
        clearInterval(interval);
      }
    }, speedMs);

    return () => clearInterval(interval);
  }, [fullText, speedMs]);

  return typed;
}
