import { motion } from 'framer-motion';
import Icon from '../Icon/Icon';
import styles from './Projects.module.css';

export default function ProjectCard({ project, index = 0 }) {
  const {
    isNew,
    name,
    tag,
    meta,
    stack,
    description,
    icon,
    image,
    imageFit,
    liveUrl,
  } = project;

  const isContain = imageFit === 'contain';

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{
        duration: 0.55,
        delay: (index % 2) * 0.08,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={styles.card}
    >
      {/* Top Frame Bar */}
      <div className={styles.cardTopBar}>
        <span className={styles.tagText}>{tag}</span>
        <div className={styles.cardBadges}>
          {isNew && <span className={styles.newPill}>NEW</span>}
          <span className={styles.metaBadge}>{meta}</span>
        </div>
      </div>

      {/* Clean Solid Framed Artwork / Screenshot (NO gradient border) */}
      <div className={`${styles.thumbFrame} ${isContain ? styles.thumbContain : ''}`}>
        {image ? (
          <img
            src={image}
            alt={`Preview of ${name}`}
            width={1600}
            height={1000}
            loading="lazy"
            decoding="async"
            className={styles.thumbImg}
          />
        ) : (
          <div className={styles.thumbArtwork}>
            <div className={styles.artworkBadge}>
              <Icon name={icon} size={28} />
            </div>
            <div className={styles.artworkCaption}>
              <span className={styles.artworkTag}>{tag}</span>
              <span className={styles.artworkTitle}>{name}</span>
            </div>
          </div>
        )}
      </div>

      {/* Card Content Body */}
      <div className={styles.body}>
        <header className={styles.header}>
          <div className={styles.titleRow}>
            <h3 className={styles.name}>{name}</h3>
            <span className={styles.cleanIcon} aria-hidden="true">
              <Icon name={icon} size={18} />
            </span>
          </div>
        </header>

        <p className={styles.description}>{description}</p>

        <ul className={styles.stack} aria-label="Technologies used">
          {stack.map((tech) => (
            <li key={tech} className={styles.stackItem}>
              {tech}
            </li>
          ))}
        </ul>

        {liveUrl && (
          <div className={styles.cardLinks}>
            <a
              href={liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.cardLinkItem}
            >
              <span>Visit Live</span>
              <Icon name="arrow-up-right" size={14} />
            </a>
          </div>
        )}
      </div>
    </motion.article>
  );
}
