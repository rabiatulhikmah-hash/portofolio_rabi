import { techStack } from '../../data/techStack';
import TechTile from './TechTile';
import styles from './Skills.module.css';

export default function Skills() {
  const half = Math.ceil(techStack.length / 2);
  const topRow = techStack.slice(0, half);
  const bottomRow = techStack.slice(half);

  return (
    <section id="skills" className={styles.skills}>
      <div className={styles.glow} aria-hidden="true" />

      <div className={styles.container}>
        <p className={styles.eyebrow}>Skills</p>
        <h2 className={styles.heading}>Tools &amp; languages I reach for</h2>
        <p className={styles.subheading}>
          Built up across two solo Laravel projects and a live team build —
          this is the stack I actually ship with, not a wishlist.
        </p>
      </div>

      <div className={styles.marqueeContainer}>
        {/* Top Row - Moves Left */}
        <div className={styles.marqueeRow}>
          <div className={`${styles.marqueeTrack} ${styles.moveLeft}`}>
            {[...topRow, ...topRow].map((tech, i) => (
              <TechTile
                key={`top-${tech.name}-${i}`}
                {...tech}
                settled={true}
                delay={0}
              />
            ))}
          </div>
        </div>

        {/* Bottom Row - Moves Right */}
        <div className={styles.marqueeRow}>
          <div className={`${styles.marqueeTrack} ${styles.moveRight}`}>
            {[...bottomRow, ...bottomRow].map((tech, i) => (
              <TechTile
                key={`bottom-${tech.name}-${i}`}
                {...tech}
                settled={true}
                delay={0}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
