import { useState } from 'react';
import { techCategories, techStack } from '../../data/techStack';
import TechTile from './TechTile';
import styles from './Skills.module.css';

// Matches the All Toolkit baseline (19 items per half-track in 44s -> constant px/s across all filters)
const MIN_HALF_ITEMS = 20;
const SECONDS_PER_ITEM = 44 / 19;

const buildLoopTrack = (items) => {
  if (items.length === 0) return { items: [], duration: '44s' };
  const repeatCount = Math.max(1, Math.ceil(MIN_HALF_ITEMS / items.length));
  const half = [];
  for (let r = 0; r < repeatCount; r += 1) {
    half.push(...items);
  }
  const duration = `${(half.length * SECONDS_PER_ITEM).toFixed(2)}s`;
  return {
    items: [...half, ...half],
    duration,
  };
};

export default function Skills() {
  const [activeCategory, setActiveCategory] = useState('all');
  const [paused, setPaused] = useState(false);

  const filteredStack =
    activeCategory === 'all'
      ? techStack
      : techStack.filter((item) => item.category === activeCategory);

  const half = Math.ceil(filteredStack.length / 2);
  const topRow = filteredStack.slice(0, half);
  const bottomRow = filteredStack.slice(half);

  const topTrack = buildLoopTrack(topRow);
  const bottomTrack = buildLoopTrack(bottomRow.length > 0 ? bottomRow : topRow);

  return (
    <section id="skills" className={styles.skills}>
      <div className={styles.container}>
        <div className={styles.sectionBar}>
          <span className={styles.figCaption}>FIG. 06 — TOOLKIT &amp; TECH STACK</span>
          <span className={styles.figCaption}>FULL-STACK · AI · CLOUD · MOBILE</span>
        </div>

        <div className={styles.karolTitleStage}>
          <h2 className={styles.karolPrimaryHeading}>toolkit &amp; technologies dump</h2>
          <span className={styles.karolGhostHeading} aria-hidden="true">
            tech stack &amp; ecosystem
          </span>

          <div className={styles.karolPillsRow}>
            <div
              className={styles.filterPills}
              role="tablist"
              aria-label="Filter tools by category"
            >
              {techCategories.map((cat) => {
                const isActive = activeCategory === cat.id;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    className={`${styles.karolPillBtn} ${
                      isActive ? styles.karolPillBtnActive : ''
                    }`}
                    onClick={() => setActiveCategory(cat.id)}
                  >
                    <span>{cat.label}</span>
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              className={styles.pausePillBtn}
              onClick={() => setPaused((p) => !p)}
              aria-pressed={paused}
            >
              <span>{paused ? 'RESUME REEL' : 'PAUSE REEL'}</span>
            </button>
          </div>
        </div>
      </div>

      <div className={`${styles.marqueeContainer} ${paused ? styles.marqueePaused : ''}`}>
        <div className={styles.marqueeRow}>
          <div
            key={`top-track-${activeCategory}`}
            className={`${styles.marqueeTrack} ${styles.moveLeft}`}
            style={{ animationDuration: topTrack.duration }}
          >
            {topTrack.items.map((tech, i) => (
              <TechTile key={`top-${activeCategory}-${tech.name}-${i}`} {...tech} />
            ))}
          </div>
        </div>

        <div className={styles.marqueeRow}>
          <div
            key={`bottom-track-${activeCategory}`}
            className={`${styles.marqueeTrack} ${styles.moveRight}`}
            style={{ animationDuration: bottomTrack.duration }}
          >
            {bottomTrack.items.map((tech, i) => (
              <TechTile key={`bottom-${activeCategory}-${tech.name}-${i}`} {...tech} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
