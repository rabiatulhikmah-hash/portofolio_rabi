import { useEffect, useRef, useState } from 'react';
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion';
import Icon from '../Icon/Icon';
import { contact } from '../../data/contact';
import DottedProgressRail from './DottedProgressRail';
import MilestoneRoadmap from './MilestoneRoadmap';
import styles from './About.module.css';

const HERO_TICKER_COPIES = [0, 1, 2, 3];

const SCROLL_BEAT_RANGES = [
  { id: 'adventure', peakStart: 0.04, peakEnd: 0.42 },
  { id: 'studio', peakStart: 0.28, peakEnd: 0.52 },
  { id: 'smiles', peakStart: 0.38, peakEnd: 0.58 },
  { id: 'reads', peakStart: 0.56, peakEnd: 0.80 },
  { id: 'unmul', peakStart: 0.66, peakEnd: 0.88 },
  { id: 'candid', peakStart: 0.82, peakEnd: 1.0 },
];

const SIGNATURE_PATHS = [
  // Hand-drawn outline wordmark "RABI"
  'M 36 134 L 36 34 C 36 24 84 22 88 54 C 90 82 44 88 38 88 L 92 134',
  'M 114 134 L 146 32 L 178 134 M 125 102 L 167 102',
  'M 204 134 L 204 34 C 240 32 258 46 256 64 C 254 82 226 84 206 84 C 240 84 264 96 262 116 C 260 134 230 136 204 134',
  'M 294 34 L 294 134',
  // Expressive underline swoosh
  'M 26 152 C 120 144 220 143 314 150',
];

const MARBLE_BG_SRCSET = '/about/hero-marble-bg-sm.webp 768w, /about/hero-marble-bg.webp 1376w';
const ADVENTURE_SRCSET = '/about/framed/8-sm.webp 800w, /about/framed/8.webp 1600w';
const ADVENTURE_SIZES = '(max-width: 680px) calc(100vw - 28px), (max-width: 1040px) min(88vw, 680px), 780px';
const WIDE_STAGE_QUERY = '(min-width: 1024px) and (min-height: 620px)';

// ============================================================================
// DEDICATED SUBPAGE ("/about") — Code-split from landing page
// Scene 1: Static HD Marble Hero -> Scroll shifts portrait left & reveals Bio right
// Scene 2: Unified Single Sticky Scroll Stage (6 Photos Revealed Sequentially)
// Scene 3-4: Schedule Experience -> Drawing Signature Footer
// ============================================================================
export default function AboutPage({ onNavigate }) {
  const pageRef = useRef(null);
  const sigRef = useRef(null);
  const shouldReduceMotion = Boolean(useReducedMotion());

  const { scrollYProgress: pageProgress } = useScroll({
    target: pageRef,
    offset: ['start start', 'end end'],
  });
  const smoothPageProgress = useSpring(pageProgress, {
    stiffness: 110,
    damping: 30,
    restDelta: 0.001,
  });

  const { scrollYProgress: sigProgress } = useScroll({
    target: sigRef,
    offset: ['start 92%', 'end end'],
  });
  const smoothSig = useSpring(sigProgress, {
    stiffness: 95,
    damping: 26,
    restDelta: 0.001,
  });

  return (
    <article ref={pageRef} className={styles.subpage}>
      <DottedProgressRail
        progress={smoothPageProgress}
        shouldReduceMotion={shouldReduceMotion}
        sticky
      />

      {/* SCENE 1 — Magazine Hero Cover -> Portrait Slides Left & Bio Enters Right */}
      <AboutPageHero
        onNavigate={onNavigate}
        shouldReduceMotion={shouldReduceMotion}
      />

      {/* SCENE 2 — Single Unified Scroll-Choreographed Visual Stage */}
      <ScrollPhotoStage shouldReduceMotion={shouldReduceMotion} />

      <div className={styles.container}>
        {/* SCENE 3 — Experience & Milestones (Schedule + Cursor-Swarm Concept) */}
        <section className={styles.experienceScene}>
          <div className={styles.experienceHeader}>
            <span className={styles.figCaption}>
              FIG. 1.2 — EXPERIENCE &amp; MILESTONES
            </span>
            <h2 className={styles.sectionDisplayTitle}>Journey &amp; Schedule</h2>
          </div>

          <MilestoneRoadmap />
        </section>

        {/* SCENE 4 — Closing Manifesto + Self-Drawing Signature + Footer */}
        <section ref={sigRef} className={styles.closingScene}>
          <p className={styles.closingManifesto}>
            I believe that{' '}
            <strong>aesthetics invite people in</strong>, and{' '}
            <em>resilient architecture</em> keeps them there.
          </p>

          <div
            className={styles.signatureWrap}
            aria-label="Rabi handwritten outline signature"
          >
            <svg
              viewBox="0 0 340 172"
              fill="none"
              className={styles.signatureSvg}
              role="img"
              aria-hidden="true"
            >
              {SIGNATURE_PATHS.map((d, idx) => (
                <SignatureStroke
                  key={d}
                  d={d}
                  index={idx}
                  total={SIGNATURE_PATHS.length}
                  progress={smoothSig}
                  shouldReduceMotion={shouldReduceMotion}
                />
              ))}
            </svg>
          </div>

          <footer className={styles.subpageFooter}>
            <span className={styles.copyrightText}>
              © RABIATUL HIKMAH 2026
            </span>

            <div className={styles.footerRightActions}>
              <a
                href={contact.linkedin.url}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.footerTextLink}
              >
                LINKEDIN
              </a>
              <a
                href={contact.cv.url}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.footerTextLink}
              >
                CV
              </a>
              <button
                type="button"
                className={styles.nextWorksBtn}
                data-cursor-pill="SELECTED WORKS"
                onClick={() => onNavigate?.('home', 'projects')}
              >
                <span>NEXT: SELECTED WORKS</span>
                <span aria-hidden="true">→</span>
              </button>
            </div>
          </footer>
        </section>
      </div>
    </article>
  );
}

// ============================================================================
// SCENE 1 — SCROLL-CHOREOGRAPHED OPENING MARBLE STAGE
// Scroll `0`: Center magazine cover (headline behind cutout portrait)
// Scroll `0.10..0.56`: Headline fades, cutout glides left, Bio card enters right
// ============================================================================
function AboutPageHero({ onNavigate, shouldReduceMotion }) {
  const heroRunwayRef = useRef(null);
  const [isWideStage, setIsWideStage] = useState(() =>
    typeof window !== 'undefined'
      ? window.matchMedia(WIDE_STAGE_QUERY).matches
      : true,
  );

  useEffect(() => {
    if (typeof window === 'undefined') return undefined;
    const mq = window.matchMedia(WIDE_STAGE_QUERY);
    const sync = () => setIsWideStage(mq.matches);
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, []);

  const { scrollYProgress } = useScroll({
    target: heroRunwayRef,
    offset: ['start start', 'end end'],
  });
  const smoothHero = useSpring(scrollYProgress, {
    stiffness: 115,
    damping: 28,
    restDelta: 0.001,
  });

  const headlineOpacity = useTransform(smoothHero, [0.06, 0.34], [1, 0]);
  const headlineY = useTransform(smoothHero, [0.06, 0.34], [0, -36]);
  const headlineScale = useTransform(smoothHero, [0.06, 0.34], [1, 0.96]);
  const portraitX = useTransform(smoothHero, [0.10, 0.54], ['0%', '-25%']);
  const bioOpacity = useTransform(smoothHero, [0.28, 0.56], [0, 1]);
  const bioX = useTransform(smoothHero, [0.28, 0.56], [44, 0]);
  const bioPointerEvents = useTransform(smoothHero, (v) =>
    v > 0.38 ? 'auto' : 'none',
  );
  const heroTickerX = useTransform(smoothHero, [0, 1], ['0%', '-22%']);

  const enableStickySplit = !shouldReduceMotion && isWideStage;

  const bioCardContent = (
    <>
      <p className={styles.bioGreeting}>My name is Rabiatul Hikmah.</p>

      <p className={styles.bioBodyText}>
        Based in Samarinda, East Kalimantan — pursuing a B.S. in Information
        Systems at Mulawarman University while engineering full-stack web
        products, tactile interfaces, and AI pipelines.
      </p>

      <p className={styles.bioDisciplineLine}>
        I do <span>web, interface, backend, database, AI.</span>
      </p>

      <div className={styles.bioStatusAndLinks}>
        <span className={styles.liveRoleBadge}>
          <span className={styles.liveDot} aria-hidden="true" />
          <span>Software Engineer Intern · PT Barqun Digital Teknologi</span>
        </span>

        <div className={styles.socialActionsRow}>
          <a
            href={contact.linkedin.url}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.claySocialBtn}
          >
            <Icon name="linkedin" size={15} />
            <span>LINKEDIN</span>
            <Icon name="arrow-up-right" size={13} />
          </a>

          <a
            href={contact.cv.url}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.claySocialBtn}
          >
            <Icon name="file-text" size={15} />
            <span>VIEW CV</span>
            <Icon name="arrow-up-right" size={13} />
          </a>
        </div>
      </div>
    </>
  );

  if (!enableStickySplit) {
    return (
      <section ref={heroRunwayRef} className={styles.heroMarbleBandStatic}>
        <img
          src="/about/hero-marble-bg.webp"
          srcSet={MARBLE_BG_SRCSET}
          sizes="100vw"
          alt=""
          width={1376}
          height={768}
          aria-hidden="true"
          loading="eager"
          decoding="async"
          className={styles.marbleBgImg}
        />
        <div className={styles.marbleBottomFade} aria-hidden="true" />

        <div className={styles.heroMarbleInner}>
          <div className={`${styles.container} ${styles.heroBandContainer}`}>
            <div className={styles.subpageTopBar}>
              <button
                type="button"
                className={styles.backBtn}
                onClick={() => onNavigate?.('home')}
              >
                <span>← BACK TO EXHIBITION</span>
              </button>
              <span className={styles.figCaption}>
                FIG. 01 — ABOUT RABIATUL HIKMAH
              </span>
            </div>

            <header className={styles.pageHeroSceneStatic}>
              <div className={styles.heroBgHeadlineLayerStatic}>
                <span className={styles.heroOriginTag}>
                  [ SAMARINDA, EAST KALIMANTAN · 2026 ]
                </span>

                <span className={styles.heroRoleSubline}>
                  FULL-STACK DEVELOPER · DESIGN &amp; AI
                </span>

                <h1 id="page-heading" tabIndex={-1} className={styles.srOnly}>
                  About Rabiatul Hikmah
                </h1>
              </div>

              <div className={styles.heroPortraitStageStatic}>
                <div className={styles.heroViewfinderFrame} aria-hidden="true">
                  <span className={styles.viewfinderRec}>
                    REC · STUDIO · 2026
                  </span>
                </div>

                <div className={styles.heroCutoutBox}>
                  <img
                    src="/about/framed/profile-rabi.webp"
                    alt="Portrait cutout of Rabiatul Hikmah"
                    width={727}
                    height={991}
                    fetchPriority="high"
                    loading="eager"
                    decoding="async"
                    className={styles.heroCutoutImg}
                  />
                </div>

                <span className={styles.heroCaptionChip}>
                  [hi, nice to meet you]
                </span>
              </div>

              <div className={styles.heroBioCardStatic}>
                <div className={styles.heroBioGlassInner}>{bioCardContent}</div>
              </div>
            </header>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section ref={heroRunwayRef} className={styles.heroMarbleRunway}>
      <div className={styles.heroMarbleSticky}>
        <img
          src="/about/hero-marble-bg.webp"
          srcSet={MARBLE_BG_SRCSET}
          sizes="100vw"
          alt=""
          width={1376}
          height={768}
          aria-hidden="true"
          loading="eager"
          decoding="async"
          className={styles.marbleBgImg}
        />
        <div className={styles.marbleBottomFade} aria-hidden="true" />

        <div className={styles.heroMarbleInner}>
          <div className={`${styles.container} ${styles.heroBandContainer}`}>
            <div className={styles.subpageTopBar}>
              <button
                type="button"
                className={styles.backBtn}
                onClick={() => onNavigate?.('home')}
              >
                <span>← BACK TO EXHIBITION</span>
              </button>
              <span className={styles.figCaption}>
                FIG. 01 — ABOUT RABIATUL HIKMAH
              </span>
            </div>

            <header className={styles.pageHeroScene}>
              <div className={styles.heroCoverStage}>
                {/* Top Eyebrow Metadata (Screen-reader H1 preserved for accessibility) */}
                <motion.div
                  className={styles.heroBgHeadlineLayer}
                  style={
                    shouldReduceMotion
                      ? undefined
                      : {
                          opacity: headlineOpacity,
                          y: headlineY,
                          scale: headlineScale,
                        }
                  }
                >
                  <div className={styles.heroMetaTopRow}>
                    <span className={styles.heroOriginTag}>
                      [ SAMARINDA, EAST KALIMANTAN · 2026 ]
                    </span>
                    <span className={styles.heroRoleSubline}>
                      FULL-STACK DEVELOPER · DESIGN &amp; AI
                    </span>
                  </div>

                  <h1 id="page-heading" tabIndex={-1} className={styles.srOnly}>
                    About Rabiatul Hikmah
                  </h1>
                </motion.div>

                {/* Portrait Glides Smoothly From Center To Left */}
                <motion.div
                  className={styles.heroPortraitSlideTrack}
                  style={{ x: portraitX }}
                >
                  <div className={styles.heroPortraitStage}>
                    <div
                      className={styles.heroViewfinderFrame}
                      aria-hidden="true"
                    >
                      <span className={styles.viewfinderRec}>
                        REC · STUDIO · 2026
                      </span>
                    </div>

                    <div className={styles.heroCutoutBox}>
                      <img
                        src="/about/framed/profile-rabi.webp"
                        alt="Portrait cutout of Rabiatul Hikmah"
                        width={727}
                        height={991}
                        fetchPriority="high"
                        loading="eager"
                        decoding="async"
                        className={styles.heroCutoutImg}
                      />
                    </div>

                    <span className={styles.heroCaptionChip}>
                      [hi, nice to meet you]
                    </span>
                  </div>
                </motion.div>

                {/* 3D Crystal Liquid-Glass Bio Card Enters Cleanly On The Right */}
                <div className={styles.heroBioPositioner}>
                  <motion.div
                    className={styles.heroBioCard}
                    style={{
                      opacity: bioOpacity,
                      x: bioX,
                      pointerEvents: bioPointerEvents,
                    }}
                  >
                    <div className={styles.heroBioGlassInner}>
                      {bioCardContent}
                    </div>
                  </motion.div>
                </div>
              </div>

              <div className={styles.heroSceneFooter}>
                <span className={styles.diamondCue} aria-hidden="true">
                  <span className={styles.diamondInner}>↓</span>
                </span>

                <div className={styles.scrollTickerBand} aria-hidden="true">
                  <motion.div
                    className={styles.scrollTickerTrack}
                    style={{ x: heroTickerX }}
                  >
                    {HERO_TICKER_COPIES.map((copyIdx) => (
                      <span key={copyIdx} className={styles.scrollTickerItem}>
                        KEEP SCROLLING · KEEP SCROLLING · STORY &amp; EXPERIENCE ·
                      </span>
                    ))}
                  </motion.div>
                </div>
              </div>
            </header>
          </div>
        </div>
      </div>
    </section>
  );
}

// ============================================================================
// SCENE 2 — SINGLE STICKY SCROLL-CHOREOGRAPHED PHOTO STAGE
// Reveals 6 photos one-by-one while scrolling (zero clutter all at once).
// Featured nature frame (8.webp) is the largest centerpiece with caption.
// ============================================================================
function ScrollPhotoStage({ shouldReduceMotion }) {
  const runwayRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: runwayRef,
    offset: ['start 82%', 'end end'],
  });
  const smooth = useSpring(scrollYProgress, {
    stiffness: 115,
    damping: 28,
    restDelta: 0.001,
  });

  // Beat 1: Largest Hero Nature Frame (8.webp)
  const advOpacity = useTransform(
    smooth,
    [0.01, 0.12, 0.28, 0.44, 0.54],
    [0, 1, 1, 0.24, 0],
  );
  const advScale = useTransform(
    smooth,
    [0.01, 0.14, 0.28, 0.54],
    [0.91, 1, 1, 0.94],
  );
  const advY = useTransform(smooth, [0.01, 0.14], [48, 0]);

  // Beat 2: Mirror Studio Square Inset (7.webp)
  const studioOpacity = useTransform(
    smooth,
    [0.25, 0.34, 0.49, 0.57],
    [0, 1, 1, 0],
  );
  const studioY = useTransform(smooth, [0.25, 0.34, 0.57], [86, 0, -40]);
  const studioRotate = useTransform(smooth, [0.25, 0.35], [-4.5, -1.8]);

  // Beat 3: Smiling Batik Cutout anchored bottom-right (4.webp)
  const smilesOpacity = useTransform(
    smooth,
    [0.36, 0.45, 0.55, 0.63],
    [0, 1, 1, 0],
  );
  const smilesY = useTransform(smooth, [0.36, 0.45, 0.63], [116, 0, 42]);

  // Beat 4: macOS Preview Window "rabi_reads.jpg" (3.webp)
  const readsOpacity = useTransform(
    smooth,
    [0.56, 0.65, 0.79, 0.87],
    [0, 1, 1, 0],
  );
  const readsY = useTransform(smooth, [0.56, 0.65, 0.87], [92, 0, -34]);
  const readsScale = useTransform(smooth, [0.56, 0.65], [0.92, 1]);

  // Beat 5: UNMUL Almamater Cutout anchored bottom-right/center (6.webp)
  const unmulOpacity = useTransform(
    smooth,
    [0.66, 0.75, 0.86, 0.93],
    [0, 1, 1, 0],
  );
  const unmulY = useTransform(smooth, [0.66, 0.75, 0.93], [122, 0, 38]);

  // Beat 6: Candid Batik Cutout anchored bottom-center (5.webp)
  const candidOpacity = useTransform(smooth, [0.80, 0.89, 1], [0, 1, 1]);
  const candidY = useTransform(smooth, [0.80, 0.89], [88, 0]);
  const candidScale = useTransform(smooth, [0.80, 0.89], [0.93, 1]);

  if (shouldReduceMotion) {
    return (
      <section
        ref={runwayRef}
        className={styles.scrollStageReduced}
        aria-label="Personal visual journal"
      >
        <div className={styles.container}>
          <div className={styles.stageTopMeta}>
            <span className={styles.figCaption}>
              FIG. 1.1 — VISUAL JOURNAL &amp; SNAPSHOTS
            </span>
          </div>

          <figure className={styles.reducedAdventureCard}>
            <div className={styles.adventureImageBox}>
              <img
                src="/about/framed/8.webp"
                srcSet={ADVENTURE_SRCSET}
                sizes={ADVENTURE_SIZES}
                alt="Rabiatul standing on a green hilltop overlooking the East Kalimantan valley"
                width={1600}
                height={900}
                loading="lazy"
                decoding="async"
                className={styles.adventureImg}
              />
              <div className={styles.adventureScrim} aria-hidden="true" />
              <figcaption className={styles.adventureWord}>
                Always chasing new adventures
              </figcaption>
            </div>
          </figure>

          <div className={styles.reducedSupportGrid}>
            <figure className={styles.reducedMiniCard}>
              <div className={styles.studioInsetBox}>
                <img
                  src="/about/framed/7.webp"
                  alt="Mirror portrait of Rabiatul wearing a tailored black blazer"
                  width={1000}
                  height={563}
                  loading="lazy"
                  decoding="async"
                  className={styles.studioInsetImg}
                />
              </div>
              <figcaption className={styles.insetTag}>01 / STUDIO</figcaption>
            </figure>

            <figure className={styles.reducedCutoutCard}>
              <img
                src="/about/framed/4.webp"
                alt="Smiling cutout portrait of Rabiatul in patterned batik"
                width={638}
                height={999}
                loading="lazy"
                decoding="async"
                className={styles.cutoutPhotoImg}
              />
              <figcaption className={styles.captionBadge}>
                [batik &amp; smiles]
              </figcaption>
            </figure>

            <figure className={styles.macWindowCard}>
              <div className={styles.macWindowHeader}>
                <div className={styles.trafficDots} aria-hidden="true">
                  <span className={styles.dotRed} />
                  <span className={styles.dotYellow} />
                  <span className={styles.dotGreen} />
                </div>
                <span className={styles.macWindowTitle}>
                  Preview — rabi_reads.jpg
                </span>
                <span className={styles.readingBadge}>reading_mode</span>
              </div>
              <div className={styles.macWindowMedia}>
                <img
                  src="/about/framed/3.webp"
                  alt="Rabiatul reading Berani Tidak Disukai"
                  width={720}
                  height={1279}
                  loading="lazy"
                  decoding="async"
                  className={styles.macWindowImg}
                />
              </div>
            </figure>

            <figure className={styles.reducedCutoutCard}>
              <img
                src="/about/framed/6.webp"
                alt="Cutout of Rabiatul wearing Mulawarman University yellow almamater jacket"
                width={740}
                height={1116}
                loading="lazy"
                decoding="async"
                className={styles.cutoutPhotoImg}
              />
              <figcaption className={styles.viewfinderTagStrip}>
                [ UNMUL · INFO. SYSTEMS ]
              </figcaption>
            </figure>

            <figure className={styles.reducedCutoutCard}>
              <img
                src="/about/framed/5.webp"
                alt="Candid cutout portrait of Rabiatul in black hijab and batik"
                width={1080}
                height={607}
                loading="lazy"
                decoding="async"
                className={styles.cutoutPhotoImg}
              />
              <figcaption className={styles.captionPillMint}>
                [curious &amp; caffeinated]
              </figcaption>
            </figure>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section
      ref={runwayRef}
      className={styles.scrollStageRunway}
      aria-label="Personal visual journal"
    >
      <div className={styles.scrollStageSticky}>
        <div className={styles.container}>
          <div className={styles.stageTopMeta}>
            <span className={styles.figCaption}>
              FIG. 1.1 — VISUAL JOURNAL
            </span>

            <div className={styles.beatIndicatorBar} aria-hidden="true">
              {SCROLL_BEAT_RANGES.map((beat) => (
                <ScrollBeatPip
                  key={beat.id}
                  progress={smooth}
                  start={beat.peakStart}
                  end={beat.peakEnd}
                />
              ))}
            </div>
          </div>
        </div>

        <div className={styles.stageViewportCanvas}>
          {/* Beat 1: Largest Hero Nature Photo (8.webp) */}
          <motion.figure
            className={styles.beatAdventureLayer}
            style={{
              opacity: advOpacity,
              scale: advScale,
              y: advY,
            }}
          >
            <div className={styles.adventureImageBox}>
              <img
                src="/about/framed/8.webp"
                srcSet={ADVENTURE_SRCSET}
                sizes={ADVENTURE_SIZES}
                alt="Rabiatul standing on a green hilltop overlooking the East Kalimantan valley"
                width={1600}
                height={900}
                loading="lazy"
                decoding="async"
                className={styles.adventureImg}
              />
              <div className={styles.adventureScrim} aria-hidden="true" />
              <figcaption className={styles.adventureWord}>
                Always chasing new adventures
              </figcaption>
            </div>
          </motion.figure>

          {/* Beat 2: Floating Studio Square Mirror Portrait (7.webp) */}
          <motion.figure
            className={styles.beatStudioLayer}
            style={{
              opacity: studioOpacity,
              y: studioY,
              rotate: studioRotate,
            }}
          >
            <div className={styles.studioInsetBox}>
              <img
                src="/about/framed/7.webp"
                alt="Mirror portrait of Rabiatul wearing a tailored black blazer"
                width={1000}
                height={563}
                loading="lazy"
                decoding="async"
                className={styles.studioInsetImg}
              />
            </div>
            <figcaption className={styles.insetTag}>01 / STUDIO</figcaption>
          </motion.figure>

          {/* Beat 3: Smiling Batik Cutout anchored flush at bottom-right (4.webp) */}
          <motion.figure
            className={styles.beatSmilesLayer}
            style={{
              opacity: smilesOpacity,
              y: smilesY,
            }}
          >
            <div className={styles.stickerGlowBackdrop} aria-hidden="true" />
            <div className={styles.batikCutoutBox}>
              <img
                src="/about/framed/4.webp"
                alt="Smiling cutout portrait of Rabiatul in patterned batik"
                width={638}
                height={999}
                loading="lazy"
                decoding="async"
                className={styles.cutoutPhotoImg}
              />
            </div>
            <figcaption className={styles.floatingSmileBadge}>
              [batik &amp; smiles]
            </figcaption>
          </motion.figure>

          {/* Beat 4: Authentic macOS Preview Window "rabi_reads.jpg" (3.webp) */}
          <motion.figure
            className={styles.beatReadsLayer}
            style={{
              opacity: readsOpacity,
              y: readsY,
              scale: readsScale,
            }}
          >
            <div className={styles.macWindowCard}>
              <div className={styles.macWindowHeader}>
                <div className={styles.trafficDots} aria-hidden="true">
                  <span className={styles.dotRed} />
                  <span className={styles.dotYellow} />
                  <span className={styles.dotGreen} />
                </div>
                <span className={styles.macWindowTitle}>
                  Preview — rabi_reads.jpg
                </span>
                <span className={styles.readingBadge}>reading_mode</span>
              </div>

              <div className={styles.macWindowMedia}>
                <img
                  src="/about/framed/3.webp"
                  alt="Rabiatul reading Berani Tidak Disukai"
                  width={720}
                  height={1279}
                  loading="lazy"
                  decoding="async"
                  className={styles.macWindowImg}
                />
                <span className={styles.macSpinnerChip} aria-hidden="true">
                  <span className={styles.macSpinnerWheel} />
                </span>
              </div>
            </div>
          </motion.figure>

          {/* Beat 5: UNMUL Yellow Almamater Cutout anchored flush at bottom (6.webp) */}
          <motion.figure
            className={styles.beatUnmulLayer}
            style={{
              opacity: unmulOpacity,
              y: unmulY,
            }}
          >
            <figcaption className={styles.viewfinderTagStrip}>
              [ UNMUL · INFO. SYSTEMS ]
            </figcaption>
            <div className={styles.unmulCutoutBox}>
              <img
                src="/about/framed/6.webp"
                alt="Cutout of Rabiatul wearing Mulawarman University yellow almamater jacket"
                width={740}
                height={1116}
                loading="lazy"
                decoding="async"
                className={styles.cutoutPhotoImg}
              />
            </div>
          </motion.figure>

          {/* Beat 6: Candid Batik Cutout anchored flush at bottom-center (5.webp) */}
          <motion.figure
            className={styles.beatCandidLayer}
            style={{
              opacity: candidOpacity,
              y: candidY,
              scale: candidScale,
            }}
          >
            <div className={styles.pastelPinkSkyHalo} aria-hidden="true" />
            <figcaption className={styles.captionPillMint}>
              [curious &amp; caffeinated]
            </figcaption>
            <div className={styles.candidCutoutBox}>
              <img
                src="/about/framed/5.webp"
                alt="Candid cutout portrait of Rabiatul in black hijab and batik"
                width={1080}
                height={607}
                loading="lazy"
                decoding="async"
                className={styles.cutoutPhotoImg}
              />
            </div>
          </motion.figure>
        </div>
      </div>
    </section>
  );
}

function ScrollBeatPip({ progress, start, end }) {
  const inStart = Math.max(0, start - 0.04);
  const outEnd = Math.min(1, end + 0.04);
  const scale = useTransform(
    progress,
    [inStart, start, end, outEnd],
    [1, 1.5, 1.5, 1],
  );
  const opacity = useTransform(
    progress,
    [inStart, start, end, outEnd],
    [0.28, 1, 1, 0.28],
  );

  return <motion.span className={styles.beatPip} style={{ scale, opacity }} />;
}

function SignatureStroke({ d, index, total, progress, shouldReduceMotion }) {
  const start = (index / total) * 0.56;
  const end = Math.min(0.92, start + 0.34);
  const pathLength = useTransform(progress, [start, end], [0, 1]);

  return (
    <motion.path
      d={d}
      stroke="currentColor"
      strokeWidth="3.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      style={{ pathLength: shouldReduceMotion ? 1 : pathLength }}
    />
  );
}
