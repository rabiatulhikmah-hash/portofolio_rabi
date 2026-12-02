import Icon from '../Icon/Icon';
import styles from './Certificates.module.css';

// `hidden` marks cards belonging to the duplicated second half of the
// marquee track — same content, but hidden from assistive tech so a
// screen reader doesn't announce every certificate twice.
//
// `onOpen` is called with the certificate's own data when a real
// (non-placeholder) card is clicked, so the parent can show it enlarged
// in a lightbox instead of navigating to a new tab.
export default function CertificateCard({ title, track, dateLabel, icon, image, hidden, onOpen, credentialId, verificationUrl }) {
  const alt = `Certificate: ${title} — ${track}`;

  if (image) {
    return (
      <button
        type="button"
        className={styles.card}
        onClick={() => onOpen?.({ title, track, dateLabel, image, credentialId, verificationUrl })}
        aria-label={hidden ? undefined : `${alt}, view full certificate`}
        aria-hidden={hidden || undefined}
        tabIndex={hidden ? -1 : undefined}
      >
        <img
          src={image}
          alt={hidden ? '' : alt}
          width={1104}
          height={781}
          loading="lazy"
          decoding="async"
          className={styles.image}
        />
        <span className={styles.caption}>
          <span className={styles.captionTitle}>{title}</span>
          <span className={styles.captionMeta}>{track} · {dateLabel}</span>
        </span>
      </button>
    );
  }

  return (
    <div className={styles.card} aria-hidden={hidden || undefined}>
      <div className={styles.placeholder}>
        <span className={styles.placeholderIconRing} aria-hidden="true">
          <span className={styles.placeholderIcon}>
            <Icon name={icon} size={30} />
          </span>
        </span>
        <span className={styles.placeholderTitle}>{title}</span>
        <span className={styles.placeholderTrack}>{track}</span>
        <span className={styles.placeholderDate}>{dateLabel}</span>
      </div>
    </div>
  );
}