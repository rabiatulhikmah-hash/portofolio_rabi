import { useRef, useState } from 'react';
import { experience } from '../../data/experience';
import { useActiveIndex } from '../../hooks/useActiveIndex';
import Icon from '../Icon/Icon';
import TimelineItem from './TimelineItem';
import styles from './Journey.module.css';

// How many entries show before the list needs a "Show More" tap.
const COLLAPSED_COUNT = 3;

export default function Journey() {
  const itemRefs = useRef([]);
  const [expanded, setExpanded] = useState(false);

  const canCollapse = experience.length > COLLAPSED_COUNT;
  const visibleItems = expanded || !canCollapse
    ? experience
    : experience.slice(0, COLLAPSED_COUNT);

  const activeIndex = useActiveIndex(itemRefs, visibleItems.length);
  const progress = visibleItems.length > 1 ? (activeIndex / (visibleItems.length - 1)) * 100 : 0;

  const handleToggle = () => {
    if (expanded) {
      // Collapsing — bring the section back into view first so the
      // shorter list doesn't leave the user stranded further down the page.
      document.getElementById('journey')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    setExpanded((prev) => !prev);
  };

  return (
    <section id="journey" className={styles.journey}>
      <div className={styles.container}>
        <p className={styles.eyebrow}>Education &amp; Experience</p>
        <h2 className={styles.heading}>Where I've grown, and where I'm growing.</h2>

        <div className={styles.timeline}>
          <div className={styles.line}>
            <div className={styles.lineFill} style={{ height: `${progress}%` }} />
          </div>

          {visibleItems.map((item, index) => (
            <TimelineItem
              key={item.id}
              item={item}
              index={index}
              isActive={activeIndex === index}
              setRef={(el) => {
                itemRefs.current[index] = el;
              }}
            />
          ))}
        </div>

        {canCollapse && (
          <button
            type="button"
            className={styles.toggleBtn}
            onClick={handleToggle}
            aria-expanded={expanded}
          >
            {expanded ? 'Show Less' : 'Show More'}
            <Icon name={expanded ? 'chevron-up' : 'chevron-down'} size={16} />
          </button>
        )}
      </div>
    </section>
  );
}
