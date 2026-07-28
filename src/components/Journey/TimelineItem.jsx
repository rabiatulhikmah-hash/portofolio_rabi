import Icon from '../Icon/Icon';
import { useScrollReveal } from '../../hooks/useScrollReveal';
import styles from './Journey.module.css';

export default function TimelineItem({ item, index, isActive, setRef }) {
  const { icon, title, org, dateLabel, status, bullets, image, imageAlt } = item;
  const [revealRef, isVisible] = useScrollReveal({ threshold: 0.2 });
  const side = index % 2 === 0 ? styles.left : styles.right;
  const isOngoing = status === 'ongoing';

  return (
    <div
      ref={(el) => {
        revealRef.current = el;
        setRef(el);
      }}
      className={`${styles.item} ${side} ${isVisible ? styles.itemVisible : ''} ${isActive ? styles.itemActive : ''}`}
    >
      <span className={`${styles.dot} ${isOngoing ? styles.dotOngoing : ''}`} />

      <article className={styles.card}>
        <div className={styles.headerRow}>
          <div className={styles.logo}>
            {image ? (
              <img src={image} alt={imageAlt || `${org} logo`} className={styles.logoImg} />
            ) : (
              <Icon name={icon} size={18} />
            )}
          </div>

          <div className={styles.badgeRow}>
            <span className={styles.dateBadge}>{dateLabel}</span>
            <span className={`${styles.statusBadge} ${isOngoing ? styles.statusOngoing : styles.statusDone}`}>
              <span className={styles.statusDot} />
              {isOngoing ? 'Ongoing' : 'Completed'}
            </span>
          </div>
        </div>

        <h3 className={styles.title}>{title}</h3>
        <p className={styles.org}>{org}</p>

        <ul className={styles.bullets}>
          {bullets.map((bullet) => (
            <li key={bullet}>{bullet}</li>
          ))}
        </ul>
      </article>
    </div>
  );
}