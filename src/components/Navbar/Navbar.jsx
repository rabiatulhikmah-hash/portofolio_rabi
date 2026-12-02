import { useEffect, useState } from 'react';
import Icon from '../Icon/Icon';
import { allNavLinks, topNavLinks } from '../../data/navLinks';
import styles from './Navbar.module.css';

const SUBPAGE_MAP = {
  about: 'about',
  certificates: 'certificates',
};

const REVERSE_SUBPAGE_MAP = {
  about: 'about',
  certificates: 'certificates',
};

function getNavHref(id) {
  if (id === 'hero') return '/';
  if (SUBPAGE_MAP[id]) return `/${SUBPAGE_MAP[id]}`;
  return `/#${id}`;
}

export default function Navbar({ currentPage = 'home', onNavigate }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Active pill indicator:
  // - on 'home' -> 'hero' (Home) is active
  // - on 'about' -> 'about' (About) is active
  // - on 'works' -> 'projects' (Works) is active
  const effectiveActiveId =
    currentPage === 'home'
      ? 'hero'
      : REVERSE_SUBPAGE_MAP[currentPage] || '';

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 16);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLinkClick = (id) => {
    setMobileOpen(false);

    if (id === 'hero') {
      if (currentPage !== 'home') {
        onNavigate?.('home');
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
      return;
    }

    // Direct routing for About, Certificates:
    // Navigates directly to the dedicated page from anywhere (Home or other pages)
    if (SUBPAGE_MAP[id]) {
      onNavigate?.(SUBPAGE_MAP[id]);
      return;
    }

    // Fallback for anchor sections
    if (currentPage !== 'home') {
      onNavigate?.('home', id);
    } else {
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleNavAnchorClick = (e, id) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) {
      return;
    }
    e.preventDefault();
    handleLinkClick(id);
  };

  return (
    <header className={`${styles.navbar} ${scrolled ? styles.scrolled : ''}`}>
      <div className={styles.inner}>
        {/* Brand Name on Left */}
        <a
          href="/"
          className={styles.brand}
          onClick={(e) => handleNavAnchorClick(e, 'hero')}
          aria-label="Rabiatul Hikmah — Home"
        >
          <span className={styles.brandName}>RABIATUL HIKMAH</span>
        </a>

        {/* Center Navigation Pill: Only 3 Items (Home, About, Works) */}
        <nav aria-label="Primary navigation" className={styles.desktopNav}>
          <ul className={styles.links}>
            {topNavLinks.map((link) => (
              <li key={link.id}>
                <a
                  href={getNavHref(link.id)}
                  className={`${styles.link} ${
                    effectiveActiveId === link.id ? styles.active : ''
                  }`}
                  onClick={(e) => handleNavAnchorClick(e, link.id)}
                  aria-current={effectiveActiveId === link.id ? 'page' : undefined}
                >
                  <span>{link.label}</span>
                </a>
              </li>
            ))}
          </ul>
        </nav>

        {/* Mobile Slide-Down Drawer (Access to all pages) */}
        {mobileOpen && (
          <nav aria-label="Mobile navigation" className={styles.mobileNav}>
            <ul className={styles.mobileLinks}>
              {allNavLinks.map((link) => (
                <li key={`mobile-${link.id}`}>
                  <a
                    href={getNavHref(link.id)}
                    className={`${styles.mobileLink} ${
                      effectiveActiveId === link.id ? styles.active : ''
                    }`}
                    onClick={(e) => handleNavAnchorClick(e, link.id)}
                    aria-current={effectiveActiveId === link.id ? 'page' : undefined}
                  >
                    <span>{link.label}</span>
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        )}

        {/* Far Right Action Button (Let's Talk CTA) */}
        <div className={styles.rightActions}>
          <a
            href="/#contact"
            className={styles.ctaPill}
            onClick={(e) => handleNavAnchorClick(e, 'contact')}
          >
            <span>Let&apos;s Talk</span>
          </a>

          <button
            type="button"
            className={styles.hamburger}
            onClick={() => setMobileOpen((open) => !open)}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
          >
            <Icon name={mobileOpen ? 'x' : 'menu'} size={20} />
          </button>
        </div>
      </div>
    </header>
  );
}
