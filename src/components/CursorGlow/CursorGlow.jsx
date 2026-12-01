import { useEffect, useRef, useState } from 'react';
import { motion, useMotionValue, useReducedMotion, useSpring } from 'framer-motion';
import styles from './CursorGlow.module.css';

// Karol Ortyl-inspired contextual pill cursor follower.
// Remains invisible during normal browsing (preserving the clean native cursor),
// and smoothly morphs into a floating action pill (e.g. "OPEN PROJECT +", "CERTIFICATES +")
// whenever the pointer is over an interactive exhibition stage marked with `data-cursor-pill`.
// Automatically updates during scroll, pointer moves, or page navigation without needing
// the user to physically jiggle or move their mouse.
export default function CursorGlow() {
  const shouldReduceMotion = useReducedMotion();
  const [pillLabel, setPillLabel] = useState('');
  const [pillVariant, setPillVariant] = useState('yellow');
  const [isPressed, setIsPressed] = useState(false);
  const [hasFinePointer, setHasFinePointer] = useState(() =>
    typeof window !== 'undefined'
      ? window.matchMedia('(pointer: fine)').matches
      : false,
  );

  const lastPointRef = useRef({ x: -1, y: -1 });

  const mouseX = useMotionValue(-200);
  const mouseY = useMotionValue(-200);

  const springX = useSpring(mouseX, { stiffness: 360, damping: 28, mass: 0.45 });
  const springY = useSpring(mouseY, { stiffness: 360, damping: 28, mass: 0.45 });

  useEffect(() => {
    const mq = window.matchMedia('(pointer: fine)');
    const onChange = (e) => setHasFinePointer(e.matches);
    mq.addEventListener?.('change', onChange);
    return () => mq.removeEventListener?.('change', onChange);
  }, []);

  useEffect(() => {
    if (!hasFinePointer) return undefined;

    const updatePillAt = (x, y) => {
      if (x < 0 || y < 0 || x > window.innerWidth || y > window.innerHeight) {
        setPillLabel('');
        return;
      }

      const raw = document.elementFromPoint(x, y);
      const target = raw instanceof Element ? raw.closest('[data-cursor-pill]') : null;

      if (target) {
        const label = target.getAttribute('data-cursor-pill') || '';
        const variant = target.getAttribute('data-cursor-variant') || 'yellow';
        setPillLabel(label);
        setPillVariant(variant);
      } else {
        setPillLabel('');
      }
    };

    const handlePointerMove = (e) => {
      lastPointRef.current = { x: e.clientX, y: e.clientY };
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      updatePillAt(e.clientX, e.clientY);
    };

    // Auto-update cursor badge when scrolling into or out of sections,
    // without requiring the user to physically move their mouse.
    let scrollRafId = null;
    const handleScroll = () => {
      if (scrollRafId) return;
      scrollRafId = requestAnimationFrame(() => {
        scrollRafId = null;
        const { x, y } = lastPointRef.current;
        if (x >= 0 && y >= 0) {
          updatePillAt(x, y);
        }
      });
    };

    const handlePointerDown = () => setIsPressed(true);
    const handlePointerUp = () => setIsPressed(false);
    const handleWindowBlur = () => {
      lastPointRef.current = { x: -1, y: -1 };
      setPillLabel('');
    };
    const handleMouseLeave = () => {
      lastPointRef.current = { x: -1, y: -1 };
      setPillLabel('');
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll, { passive: true });
    window.addEventListener('pointerdown', handlePointerDown, { passive: true });
    window.addEventListener('pointerup', handlePointerUp, { passive: true });
    window.addEventListener('blur', handleWindowBlur);
    document.addEventListener('mouseleave', handleMouseLeave);
    window.addEventListener('hashchange', handleWindowBlur);
    window.addEventListener('popstate', handleWindowBlur);

    return () => {
      if (scrollRafId) cancelAnimationFrame(scrollRafId);
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
      window.removeEventListener('pointerdown', handlePointerDown);
      window.removeEventListener('pointerup', handlePointerUp);
      window.removeEventListener('blur', handleWindowBlur);
      document.removeEventListener('mouseleave', handleMouseLeave);
      window.removeEventListener('hashchange', handleWindowBlur);
      window.removeEventListener('popstate', handleWindowBlur);
    };
  }, [hasFinePointer, mouseX, mouseY]);

  if (!hasFinePointer) return null;

  const isActive = Boolean(pillLabel);

  return (
    <motion.div
      className={`${styles.pillCursor} ${styles[pillVariant] || styles.yellow} ${isActive ? styles.pillActive : ''} ${isPressed ? styles.pillPressed : ''}`}
      style={{
        x: shouldReduceMotion ? mouseX : springX,
        y: shouldReduceMotion ? mouseY : springY,
      }}
      aria-hidden="true"
    >
      <span className={styles.pillText}>{pillLabel}</span>
      <span className={styles.pillPlus}>
        <svg width="15" height="15" viewBox="0 0 16 16" fill="none">
          <path
            d="M8 2.25V13.75M2.25 8H13.75"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="square"
          />
        </svg>
      </span>
    </motion.div>
  );
}
