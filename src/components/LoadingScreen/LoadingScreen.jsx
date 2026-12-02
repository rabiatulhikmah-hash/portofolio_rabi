import { useEffect, useRef, useState } from 'react';
import styles from './LoadingScreen.module.css';

const FADE_AT_MS = 1200;
const DONE_AT_MS = 1600;

export default function LoadingScreen({ onDone }) {
  const [fadingOut, setFadingOut] = useState(false);
  const [count, setCount] = useState(0);

  const onDoneRef = useRef(onDone);
  useEffect(() => {
    onDoneRef.current = onDone;
  }, [onDone]);

  useEffect(() => {
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches) {
      onDoneRef.current?.();
      return undefined;
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const start = performance.now();
    let rafId;
    const tick = (now) => {
      const elapsed = now - start;
      const pct = Math.min(100, Math.round((elapsed / FADE_AT_MS) * 100));
      setCount(pct);
      if (pct < 100) {
        rafId = requestAnimationFrame(tick);
      }
    };
    rafId = requestAnimationFrame(tick);

    const fadeTimer = setTimeout(() => setFadingOut(true), FADE_AT_MS);
    const doneTimer = setTimeout(() => onDoneRef.current?.(), DONE_AT_MS);

    return () => {
      document.body.style.overflow = previousOverflow;
      cancelAnimationFrame(rafId);
      clearTimeout(fadeTimer);
      clearTimeout(doneTimer);
    };
  }, []);

  return (
    <div
      className={`${styles.screen} ${fadingOut ? styles.fadeOut : ''}`}
      role="status"
      aria-live="polite"
      aria-label="Loading portfolio"
    >
      <div className={styles.content}>
        <span className={styles.eyebrow}>PORTFOLIO</span>
        <div className={styles.nameWrap}>
          <span className={styles.firstName}>Rabiatul</span>{' '}
          <em className={styles.lastName}>Hikmah</em>
        </div>
        <div className={styles.progressTrack} aria-hidden="true">
          <div className={styles.progressBar} style={{ transform: `scaleX(${count / 100})` }} />
        </div>
      </div>
    </div>
  );
}
