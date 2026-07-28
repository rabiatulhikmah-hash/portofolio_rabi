import { useEffect, useRef, useState } from 'react';
import { useTypewriter } from '../../hooks/useTypewriter';
import styles from './LoadingScreen.module.css';

const FULL_TEXT = 'RABIATUL HIKMAH';
const TYPE_SPEED_MS = 90;
const FADE_AT_MS = 2100;
const DONE_AT_MS = 2500;

export default function LoadingScreen({ onDone }) {
  const typed = useTypewriter(FULL_TEXT, TYPE_SPEED_MS);
  const [fadingOut, setFadingOut] = useState(false);

  // Keep the latest onDone in a ref so the timer effect below can stay
  // effectively "run once" without re-triggering (and resetting the
  // timers) if the parent re-renders and passes a new function identity.
  const onDoneRef = useRef(onDone);
  useEffect(() => {
    onDoneRef.current = onDone;
  }, [onDone]);

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const fadeTimer = setTimeout(() => setFadingOut(true), FADE_AT_MS);
    const doneTimer = setTimeout(() => onDoneRef.current?.(), DONE_AT_MS);

    return () => {
      document.body.style.overflow = previousOverflow;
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
        <p className={styles.typed}>
          {typed}
          <span className={styles.cursor} aria-hidden="true" />
        </p>
        <div className={styles.progressTrack} aria-hidden="true">
          <div className={styles.progressBar} />
        </div>
      </div>
    </div>
  );
}
