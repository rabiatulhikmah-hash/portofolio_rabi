import { useEffect, useState } from 'react';

/**
 * Tracks which section id is "active" (currently scrolled to) out of the
 * given list, based on which section's top has crossed 40% of the
 * viewport height.
 */
export function useActiveSection(ids) {
  const [activeId, setActiveId] = useState(ids[0]);

  useEffect(() => {
    const computeActive = () => {
      let current = ids[0];
      for (const id of ids) {
        const el = document.getElementById(id);
        if (!el) continue;
        if (el.getBoundingClientRect().top <= window.innerHeight * 0.4) {
          current = id;
        }
      }
      setActiveId(current);
    };

    computeActive();
    window.addEventListener('scroll', computeActive, { passive: true });
    return () => window.removeEventListener('scroll', computeActive);
  }, [ids]);

  return activeId;
}
