import { useEffect, useRef, useState } from 'react';

/**
 * Types out a list of words one after another, left to right — the first
 * word finishes typing before the next one starts appearing, exactly like
 * a cascade of stamps/pills being typed into place one at a time.
 *
 * Returns:
 *  - typed:       array of strings, the typed-so-far substring for each word
 *  - activeIndex: index of the word currently being typed (-1 once all done)
 */
export function useSequentialTyping(words, { speedMs = 42, startDelay = 400, gapMs = 160 } = {}) {
  const [typed, setTyped] = useState(() => words.map(() => ''));
  const [activeIndex, setActiveIndex] = useState(-1);
  const wordsKey = words.join('|');

  useEffect(() => {
    let cancelled = false;
    const timers = [];

    const typeWord = (index, onDone) => {
      if (cancelled) return;
      setActiveIndex(index);
      const word = words[index];
      let i = 0;
      const interval = setInterval(() => {
        if (cancelled) {
          clearInterval(interval);
          return;
        }
        i += 1;
        setTyped((prev) => {
          const next = prev.slice();
          next[index] = word.slice(0, i);
          return next;
        });
        if (i >= word.length) {
          clearInterval(interval);
          timers.push(setTimeout(onDone, gapMs));
        }
      }, speedMs);
      timers.push(interval);
    };

    const runFrom = (index) => {
      if (index >= words.length) {
        if (!cancelled) setActiveIndex(-1);
        return;
      }
      typeWord(index, () => runFrom(index + 1));
    };

    setTyped(words.map(() => ''));
    setActiveIndex(-1);
    timers.push(setTimeout(() => runFrom(0), startDelay));

    return () => {
      cancelled = true;
      timers.forEach((t) => {
        clearTimeout(t);
        clearInterval(t);
      });
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [wordsKey, speedMs, startDelay, gapMs]);

  return { typed, activeIndex };
}
