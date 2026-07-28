import { useState } from 'react';
import Icon from '../Icon/Icon';
import styles from './Skills.module.css';

/**
 * A single logo tile. Tries to load the official colored brand mark
 * from simpleicons.org; if that fails (or the tool has no official
 * mark, like AOS.js) it falls back to a generic lucide icon instead
 * of showing a broken image.
 *
 * `settled` flips true once the section has scrolled into view, which
 * triggers the one-shot "snow settle" entrance for this tile. `delay`
 * staggers that entrance across the grid so it reads as a cascade
 * rather than everything landing at once.
 */
export default function TechTile({ name, slug, fallback, settled, delay = 0 }) {
  const [failed, setFailed] = useState(!slug);

  return (
    <div
      className={`${styles.tile} ${settled ? styles.tileSettled : ''}`}
      style={{ animationDelay: `${delay}ms` }}
    >
      <div className={styles.tileIcon}>
        {failed ? (
          <Icon name={fallback} size={26} />
        ) : (
          <img
            src={`https://cdn.simpleicons.org/${slug}`}
            alt={name}
            width={28}
            height={28}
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
