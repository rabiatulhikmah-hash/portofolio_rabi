import { useEffect } from 'react';
import { createPortal } from 'react-dom';
import Icon from '../Icon/Icon';
import styles from './CertificateLightbox.module.css';

// Full-screen overlay that shows one certificate image enlarged.
// `cert` is null when the lightbox should be hidden.
export default function CertificateLightbox({ cert, onClose }) {
  const isOpen = Boolean(cert);

  // Close on Escape, and stop the page from scrolling behind the overlay
  // while it's open.
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen || typeof document === 'undefined') return null;

  return createPortal(
    <div
      className={styles.overlay}
      role="dialog"
      aria-modal="true"
      aria-label={`Certificate: ${cert.title}`}
      onClick={onClose}
    >
      <button type="button" className={styles.closeBtn} onClick={onClose} aria-label="Close">
        <Icon name="x" size={22} />
      </button>

      {/* Stop clicks on the image/caption itself from closing the overlay */}
      <div className={styles.stage} onClick={(e) => e.stopPropagation()}>
        <img
          src={cert.image}
          alt={`Certificate: ${cert.title} — ${cert.track}`}
          width={1104}
          height={781}
          decoding="async"
          className={styles.image}
        />
        <div className={styles.caption}>
          <span className={styles.captionTitle}>{cert.title}</span>
          <span className={styles.captionMeta}>{cert.track} · {cert.dateLabel}</span>
          {cert.verificationUrl && (
            <a
              href={cert.verificationUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.verifyLink}
            >
              Verify Official Credential ↗
            </a>
          )}
        </div>
      </div>
    </div>,
    document.body,
  );
}
