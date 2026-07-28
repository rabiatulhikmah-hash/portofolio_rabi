import { useEffect, useState } from 'react';

/**
 * Tracks which item (by index) in a list of ref-tracked elements is
 * currently nearest the vertical center of the viewport. Used to drive
 * "active" states — e.g. a timeline's progress line and its index/rail —
 * as the user scrolls past each entry. Mirrors useActiveSection's
 * scroll-listener approach but works off arbitrary element refs instead
 * of section ids.
 */
export function useActiveIndex(itemRefs, count) {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const computeActive = () => {
      const viewportAnchor = window.innerHeight * 0.45;
      let closestIndex = 0;
      let closestDistance = Infinity;

      for (let i = 0; i < count; i += 1) {
        const el = itemRefs.current[i];
        if (!el) continue;
        const distance = Math.abs(el.getBoundingClientRect().top - viewportAnchor);
        if (distance < closestDistance) {
          closestDistance = distance;
          closestIndex = i;
        }
      }
      setActiveIndex(closestIndex);
    };

    computeActive();
    window.addEventListener('scroll', computeActive, { passive: true });
    window.addEventListener('resize', computeActive);
    return () => {
      window.removeEventListener('scroll', computeActive);
      window.removeEventListener('resize', computeActive);
    };
  }, [itemRefs, count]);

  return activeIndex;
}
