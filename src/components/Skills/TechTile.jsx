import { useState } from 'react';
import Icon from '../Icon/Icon';
import styles from './Skills.module.css';

export default function TechTile({ name, slug, fallback, color }) {
  const [failed, setFailed] = useState(!slug);

  return (
    <div
      className={styles.tile}
      style={{ '--brand-color': color || '#3B9BFF' }}
    >
      <div className={styles.tileIcon}>
        {failed ? (
          <Icon name={fallback} size={18} />
        ) : (
          <img
            src={`https://cdn.simpleicons.org/${slug}`}
            alt={name}
            width={20}
            height={20}
            loading="lazy"
            draggable={false}
            onError={() => setFailed(true)}
          />
        )}
      </div>
      <span className={styles.tileLabel}>{name}</span>
    </div>
  );
}
