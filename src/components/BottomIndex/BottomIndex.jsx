import { useEffect, useState } from 'react';
import { bottomNavLinks } from '../../data/navLinks';
import { useActiveSection } from '../../hooks/useActiveSection';
import styles from './BottomIndex.module.css';

const SECTION_IDS = [
  'hero',
  'about',
  'projects',
  'certificates',
  'skills',
  'contact',
];

const SUBPAGE_TARGETS = {
  about: 'about',
  certificates: 'certificates',
  contact: 'contact',
};

export default function BottomIndex({ currentPage = 'home', onNavigate }) {
  const activeSectionId = useActiveSection(SECTION_IDS);
  const [nearBottom, setNearBottom] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      // Auto-hide when within 140px of bottom to prevent any collision with footer
      setNearBottom(maxScroll > 200 && scrollY > maxScroll - 140);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  if (currentPage === 'about') {
    return null;
  }

  // Hidden on Hero, on Contact page, when active section is contact, or near bottom
  const isHidden =
    (currentPage === 'home' &&
      (activeSectionId === 'hero' || !activeSectionId || activeSectionId === 'contact' || nearBottom)) ||
    currentPage === 'contact';

  const handleItemClick = (id) => {
    if (currentPage !== 'home') {
      if (SUBPAGE_TARGETS[id]) {
        onNavigate?.(SUBPAGE_TARGETS[id]);
      } else {
        onNavigate?.('home', id);
      }
      return;
    }

    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <aside
      className={`${styles.bottomIndex} ${isHidden ? styles.hidden : ''}`}
      aria-label="Exhibition Quick Index"
    >
      <nav className={styles.navList}>
        {bottomNavLinks.map((item) => {
          const isActive =
            currentPage === 'home'
              ? activeSectionId === item.id
              : (item.id === 'certificates' && currentPage === 'certificates') ||
                (item.id === 'about' && currentPage === 'about');

          return (
            <button
              key={item.id}
              type="button"
              className={`${styles.indexRow} ${isActive ? styles.activeRow : ''}`}
              onClick={() => handleItemClick(item.id)}
              aria-current={isActive ? 'true' : undefined}
            >
              <span className={styles.bulletDot} aria-hidden="true" />
              <span className={styles.titleCol}>{item.label}</span>
            </button>
          );
        })}
      </nav>
    </aside>
  );
}
