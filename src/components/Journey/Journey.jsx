import { useState } from 'react';
import { experience } from '../../data/experience';
import TimelineItem from './TimelineItem';
import styles from './Journey.module.css';

export default function Journey() {
  const [activeId, setActiveId] = useState(experience[0]?.id || null);

  const handleToggleItem = (id) => {
    setActiveId((prev) => (prev === id ? null : id));
  };

  return (
    <section id="journey" className={styles.journey}>
      <div className={styles.container}>
        <div className={styles.sectionBar}>
          <span className={styles.figCaption}>FIG. 02 — EDUCATION &amp; EXPERIENCE</span>
          <span className={styles.figCaption}>ACADEMIC &amp; INDUSTRY TRACKS</span>
        </div>

        <div className={styles.titleStage}>
          <h2 className={styles.exhibitHeading}>Education &amp; Experience</h2>
          <p className={styles.exhibitSub}>
            Curated academic timeline, intensive industry cohorts, and leadership milestones — click any row to expand details.
          </p>
        </div>

        <div className={styles.ledger}>
          {experience.map((item) => (
            <TimelineItem
              key={item.id}
              item={item}
              isOpen={activeId === item.id}
              onToggle={() => handleToggleItem(item.id)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
