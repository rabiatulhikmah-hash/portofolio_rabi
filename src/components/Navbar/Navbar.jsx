import { useEffect, useState } from 'react';
import Icon from '../Icon/Icon';
import { navLinks } from '../../data/navLinks';
import { useActiveSection } from '../../hooks/useActiveSection';
import styles from './Navbar.module.css';

// Computed once at module scope so the id list passed to useActiveSection
// keeps a stable reference across renders (navLinks itself never changes).
const SECTION_IDS = navLinks.map((link) => link.id);

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const activeId = useActiveSection(SECTION_IDS);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 8);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLinkClick = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    setMobileOpen(false);
  };

  return (
    <nav className={`${styles.navbar} ${scrolled ? styles.scrolled : ''}`}>
      <div className={styles.inner}>
        <button
          type="button"
          className={styles.brand}
          onClick={() => handleLinkClick('hero')}
        >
          RH
        </button>

        <ul className={`${styles.links} ${mobileOpen ? styles.linksOpen : ''}`}>
          {navLinks.map((link) => (
            <li key={link.id}>
              <button
                type="button"
                className={`${styles.link} ${activeId === link.id ? styles.active : ''}`}
                onClick={() => handleLinkClick(link.id)}
              >
                {link.label}
              </button>
            </li>
          ))}
        </ul>

        <button
          type="button"
          className={styles.hamburger}
          onClick={() => setMobileOpen((open) => !open)}
          aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={mobileOpen}
        >
          <Icon name={mobileOpen ? 'x' : 'menu'} size={22} />
        </button>
      </div>
    </nav>
  );
}