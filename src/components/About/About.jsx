import { Suspense, lazy, useEffect, useRef, useState } from 'react';
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion';
import DottedProgressRail from './DottedProgressRail';
import styles from './About.module.css';

const AboutPage = lazy(() => import('./AboutPage'));

const ROLE_CYCLES = [
  {
    trigger: 'full-stack?',
    segments: [
      { text: 'hands-on', tone: 'stubPink' },
      { text: 'developer', tone: 'stubSky' },
      { text: 'in', tone: 'stubInk' },
      { text: 'samarinda', tone: 'stubMint' },
    ],
  },
  {
    trigger: 'intern?',
    segments: [
      { text: 'shipping', tone: 'stubPink' },
      { text: 'at', tone: 'stubInk' },
      { text: 'barqun', tone: 'stubSky' },
      { text: 'digital', tone: 'stubMint' },
    ],
  },
  {
    trigger: 'ai & data?',
    segments: [
      { text: 'asah', tone: 'stubSky' },
      { text: '& dbs', tone: 'stubPink' },
      { text: 'cohort', tone: 'stubInk' },
      { text: '2026', tone: 'stubMint' },
    ],
  },
  {
    trigger: 'student?',
    segments: [
      { text: 'info. sys.', tone: 'stubSky' },
      { text: 'at', tone: 'stubInk' },
      { text: 'unmul', tone: 'stubMint' },
      { text: '‘24—now', tone: 'stubPink' },
    ],
  },
];

const HERO_TICKER_COPIES = [0, 1, 2, 3];

export default function About({ mode = 'preview', onNavigate }) {
  if (mode === 'page') {
    return (
      <Suspense fallback={<div style={{ minHeight: '100svh' }} aria-busy="true" />}>
        <AboutPage onNavigate={onNavigate} />
      </Suspense>
    );
  }
  return <AboutPreview onNavigate={onNavigate} />;
}

// ============================================================================
// 1. LANDING PAGE TEASER ("mode = preview")
//    Karol Ortyl visual concept + Rabiatul's Pure-White Claymorphism palette
// ============================================================================
function AboutPreview({ onNavigate }) {
  const [roleIdx, setRoleIdx] = useState(0);
  const sectionRef = useRef(null);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    const timer = setTimeout(() => {
      setRoleIdx((i) => (i + 1) % ROLE_CYCLES.length);
    }, 1500);
    return () => clearTimeout(timer);
  }, [roleIdx]);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 110,
    damping: 28,
    restDelta: 0.001,
  });

  const marqueeX = useTransform(smoothProgress, [0, 1], ['0%', '-18%']);

  const currentRole = ROLE_CYCLES[roleIdx];

  return (
    <section
      id="about"
      ref={sectionRef}
      className={styles.aboutPreview}
      data-cursor-pill="ABOUT ME"
      tabIndex={0}
      aria-label="Open full About story"
      onClick={(e) => {
        if (e.target.closest('button, a')) return;
        if (window.getSelection?.()?.toString()) return;
        onNavigate?.('about');
      }}
      onKeyDown={(e) => {
        if (e.target !== e.currentTarget) return;
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onNavigate?.('about');
        }
      }}
    >
      <div className={styles.container}>
        <div className={styles.sectionBar}>
          <span className={styles.figCaption}>FIG. 01 — ABOUT</span>
          <span className={styles.figCaption}>
            SAMARINDA, ID · MULAWARMAN UNIVERSITY
          </span>
        </div>

        <DottedProgressRail
          progress={smoothProgress}
          shouldReduceMotion={Boolean(shouldReduceMotion)}
          sticky={false}
        />

        <div className={styles.previewStage}>
          <div className={styles.previewCopyCol}>
            <span className={styles.previewKickerPill}>
              <span className={styles.liveDot} aria-hidden="true" />
              <span>HELLO, I&apos;M RABIATUL HIKMAH</span>
            </span>

            <h2 className={styles.previewStickerStack}>
              <span className={styles.stickerArchRow}>I WEAR MANY HATS</span>
              <span className={styles.stickerBlockDark}>
                BUILDING CODE, UI &amp; AI
              </span>
            </h2>

            <div className={styles.roleWidgetWrap}>
              <button
                type="button"
                className={styles.roleTriggerPill}
                onClick={(e) => {
                  e.stopPropagation();
                  setRoleIdx((i) => (i + 1) % ROLE_CYCLES.length);
                }}
                aria-label={`Switch role tag, currently ${currentRole.trigger}`}
              >
                <span>{currentRole.trigger}</span>
                <span className={styles.cycleGlyph} aria-hidden="true">
                  ↻
                </span>
              </button>

              <div className={styles.ticketStubRow} aria-live="polite">
                {currentRole.segments.map((seg) => (
                  <span
                    key={`${roleIdx}-${seg.text}`}
                    className={`${styles.ticketSegment} ${styles[seg.tone]}`}
                  >
                    {seg.text}
                  </span>
                ))}
              </div>
            </div>

            <div className={styles.previewBioLines}>
              <p className={styles.previewBioLead}>
                Information Systems student at{' '}
                <strong>Mulawarman University</strong> &amp; Software Engineer
                Intern at <strong>PT Barqun Digital Teknologi</strong>.
              </p>
              <p className={styles.previewDisciplines}>
                I do{' '}
                <span>web, interface, backend, database, AI.</span>
              </p>
            </div>
          </div>

          <div className={styles.previewMediaCol}>
            <div className={styles.cutoutStageFrame}>
              <div className={styles.pastelHalo} aria-hidden="true" />

              <div className={styles.viewfinderBox} aria-hidden="true">
                <span className={styles.viewfinderTag}>[ 01 · RABI.SVG ]</span>
                <span className={styles.cornerTL} />
                <span className={styles.cornerBR} />
              </div>

              <div className={styles.cutoutMotionWrap}>
                <img
                  src="/about/framed/profile-rabi.webp"
                  alt="Cutout portrait of Rabiatul Hikmah wearing white hijab and dark studio shirt"
                  width={727}
                  height={991}
                  loading="lazy"
                  decoding="async"
                  className={styles.cutoutImg}
                />
              </div>

              <span className={styles.captionBadge}>[hi, nice to meet you]</span>
            </div>
          </div>
        </div>

        <div className={styles.scrollTickerBand} aria-hidden="true">
          <motion.div
            className={styles.scrollTickerTrack}
            style={{ x: shouldReduceMotion ? '0%' : marqueeX }}
          >
            {HERO_TICKER_COPIES.map((copyIdx) => (
              <span key={copyIdx} className={styles.scrollTickerItem}>
                KEEP EXPLORING · FULL STORY · EXPERIENCE &amp; SNAPSHOTS ·
              </span>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
