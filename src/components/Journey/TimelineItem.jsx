import Icon from '../Icon/Icon';
import styles from './Journey.module.css';

export default function TimelineItem({ item, isOpen, onToggle }) {
  const { icon, title, org, dateLabel, status, bullets, image, imageAlt } = item;
  const isOngoing = status === 'ongoing';

  return (
    <article className={`${styles.row} ${isOpen ? styles.rowOpen : ''}`}>
      <button
        type="button"
        className={styles.rowHeader}
        onClick={onToggle}
        aria-expanded={isOpen}
      >
        <div className={styles.logoPlate}>
          {image ? (
            <img src={image} alt={imageAlt || `${org} logo`} className={styles.logoImg} />
          ) : (
            <Icon name={icon} size={18} />
          )}
        </div>

        <div className={styles.mainInfo}>
          <h3 className={styles.title}>{title}</h3>
          <span className={styles.org}>{org}</span>
        </div>

        <div className={styles.metaCol}>
          <span className={styles.dateBadge}>{dateLabel}</span>
          <span
            className={`${styles.statusTag} ${
              isOngoing ? styles.statusOngoing : styles.statusDone
            }`}
          >
            {isOngoing ? 'ONGOING' : 'COMPLETED'}
          </span>
        </div>

        <span className={styles.plusTrigger} aria-hidden="true">
          {isOpen ? '—' : '+'}
        </span>
      </button>

      {isOpen && (
        <div className={styles.drawer}>
          <ul className={styles.bullets}>
            {bullets.map((bullet) => (
              <li key={bullet}>{bullet}</li>
            ))}
          </ul>
        </div>
      )}
    </article>
  );
}
