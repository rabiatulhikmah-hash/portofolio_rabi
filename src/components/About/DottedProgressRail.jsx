import { motion, useTransform } from 'framer-motion';
import styles from './About.module.css';

const DOTTED_RAIL_COUNT = 36;
const DOTTED_RAIL_INDEXES = Array.from({ length: DOTTED_RAIL_COUNT }, (_, i) => i);

export default function DottedProgressRail({ progress, shouldReduceMotion, sticky }) {
  const clipPath = useTransform(progress, (v) => {
    const pct = Math.max(0, Math.min(1, v));
    return `inset(0 ${(1 - pct) * 100}% 0 0)`;
  });

  return (
    <div
      className={`${styles.dottedRail} ${sticky ? styles.dottedRailSticky : ''}`}
      aria-hidden="true"
    >
      <div className={styles.dottedTrackMuted}>
        {DOTTED_RAIL_INDEXES.map((i) => (
          <span key={i} className={styles.railDotMuted} />
        ))}
      </div>

      <motion.div
        className={styles.dottedTrackFill}
        style={{
          clipPath: shouldReduceMotion ? 'inset(0 0% 0 0)' : clipPath,
        }}
      >
        <div className={styles.dottedTrackLitInner}>
          {DOTTED_RAIL_INDEXES.map((i) => (
            <span key={i} className={styles.railDotLit} />
          ))}
        </div>
      </motion.div>
    </div>
  );
}
