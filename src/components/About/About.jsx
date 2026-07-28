import { useRef } from 'react';
import Icon from '../Icon/Icon';
import { contact } from '../../data/contact';
import { useScrollReveal } from '../../hooks/useScrollReveal';
import styles from './About.module.css';
import photo from "../../assets/journey/about/foto-rabi.jpg";

const MAX_TILT = 10; // deg
const MAGNET_STRENGTH = 0.35;

export default function About() {
  const [revealRef, isVisible] = useScrollReveal({ threshold: 0.2 });
  const photoRef = useRef(null);

  const handlePhotoMove = (e) => {
    const el = photoRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    el.style.setProperty('--rotate-x', `${(-y * MAX_TILT).toFixed(2)}deg`);
    el.style.setProperty('--rotate-y', `${(x * MAX_TILT).toFixed(2)}deg`);
    el.style.setProperty('--glow-x', `${(x + 0.5) * 100}%`);
    el.style.setProperty('--glow-y', `${(y + 0.5) * 100}%`);
  };

  const handlePhotoLeave = () => {
    const el = photoRef.current;
    if (!el) return;
    el.style.setProperty('--rotate-x', '0deg');
    el.style.setProperty('--rotate-y', '0deg');
  };

  const handleMagnetMove = (e) => {
    const btn = e.currentTarget;
    const rect = btn.getBoundingClientRect();
    const x = e.clientX - (rect.left + rect.width / 2);
    const y = e.clientY - (rect.top + rect.height / 2);
    btn.style.transform = `translate(${x * MAGNET_STRENGTH}px, ${y * MAGNET_STRENGTH}px)`;
  };

  const handleMagnetLeave = (e) => {
    e.currentTarget.style.transform = 'translate(0, 0)';
  };

  return (
    <section id="about" className={styles.about}>
      <div className={styles.container}>
        <p className={styles.eyebrow}>About</p>

        <div className={styles.layout} ref={revealRef}>
          <div className={styles.photoCol}>
            <div
              ref={photoRef}
              className={styles.photoCard}
              onMouseMove={handlePhotoMove}
              onMouseLeave={handlePhotoLeave}
            >
              <span className={styles.photoGlow} aria-hidden="true" />
              <span className={styles.photoSheen} aria-hidden="true" />
              <div className={styles.photoInner}> 
                <img src={photo} alt="Rabiatul Hikmah" className={styles.photoImg} />
              </div>
              <span className={styles.flakeAccent} aria-hidden="true">
                <Icon name="snowflake" size={18} />
              </span>
            </div>

            <div className={styles.badge}>
              <span className={styles.badgeDot} />
              Starting ASAH — Aug 2026
            </div>
          </div>

          <div className={styles.content}>
            <h2 className={`${styles.heading} ${isVisible ? styles.itemVisible : ''}`}>
              Frontend-leaning by preference, backend-capable by necessity.
            </h2>

            <div className={styles.copy}>
              <p
                className={`${styles.line} ${isVisible ? styles.itemVisible : ''}`}
                style={{ transitionDelay: isVisible ? '0.08s' : '0s' }}
              >
                I'm a 5th-semester Information Systems student at Universitas
                Mulawarman who has shipped two solo Laravel projects — a news portal
                and a REST API — through to production deployment on Railway with
                Cloudinary for media, plus a live team project built for a real
                tourism business under a signed cooperation agreement.
              </p>
              <p
                className={`${styles.line} ${isVisible ? styles.itemVisible : ''}`}
                style={{ transitionDelay: isVisible ? '0.18s' : '0s' }}
              >
                I'm comfortable owning the backend, database design, and API layer
                when a project needs it, but the frontend is where I care most about
                getting the details right. I'm starting the ASAH program (AI &
                Fullstack Web Development) in August 2026 to deepen that range
                further.
              </p>
            </div>

            <div
              className={`${styles.connect} ${isVisible ? styles.itemVisible : ''}`}
              style={{ transitionDelay: isVisible ? '0.3s' : '0s' }}
            >
              <span className={styles.connectLabel}>Connect</span>
              <div className={styles.connectLinks}>
                <a
                  href={contact.linkedin.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.magnetBtn}
                  onMouseMove={handleMagnetMove}
                  onMouseLeave={handleMagnetLeave}
                >
                  <Icon name="linkedin" size={17} />
                  LinkedIn
                </a>
                <a
                  href={contact.github.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.magnetBtn}
                  onMouseMove={handleMagnetMove}
                  onMouseLeave={handleMagnetLeave}
                >
                  <Icon name="github" size={17} />
                  GitHub
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}