import Icon from '../Icon/Icon';
import { useScrollReveal } from '../../hooks/useScrollReveal';
import styles from './Projects.module.css';

export default function ProjectCard({ project, index = 0 }) {
  const { name, tag, meta, stack, description, icon, image } = project;
  const [ref, isVisible] = useScrollReveal();

  return (
    <article
      ref={ref}
      className={`${styles.card} ${isVisible ? styles.cardVisible : ''}`}
      style={{ transitionDelay: `${(index % 3) * 90}ms` }}
    >
      <div className={styles.thumb}>
        {image ? (
          <img
            src={image}
            alt={`Tampilan proyek ${name}`}
            loading="lazy"
            className={styles.thumbImg}
          />
        ) : (
          <div className={styles.thumbFallback} aria-hidden="true">
            <Icon name={icon} size={64} />
          </div>
        )}
      </div>

      <div className={styles.body}>
        <div className={styles.iconBox}>
          <Icon name={icon} size={22} />
        </div>

        <header className={styles.header}>
          <h3 className={styles.name}>{name}</h3>
          <p className={styles.tag}>{tag}</p>
          <p className={styles.meta}>{meta}</p>
        </header>

        <p className={styles.description}>{description}</p>

        <ul className={styles.stack}>
          {stack.map((tech) => (
            <li key={tech} className={styles.stackItem}>{tech}</li>
          ))}
        </ul>
      </div>
    </article>
  );
}