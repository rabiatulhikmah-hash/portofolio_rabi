import { useEffect, useRef, useState } from 'react';
import { useSequentialTyping } from '../../hooks/useSequentialTyping';
import styles from './Hero.module.css';

// Total scroll distance (in vh) the hero "consumes" while pinned.
// 220vh means you have to scroll quite a bit to fully freeze the screen.
const PIN_HEIGHT_VH = 220;

// Words for the animated "role tag" cascade below the name — each one
// types in left-to-right, one after another, like stamps being placed
// one after another.
const ROLE_TAGS = [
  { label: 'Full-Stack', variant: 'accent' },
  { label: 'Web', variant: 'mid' },
  { label: 'Developer', variant: 'dark' },
];

export default function Hero() {
  const wrapperRef = useRef(null);
  const [progress, setProgress] = useState(0);

  // Types each role tag's label out left-to-right, one tag at a time —
  // the pill itself grows with the text as it's typed, then the next
  // pill starts, cascading across the row like the reference layout.
  const roleLabels = ROLE_TAGS.map((tag) => tag.label);
  const { typed: typedTags, activeIndex: typingIndex } = useSequentialTyping(roleLabels, {
    speedMs: 40,
    startDelay: 350,
    gapMs: 180,
  });

  useEffect(() => {
    const handleScroll = () => {
      const wrapper = wrapperRef.current;
      if (!wrapper) return;

      const scrollableDistance = wrapper.offsetHeight - window.innerHeight;
      if (scrollableDistance <= 0) return;

      const { top } = wrapper.getBoundingClientRect();
      const next = Math.min(Math.max(-top / scrollableDistance, 0), 1);
      setProgress(next);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
    };
  }, []);

  // Use a non-linear easing so the freeze happens gracefully
  const freezeAmount = progress < 0.5 ? 2 * progress * progress : 1 - Math.pow(-2 * progress + 2, 2) / 2;

  return (
    <section
      id="hero"
      ref={wrapperRef}
      className={styles.heroWrapper}
      style={{ height: `${PIN_HEIGHT_VH}vh` }}
    >
      <div className={styles.stickyStage}>
        {/* Base Layer: Clean watery/glassy blue background */}
        <div className={styles.waterBase} />
        
        {/* Frost Layer: base photo texture, fades in as you scroll.
            Baseline 0.3 supaya sejak awal (belum discroll) tetap ada
            tekstur tipis yang nyambung ke waterBase, bukan opacity 0
            total yang bikin hero kelihatan kosong/putih polos. */}
        <div
          className={styles.frostLayer}
          style={{ opacity: Math.min(0.3 + freezeAmount * 1.3, 1), '--frost-reach': freezeAmount }}
          aria-hidden="true"
        />

        {/* Generated crystal noise, masked so it grows in from the edges */}
        <div
          className={styles.frostNoise}
          style={{ '--frost-reach': freezeAmount }}
          aria-hidden="true"
        />

        {/* Ice blooming inward from the four corners as you keep scrolling */}
        <div
          className={styles.frostCorners}
          style={{ '--frost-reach': freezeAmount }}
          aria-hidden="true"
        />

        {/* Text Content - centered, unaffected by frost */}
        <div className={styles.content}>
          <h1 className={styles.name}>
            Rabiatul Hikmah
          </h1>
          <p className={styles.tagline}>
            Turning ideas into clean, functional web experiences front to back.
          </p>
          <div className={styles.eyebrowRow}>
            {ROLE_TAGS.map((tag, i) => {
              const text = typedTags[i];
              if (!text) return null;
              const isTyping = typingIndex === i;
              return (
                <span
                  key={tag.label}
                  className={`${styles.tag} ${styles[`tag_${tag.variant}`]} ${isTyping ? styles.tag_typing : ''}`}
                >
                  {text}
                  {isTyping && <span className={styles.caret} aria-hidden="true" />}
                </span>
              );
            })}
          </div>
        </div>

        {/* Scroll Hint */}
        <div 
          className={styles.scrollHint} 
          style={{ opacity: Math.max(1 - progress * 4, 0) }} 
          aria-hidden="true"
        >
          <div className={styles.mouseIndicator}>
            <div className={styles.mouseWheel} />
          </div>
          <span>Scroll to freeze</span>
        </div>
      </div>
    </section>
  );
}