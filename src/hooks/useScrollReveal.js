import { useEffect, useRef, useState } from 'react';

/**
 * Reveals an element once it scrolls into view: returns a ref to attach
 * to the element and a boolean that flips to true — and stays true — the
 * first time the element crosses the given viewport threshold. Used to
 * drive fade/slide-in entrance animations without re-triggering on scroll
 * back up.
 */
export function useScrollReveal({ threshold = 0.15, rootMargin = '0px 0px -80px 0px' } = {}) {
  const ref = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (typeof IntersectionObserver === 'undefined') {
      setIsVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold, rootMargin }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [threshold, rootMargin]);

  return [ref, isVisible];
}
