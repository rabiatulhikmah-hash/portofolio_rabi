import { useCallback, useEffect, useId, useLayoutEffect, useRef, useState } from 'react';
import { AnimatePresence, LayoutGroup, motion, useReducedMotion } from 'framer-motion';
import { projects } from '../../data/projects';
import Icon from '../Icon/Icon';
import styles from './Projects.module.css';

const BURST_HOLD_MS = 1350;
const ARRANGE_STEP_MS = 380;
const ARRANGE_ROW_GAP_MS = 520;
const ARRANGING_FINISH_MS = 900;
const GRID_MARQUEE_DELAY_MS = 260;
const ROW_TOP = projects.slice(0, 4);
const ROW_BOTTOM = projects.slice(4, 8);
const CLONE_PASSES = [1, 2];
const TILE_SIZES = '(max-width: 680px) 72vw, (max-width: 1040px) 42vw, 390px';
const FOLDER_SIZES = '(max-width: 680px) 34vw, 180px';
const GALLERY_SIZES = '(max-width: 860px) 92vw, 62vw';

function getMockupSrcSet(src) {
  return src?.endsWith('.webp')
    ? `${src.replace(/\.webp$/i, '-sm.webp')} 800w, ${src} 1600w`
    : undefined;
}

const BURST_SCATTER = [
  { dx: -0.34, dy: -0.28, rz: -14, ry: 18, rx: 8, s: 0.64, z: 34 },
  { dx: -0.09, dy: -0.33, rz: 6, ry: -12, rx: 10, s: 0.68, z: 38 },
  { dx: 0.28, dy: -0.26, rz: 15, ry: -20, rx: 6, s: 0.62, z: 32 },
  { dx: 0.36, dy: 0.06, rz: -9, ry: -22, rx: -6, s: 0.58, z: 29 },
  { dx: -0.36, dy: 0.08, rz: 11, ry: 22, rx: -5, s: 0.6, z: 30 },
  { dx: -0.15, dy: 0.28, rz: -12, ry: 14, rx: -9, s: 0.66, z: 36 },
  { dx: 0.12, dy: 0.3, rz: 8, ry: -15, rx: -8, s: 0.63, z: 33 },
  { dx: 0.03, dy: -0.02, rz: -5, ry: 8, rx: 4, s: 0.72, z: 40 },
];

function getBurstPose(index, deckWidth, deckHeight, tier) {
  const b = BURST_SCATTER[index % BURST_SCATTER.length];
  const spreadX = Math.min(
    deckWidth * (tier === 'mobile' ? 0.62 : tier === 'tablet' ? 0.8 : 0.88),
    tier === 'mobile' ? 210 : tier === 'tablet' ? 620 : 1080,
  );
  const spreadY = Math.min(
    deckHeight * (tier === 'mobile' ? 0.72 : tier === 'tablet' ? 0.74 : 0.78),
    tier === 'mobile' ? 220 : tier === 'tablet' ? 420 : 480,
  );
  const scaleMult = tier === 'mobile' ? 0.86 : tier === 'tablet' ? 1.02 : 1;

  return {
    x: b.dx * spreadX,
    y: b.dy * spreadY,
    rotateX: b.rx,
    rotateY: b.ry,
    rotateZ: b.rz,
    scale: b.s * scaleMult,
    zIndex: b.z,
  };
}

const GALLERY_SLIDE_VARIANTS = {
  enter: (dir) => ({
    x: dir > 0 ? 72 : dir < 0 ? -72 : 0,
    opacity: 0,
    scale: dir === 0 ? 0.97 : 1,
  }),
  center: {
    x: 0,
    opacity: 1,
    scale: 1,
  },
  exit: (dir) => ({
    x: dir > 0 ? -72 : dir < 0 ? 72 : 0,
    opacity: 0,
    scale: dir === 0 ? 0.97 : 1,
  }),
};

const FOLDER_PEEK_POSES = [
  { x: -64, y: -22, rotate: -11, scale: 0.94, zIndex: 12, hoverX: -78, hoverY: -44, hoverRotate: -15 },
  { x: -16, y: -38, rotate: -3, scale: 1.0, zIndex: 14, hoverX: -20, hoverY: -66, hoverRotate: -5 },
  { x: 42, y: -28, rotate: 7, scale: 0.96, zIndex: 13, hoverX: 54, hoverY: -54, hoverRotate: 10 },
  { x: 74, y: -12, rotate: 14, scale: 0.9, zIndex: 11, hoverX: 90, hoverY: -34, hoverRotate: 18 },
  { x: -42, y: 18, rotate: -6, scale: 0.84, zIndex: 8, hoverX: -48, hoverY: 4, hoverRotate: -8 },
  { x: -12, y: 24, rotate: -1, scale: 0.84, zIndex: 7, hoverX: -14, hoverY: 8, hoverRotate: -2 },
  { x: 20, y: 22, rotate: 4, scale: 0.84, zIndex: 6, hoverX: 24, hoverY: 6, hoverRotate: 6 },
  { x: 46, y: 26, rotate: 9, scale: 0.82, zIndex: 5, hoverX: 52, hoverY: 12, hoverRotate: 11 },
];

function getLayoutTier() {
  if (typeof window === 'undefined') return 'desktop';
  if (window.innerWidth <= 680) return 'mobile';
  if (window.innerWidth <= 1040) return 'tablet';
  return 'desktop';
}

export default function Projects() {
  const [stage, setStage] = useState('folder');
  const [placedCount, setPlacedCount] = useState(0);
  const [gridSettled, setGridSettled] = useState(false);
  const [deckMetrics, setDeckMetrics] = useState(null);
  const [folderHovered, setFolderHovered] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [liveStatus, setLiveStatus] = useState('');
  const [galleryState, setGalleryState] = useState({ index: null, direction: 0 });
  const [layoutTier, setLayoutTier] = useState(getLayoutTier);
  const deckRef = useRef(null);
  const slotRefs = useRef([]);
  const shouldReduceMotion = useReducedMotion();

  const total = projects.length;
  const isModalOpen = galleryState.index !== null;
  const marqueePaused =
    Boolean(shouldReduceMotion) ||
    stage !== 'grid' ||
    !gridSettled ||
    isPaused ||
    isModalOpen;

  const hoverActive = folderHovered && !shouldReduceMotion;
  const isAnimatingDeck = stage === 'burst' || stage === 'arranging';

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return undefined;
    const mqMobile = window.matchMedia('(max-width: 680px)');
    const mqTablet = window.matchMedia('(max-width: 1040px)');
    const update = () => {
      if (mqMobile.matches) setLayoutTier('mobile');
      else if (mqTablet.matches) setLayoutTier('tablet');
      else setLayoutTier('desktop');
    };
    update();
    mqMobile.addEventListener('change', update);
    mqTablet.addEventListener('change', update);
    return () => {
      mqMobile.removeEventListener('change', update);
      mqTablet.removeEventListener('change', update);
    };
  }, []);

  useLayoutEffect(() => {
    if (!isAnimatingDeck) return undefined;

    const measure = () => {
      const deckEl = deckRef.current;
      if (!deckEl) return;
      const deckRect = deckEl.getBoundingClientRect();
      if (deckRect.width <= 0) return;

      const slots = [];
      for (let i = 0; i < total; i += 1) {
        const slotEl = slotRefs.current[i];
        if (!slotEl) return;
        const r = slotEl.getBoundingClientRect();
        slots.push({
          x: r.left - deckRect.left,
          y: r.top - deckRect.top,
          width: r.width,
          height: r.height,
        });
      }

      setDeckMetrics({
        width: deckRect.width,
        height: deckRect.height,
        slots,
      });
    };

    measure();
    window.addEventListener('resize', measure);
    return () => window.removeEventListener('resize', measure);
  }, [isAnimatingDeck, layoutTier, total]);

  useEffect(() => {
    if (stage !== 'burst') return undefined;
    const timer = setTimeout(() => {
      setStage('arranging');
      setPlacedCount(1);
      setLiveStatus('Arranging 8 selected works into 2 rows.');
    }, BURST_HOLD_MS);
    return () => clearTimeout(timer);
  }, [stage]);

  useEffect(() => {
    if (stage !== 'arranging') return undefined;
    if (placedCount < total) {
      const delay = placedCount === 4 ? ARRANGE_ROW_GAP_MS : ARRANGE_STEP_MS;
      const timer = setTimeout(() => {
        setPlacedCount((c) => Math.min(total, c + 1));
      }, delay);
      return () => clearTimeout(timer);
    }

    const finishTimer = setTimeout(() => {
      setStage('grid');
      setLiveStatus('Showing 8 selected works in 2-row gallery.');
    }, ARRANGING_FINISH_MS);
    return () => clearTimeout(finishTimer);
  }, [stage, placedCount, total]);

  useEffect(() => {
    if (stage !== 'grid' || gridSettled || shouldReduceMotion) return undefined;
    const timer = setTimeout(() => {
      setGridSettled(true);
    }, GRID_MARQUEE_DELAY_MS);
    return () => clearTimeout(timer);
  }, [stage, gridSettled, shouldReduceMotion]);

  const handleOpenFolder = () => {
    setFolderHovered(false);
    setGridSettled(false);
    setDeckMetrics(null);
    if (shouldReduceMotion) {
      setPlacedCount(total);
      setStage('grid');
      setLiveStatus('Opened projects folder. Showing 8 selected works.');
      return;
    }
    setPlacedCount(0);
    setStage('burst');
    setLiveStatus('Opening folder and scattering 8 selected works.');
  };

  const handleSkipToGrid = () => {
    setGridSettled(false);
    setPlacedCount(total);
    setStage('grid');
    setLiveStatus('Showing 8 selected works in 2-row gallery.');
  };

  const handlePackFolder = () => {
    setGridSettled(false);
    setIsPaused(false);
    setPlacedCount(0);
    setDeckMetrics(null);
    setStage('folder');
    setLiveStatus('Packed selected works back into folder.');
  };

  const stageStatusCaption =
    stage === 'folder'
      ? `0${total} PROJECTS · CLICK FOLDER TO UNPACK`
      : stage === 'burst'
        ? `BURSTING 0${total} WORKS · ABSTRACT SCATTER`
        : stage === 'arranging'
          ? `ARRANGING ${String(placedCount).padStart(2, '0')} / 0${total} · BUILDING 2 ROWS`
          : `0${total} WORKS · CLICK ANY IMAGE FOR GALLERY`;

  const stageSubCaption =
    stage === 'folder'
      ? 'CLICK THE CLAY FOLDER TO UNPACK 08 SELECTED WORKS'
      : stage === 'burst'
        ? 'SCATTERING FROM FOLDER · CLICK ANY CARD TO SKIP'
        : stage === 'arranging'
          ? 'ARRANGING CARDS STEP-BY-STEP INTO 2-ROW SHOWCASE'
          : 'CLICK ANY MOCKUP TILE TO PAUSE & OPEN FULLSCREEN EXHIBITION GALLERY';

  const renderShowcaseRow = (rowItems, baseOffset, isBottomRow) => {
    if (shouldReduceMotion) {
      return (
        <div
          className={styles.staticRowScroller}
          role="region"
          aria-label={
            isBottomRow ? 'Selected works row 2' : 'Selected works row 1'
          }
          tabIndex={0}
        >
          {rowItems.map((project, idx) => {
            const globalIndex = baseOffset + idx;
            return (
              <button
                key={project.id}
                type="button"
                className={styles.showcaseTile}
                onClick={() =>
                  setGalleryState({ index: globalIndex, direction: 0 })
                }
                aria-label={`Open ${project.name} fullscreen gallery`}
                data-cursor-pill="VIEW PROJECT"
              >
                <span className={styles.tileLensFrame}>
                  <img
                    src={project.image}
                    srcSet={getMockupSrcSet(project.image)}
                    sizes={TILE_SIZES}
                    alt={project.name}
                    width={1600}
                    height={1000}
                    draggable={false}
                    loading="lazy"
                    decoding="async"
                    className={styles.tileImg}
                  />
                </span>
                <span className={styles.tileHoverTag} aria-hidden="true">
                  {project.indexLabel} · {project.name} ↗
                </span>
              </button>
            );
          })}
        </div>
      );
    }

    return (
      <div
        className={`${styles.marqueeRow} ${
          isBottomRow ? styles.marqueeRowBottom : styles.marqueeRowTop
        }`}
      >
        <div
          className={`${styles.marqueeTrack} ${
            isBottomRow ? styles.marqueeTrackBottom : styles.marqueeTrackTop
          } ${stage === 'grid' && gridSettled ? styles.marqueeTrackRunning : ''} ${
            marqueePaused ? styles.marqueeTrackPaused : ''
          }`}
        >
          <div className={styles.marqueeGroup}>
            {rowItems.map((project, idx) => {
              const globalIndex = baseOffset + idx;

              if (isAnimatingDeck) {
                const isSlotFilled = globalIndex < placedCount;
                return (
                  <div
                    key={`slot-${project.id}`}
                    ref={(el) => {
                      slotRefs.current[globalIndex] = el;
                    }}
                    className={styles.showcaseTilePlaceholder}
                    aria-hidden="true"
                  >
                    <div
                      className={`${styles.slotGuide} ${
                        stage !== 'arranging' || isSlotFilled
                          ? styles.slotGuideHidden
                          : ''
                      }`}
                    />
                  </div>
                );
              }

              return (
                <button
                  key={project.id}
                  type="button"
                  className={styles.showcaseTile}
                  onClick={() =>
                    setGalleryState({ index: globalIndex, direction: 0 })
                  }
                  aria-label={`Open ${project.name} fullscreen gallery`}
                  data-cursor-pill="VIEW PROJECT"
                >
                  <span className={styles.tileLensFrame}>
                    <img
                      src={project.image}
                      srcSet={getMockupSrcSet(project.image)}
                      sizes={TILE_SIZES}
                      alt={project.name}
                      width={1600}
                      height={1000}
                      draggable={false}
                      loading="lazy"
                      decoding="async"
                      className={styles.tileImg}
                    />
                  </span>
                  <span className={styles.tileHoverTag} aria-hidden="true">
                    {project.indexLabel} · {project.name} ↗
                  </span>
                </button>
              );
            })}
          </div>

          {stage === 'grid' &&
            CLONE_PASSES.map((pass) => (
              <motion.div
                key={`clone-${isBottomRow ? 'bottom' : 'top'}-${pass}`}
                className={styles.marqueeGroup}
                aria-hidden="true"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.2 }}
              >
                {rowItems.map((project, idx) => {
                  const globalIndex = baseOffset + idx;
                  return (
                    <button
                      key={`${project.id}-clone-${pass}`}
                      type="button"
                      tabIndex={-1}
                      className={styles.showcaseTile}
                      onClick={() =>
                        setGalleryState({ index: globalIndex, direction: 0 })
                      }
                      data-cursor-pill="VIEW PROJECT"
                    >
                      <span className={styles.tileLensFrame}>
                        <img
                          src={project.image}
                          srcSet={getMockupSrcSet(project.image)}
                          sizes={TILE_SIZES}
                          alt=""
                          width={1600}
                          height={1000}
                          draggable={false}
                          loading="lazy"
                          decoding="async"
                          className={styles.tileImg}
                        />
                      </span>
                      <span className={styles.tileHoverTag}>
                        {project.indexLabel} · {project.name} ↗
                      </span>
                    </button>
                  );
                })}
              </motion.div>
            ))}
        </div>
      </div>
    );
  };

  return (
    <section id="projects" className={styles.projects}>
      <div className={styles.container}>
        <div className={styles.sectionBar}>
          <span className={styles.figCaption}>FIG. 04 — SELECTED WORKS</span>
          <span className={styles.figCaption}>{stageStatusCaption}</span>
        </div>

        <div className={styles.karolTitleStage}>
          <h2 className={styles.karolPrimaryHeading}>selected works</h2>
          <span className={styles.karolGhostHeading} aria-hidden="true">
            project exhibition
          </span>
          <span className={styles.karolSubCaption}>{stageSubCaption}</span>
        </div>
      </div>

      <LayoutGroup id="projects-folder-dock">
        {stage === 'folder' && (
          <div className={styles.container}>
            <div className={styles.folderStage}>
              <motion.button
                type="button"
                layoutId="projects-clay-folder"
                style={{ borderRadius: 28 }}
                className={styles.folderTrigger}
                onClick={handleOpenFolder}
                onPointerEnter={() => setFolderHovered(true)}
                onPointerLeave={() => setFolderHovered(false)}
                onFocus={() => setFolderHovered(true)}
                onBlur={() => setFolderHovered(false)}
                whileHover={shouldReduceMotion ? undefined : { y: -6 }}
                whileTap={shouldReduceMotion ? undefined : { scale: 0.98 }}
                transition={
                  shouldReduceMotion
                    ? { duration: 0.16 }
                    : {
                        layout: {
                          type: 'spring',
                          stiffness: 135,
                          damping: 22,
                          mass: 0.92,
                        },
                      }
                }
                aria-label="Open Selected Works folder containing 8 projects"
                data-cursor-pill="OPEN FOLDER"
              >
              <span className={styles.folderBack} aria-hidden="true">
                <span className={styles.folderTab} />
              </span>

              <span className={styles.folderCardsPocket} aria-hidden="true">
                {projects.map((project, index) => {
                  const pose =
                    FOLDER_PEEK_POSES[index] || FOLDER_PEEK_POSES[0];
                  const peekXScale = layoutTier === 'mobile' ? 0.72 : 1;
                  return (
                    <motion.div
                      key={project.id}
                      className={styles.folderMiniCard}
                      style={{
                        zIndex: pose.zIndex,
                        borderRadius: 16,
                      }}
                      animate={{
                        x: (hoverActive ? pose.hoverX : pose.x) * peekXScale,
                        y: hoverActive ? pose.hoverY : pose.y,
                        rotate: hoverActive ? pose.hoverRotate : pose.rotate,
                        scale: pose.scale,
                      }}
                      transition={
                        shouldReduceMotion
                          ? { duration: 0.16 }
                          : {
                              type: 'spring',
                              stiffness: 250,
                              damping: 24,
                              mass: 0.78,
                            }
                      }
                    >
                      <img
                        src={project.image}
                        srcSet={getMockupSrcSet(project.image)}
                        sizes={FOLDER_SIZES}
                        alt=""
                        width={1600}
                        height={1000}
                        draggable={false}
                        loading="lazy"
                        decoding="async"
                        className={styles.plateImg}
                      />
                    </motion.div>
                  );
                })}
              </span>

                <motion.span
                  className={styles.folderFront}
                  aria-hidden="true"
                  style={{ transformPerspective: 900, transformOrigin: 'bottom center' }}
                  animate={{
                    rotateX: hoverActive ? -11 : 0,
                    y: hoverActive ? 4 : 0,
                  }}
                  transition={{ type: 'spring', stiffness: 260, damping: 24 }}
                >
                  <span className={styles.folderBadge}>
                    <span className={styles.folderBadgeDot} />
                    <span>08 WORKS</span>
                  </span>

                  <span className={styles.folderStampWrap}>
                    <span className={styles.folderStamp}>
                      <span className={styles.folderStampSky} />
                      <span className={styles.folderStampSun} />
                      <span className={styles.folderStampCode}>RH · &apos;26</span>
                    </span>
                    <svg
                      className={styles.folderPaperclip}
                      viewBox="0 0 32 64"
                      fill="none"
                      aria-hidden="true"
                    >
                      <path
                        d="M11 22V44C11 49.5228 15.4772 54 21 54C26.5228 54 31 49.5228 31 44V15C31 7.8203 25.1797 2 18 2C10.8203 2 5 7.8203 5 15V41C5 44.3137 7.68629 47 11 47C14.3137 47 17 44.3137 17 41V16"
                        stroke="currentColor"
                        strokeWidth="2.6"
                        strokeLinecap="round"
                      />
                    </svg>
                  </span>

                  <span className={styles.folderFrontBottom}>
                    <span className={styles.folderBubbleRow}>
                      <span className={`${styles.folderBubble} ${styles.bubbleSky}`}>
                        <Icon name="code-2" size={14} />
                      </span>
                      <span className={`${styles.folderBubble} ${styles.bubbleYellow}`}>
                        <Icon name="sparkles" size={14} />
                      </span>
                      <span className={`${styles.folderBubble} ${styles.bubblePink}`}>
                        <Icon name="palette" size={14} />
                      </span>
                    </span>

                    <span className={styles.folderOpenPill}>
                      <span>OPEN</span>
                      <span>↗</span>
                    </span>
                  </span>
                </motion.span>
              </motion.button>

              <p className={styles.folderHint}>
                CLICK TO OPEN · 08 SELECTED WORKS INSIDE
              </p>
            </div>
          </div>
        )}

        {stage !== 'folder' && (
          <div className={styles.showcaseStage}>
            <div
              ref={deckRef}
              className={`${styles.marqueeMask} ${
                stage === 'grid' && gridSettled ? styles.marqueeMaskActive : ''
              }`}
            >
              {isAnimatingDeck && (
                <div className={styles.recedingFolderAnchor} aria-hidden="true">
                  <motion.div
                    layoutId="projects-clay-folder"
                    className={styles.recedingFolder}
                    style={{ borderRadius: 18, transformPerspective: 900 }}
                    initial={false}
                    animate={{
                      scale: 1,
                      rotateX: 12,
                      opacity: stage === 'burst' ? 0.72 : 0.48,
                      y: stage === 'burst' ? 18 : 54,
                    }}
                    transition={{
                      layout: {
                        type: 'spring',
                        stiffness: 105,
                        damping: 20,
                        mass: 1.05,
                      },
                      opacity: { duration: 0.45 },
                      y: { type: 'spring', stiffness: 90, damping: 18 },
                    }}
                  >
                    <span className={styles.miniFolderBack}>
                      <span className={styles.miniFolderTab} />
                    </span>
                    <span className={styles.miniFolderFront}>
                      <span className={styles.miniFolderDot} />
                      <span className={styles.miniFolderStamp} />
                    </span>
                  </motion.div>
                </div>
              )}

              <div className={styles.showcaseRowsWrap}>
                {renderShowcaseRow(ROW_TOP, 0, false)}
                {renderShowcaseRow(ROW_BOTTOM, 4, true)}
              </div>

              {isAnimatingDeck && deckMetrics && (
                <div
                  className={styles.deckStage}
                  role="region"
                  aria-label="Scattering and arranging 8 selected works into 2 rows"
                >
                  {projects.map((project, index) => {
                    const slot = deckMetrics.slots[index];
                    if (!slot) return null;

                    const burstPose = getBurstPose(
                      index,
                      deckMetrics.width,
                      deckMetrics.height,
                      layoutTier,
                    );
                    const peekPose =
                      FOLDER_PEEK_POSES[index] || FOLDER_PEEK_POSES[0];
                    const isPlaced = stage === 'arranging' && index < placedCount;
                    const isJustLaunched =
                      stage === 'arranging' && index === placedCount - 1;
                    const centerX = deckMetrics.width / 2 - slot.width / 2;
                    const centerY = deckMetrics.height / 2 - slot.height / 2;

                    const targetAnimate = isPlaced
                      ? {
                          x: slot.x,
                          y: slot.y,
                          scale: 1,
                          rotateX: 0,
                          rotateY: 0,
                          rotateZ: 0,
                          opacity: 1,
                        }
                      : {
                          x: centerX + burstPose.x,
                          y: centerY + burstPose.y,
                          scale: burstPose.scale,
                          rotateX: burstPose.rotateX,
                          rotateY: burstPose.rotateY,
                          rotateZ: burstPose.rotateZ,
                          opacity: 1,
                        };

                    const cardTransition = isPlaced
                      ? {
                          type: 'spring',
                          stiffness: 88,
                          damping: 18,
                          mass: 1.05,
                        }
                      : {
                          type: 'spring',
                          stiffness: 76,
                          damping: 14,
                          mass: 1.05,
                          delay: stage === 'burst' ? index * 0.032 : 0,
                        };

                    return (
                      <motion.button
                        key={project.id}
                        type="button"
                        className={styles.deckCard}
                        style={{
                          width: slot.width,
                          height: slot.height,
                          zIndex: isJustLaunched
                            ? 48
                            : isPlaced
                              ? 12 + index
                              : burstPose.zIndex,
                          transformPerspective: 1400,
                        }}
                        initial={{
                          x: centerX + peekPose.x * 0.35,
                          y: centerY + peekPose.y * 0.35,
                          scale: 0.32,
                          rotateX: 0,
                          rotateY: 0,
                          rotateZ: peekPose.rotate * 0.6,
                          opacity: 0.35,
                        }}
                        animate={targetAnimate}
                        transition={cardTransition}
                        onClick={handleSkipToGrid}
                        aria-label={`${project.name} — click to skip to 2-row gallery`}
                        data-cursor-pill="VIEW GRID"
                      >
                        <span className={styles.tileLensFrame}>
                          <img
                            src={project.image}
                            srcSet={getMockupSrcSet(project.image)}
                            sizes={TILE_SIZES}
                            alt={project.name}
                            width={1600}
                            height={1000}
                            draggable={false}
                            loading="lazy"
                            decoding="async"
                            className={styles.tileImg}
                          />
                        </span>
                      </motion.button>
                    );
                  })}
                </div>
              )}
            </div>

            <div className={styles.container}>
              <div className={styles.showcaseDock}>
                {stage === 'grid' ? (
                  <div className={styles.showcaseControlTray}>
                    {!shouldReduceMotion && (
                      <button
                        type="button"
                        className={styles.dockIconPauseBtn}
                        onClick={() => setIsPaused((p) => !p)}
                        aria-label={
                          isPaused
                            ? 'Continue project showcase motion'
                            : 'Pause project showcase motion'
                        }
                        title={isPaused ? 'Continue' : 'Pause'}
                      >
                        <Icon
                          name={isPaused ? 'play' : 'pause'}
                          size={18}
                          strokeWidth={2.4}
                          fill="currentColor"
                          aria-hidden="true"
                        />
                      </button>
                    )}

                    <motion.button
                      type="button"
                      layoutId="projects-clay-folder"
                      className={styles.miniFolderBtn}
                      style={{ borderRadius: 12 }}
                      onClick={handlePackFolder}
                      whileHover={
                        shouldReduceMotion ? undefined : { y: -3, scale: 1.06 }
                      }
                      whileTap={
                        shouldReduceMotion ? undefined : { scale: 0.95 }
                      }
                      transition={
                        shouldReduceMotion
                          ? { duration: 0.16 }
                          : {
                              layout: {
                                type: 'spring',
                                stiffness: 135,
                                damping: 22,
                                mass: 0.94,
                              },
                            }
                      }
                      aria-label="Pack projects back into folder"
                      title="Pack folder"
                      data-cursor-pill="PACK FOLDER"
                    >
                      <span className={styles.miniFolderBack} aria-hidden="true">
                        <span className={styles.miniFolderTab} />
                      </span>
                      <span className={styles.miniFolderPeekA} aria-hidden="true" />
                      <span className={styles.miniFolderPeekB} aria-hidden="true" />
                      <span className={styles.miniFolderFront} aria-hidden="true">
                        <span className={styles.miniFolderDot} />
                        <span className={styles.miniFolderStamp} />
                      </span>
                    </motion.button>
                  </div>
                ) : (
                  <button
                    type="button"
                    className={styles.arrangeProgressPill}
                    onClick={handleSkipToGrid}
                  >
                    <span>
                      {stage === 'burst'
                        ? `MELEDAK · MEMBUKA 0${total} KARYA…`
                        : `MENYUSUN ${String(placedCount).padStart(2, '0')} / 0${total}`}
                    </span>
                    <span className={styles.arrangeProgressTrack} aria-hidden="true">
                      <span
                        className={styles.arrangeProgressFill}
                        style={{
                          transform: `scaleX(${
                            stage === 'burst'
                              ? 0.14
                              : 0.14 + (placedCount / total) * 0.86
                          })`,
                        }}
                      />
                    </span>
                    <span aria-hidden="true">SKIP →</span>
                  </button>
                )}
              </div>
            </div>
          </div>
        )}
      </LayoutGroup>

      <p className={styles.srOnly} role="status" aria-live="polite">
        {liveStatus}
      </p>

      <ExhibitionGalleryDialog
        items={projects}
        activeIndex={galleryState.index}
        direction={galleryState.direction}
        onSelect={(nextIndex, nextDirection) =>
          setGalleryState({ index: nextIndex, direction: nextDirection })
        }
        onClose={() => setGalleryState({ index: null, direction: 0 })}
      />
    </section>
  );
}

function ExhibitionGalleryDialog({
  items,
  activeIndex,
  direction,
  onSelect,
  onClose,
}) {
  const dialogRef = useRef(null);
  const dialogTitleId = useId();
  const shouldReduceMotion = useReducedMotion();
  const [liveStatus, setLiveStatus] = useState('');

  const isOpen =
    activeIndex !== null && activeIndex >= 0 && activeIndex < items.length;
  const activeProject = isOpen ? items[activeIndex] : null;
  const prevItem = isOpen
    ? items[(activeIndex - 1 + items.length) % items.length]
    : null;
  const nextItem = isOpen ? items[(activeIndex + 1) % items.length] : null;

  const goToIndex = useCallback(
    (nextIdx, nextDir) => {
      if (nextIdx === activeIndex) return;
      const target = items[nextIdx];
      setLiveStatus(`Slide ${nextIdx + 1} of ${items.length}: ${target.name}`);
      onSelect(nextIdx, nextDir);
    },
    [activeIndex, items, onSelect],
  );

  const paginate = useCallback(
    (delta) => {
      if (activeIndex === null) return;
      const nextIndex = (activeIndex + delta + items.length) % items.length;
      goToIndex(nextIndex, delta);
    },
    [activeIndex, items.length, goToIndex],
  );

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (isOpen) {
      if (!dialog.open) {
        setLiveStatus('');
        dialog.showModal();
      }
    } else if (dialog.open) {
      dialog.close();
    }
  }, [isOpen]);

  // Progressive fallback for browsers without native <dialog closedby="any">
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog || 'closedBy' in HTMLDialogElement.prototype) return undefined;

    const outside = (e) => {
      const r = dialog.getBoundingClientRect();
      return (
        e.clientX < r.left ||
        e.clientX > r.right ||
        e.clientY < r.top ||
        e.clientY > r.bottom
      );
    };

    let pressedOutside = false;
    const onPointerDown = (e) => {
      pressedOutside = outside(e);
    };
    const onPointerUp = (e) => {
      if (pressedOutside && outside(e)) dialog.close();
      pressedOutside = false;
    };

    dialog.addEventListener('pointerdown', onPointerDown);
    dialog.addEventListener('pointerup', onPointerUp);
    return () => {
      dialog.removeEventListener('pointerdown', onPointerDown);
      dialog.removeEventListener('pointerup', onPointerUp);
    };
  }, []);

  const handleKeyDown = (e) => {
    if (!isOpen) return;
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      paginate(1);
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      paginate(-1);
    }
  };

  const handleDragEnd = (_event, info) => {
    if (shouldReduceMotion) return;
    if (info.offset.x < -60 || info.velocity.x < -420) {
      paginate(1);
    } else if (info.offset.x > 60 || info.velocity.x > 420) {
      paginate(-1);
    }
  };

  return (
    <dialog
      ref={dialogRef}
      closedby="any"
      aria-labelledby={dialogTitleId}
      onClose={onClose}
      onKeyDown={handleKeyDown}
      className={styles.galleryDialog}
    >
      {activeProject && prevItem && nextItem && (
        <>
          <header className={styles.galleryTopBar}>
            <span className={styles.galleryEyebrow}>
              EXHIBITION GALLERY · {String(activeIndex + 1).padStart(2, '0')} /{' '}
              {String(items.length).padStart(2, '0')}
            </span>

            <div className={styles.galleryTopControls}>
              <span className={styles.galleryKeyHint}>DRAG OR ← →</span>
              <button
                type="button"
                autoFocus
                className={styles.galleryCloseBtn}
                onClick={() => dialogRef.current?.close()}
                aria-label="Close gallery"
              >
                <Icon name="x" size={18} />
              </button>
            </div>
          </header>

          <div className={styles.galleryBody}>
            <div
              className={styles.galleryMediaPane}
              role="region"
              aria-roledescription="carousel"
              aria-label="Project gallery artwork"
            >
              <button
                type="button"
                className={`${styles.galleryNavBtn} ${styles.galleryNavPrev}`}
                onClick={() => paginate(-1)}
                aria-label={`Previous project: ${prevItem.name}`}
              >
                <span aria-hidden="true">←</span>
              </button>

              <div className={styles.galleryViewport}>
                <AnimatePresence initial={false} custom={direction} mode="wait">
                  <motion.div
                    key={activeProject.id}
                    role="group"
                    aria-roledescription="slide"
                    aria-label={`${activeIndex + 1} of ${items.length}`}
                    custom={direction}
                    variants={GALLERY_SLIDE_VARIANTS}
                    initial={shouldReduceMotion ? false : 'enter'}
                    animate="center"
                    exit={shouldReduceMotion ? undefined : 'exit'}
                    transition={
                      shouldReduceMotion
                        ? { duration: 0 }
                        : { duration: 0.28, ease: [0.22, 1, 0.36, 1] }
                    }
                    drag={shouldReduceMotion ? false : 'x'}
                    dragConstraints={{ left: 0, right: 0 }}
                    dragElastic={0.22}
                    onDragEnd={handleDragEnd}
                    className={styles.gallerySlide}
                  >
                    <img
                      src={activeProject.image}
                      srcSet={getMockupSrcSet(activeProject.image)}
                      sizes={GALLERY_SIZES}
                      alt={activeProject.name}
                      width={1600}
                      height={1000}
                      decoding="async"
                      draggable={false}
                      className={`${styles.galleryImg} ${
                        activeProject.imageFit === 'contain'
                          ? styles.galleryImgContain
                          : ''
                      }`}
                    />
                  </motion.div>
                </AnimatePresence>
              </div>

              <button
                type="button"
                className={`${styles.galleryNavBtn} ${styles.galleryNavNext}`}
                onClick={() => paginate(1)}
                aria-label={`Next project: ${nextItem.name}`}
              >
                <span aria-hidden="true">→</span>
              </button>
            </div>

            <aside className={styles.galleryPlacard}>
              <div className={styles.placardHeader}>
                <span className={styles.placardMeta}>
                  {activeProject.tag} · {activeProject.meta}
                </span>
                <h1 id={dialogTitleId} className={styles.galleryTitle}>
                  {activeProject.name}
                </h1>
              </div>

              <AnimatePresence initial={false} mode="wait">
                <motion.div
                  key={activeProject.id}
                  initial={shouldReduceMotion ? false : { opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={shouldReduceMotion ? undefined : { opacity: 0, y: -6 }}
                  transition={
                    shouldReduceMotion
                      ? { duration: 0 }
                      : { duration: 0.22, ease: [0.22, 1, 0.36, 1] }
                  }
                  className={styles.placardDetailMotion}
                >
                  <p className={styles.placardSummary}>
                    {activeProject.description || activeProject.summary}
                  </p>

                  <div className={styles.placardStackBlock}>
                    <span className={styles.placardStackLabel}>TECH STACK</span>
                    <ul
                      className={styles.placardStackList}
                      aria-label="Technologies used"
                    >
                      {activeProject.stack.map((tech) => (
                        <li key={tech} className={styles.placardStackItem}>
                          {tech}
                        </li>
                      ))}
                    </ul>
                  </div>

                  {activeProject.liveUrl && (
                    <div className={styles.placardLinks}>
                      <a
                        href={activeProject.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={styles.galleryExtLink}
                      >
                        <span>Visit Live</span>
                        <span aria-hidden="true">↗</span>
                      </a>
                    </div>
                  )}
                </motion.div>
              </AnimatePresence>
            </aside>
          </div>

          <p className={styles.srOnly} role="status" aria-live="polite">
            {liveStatus}
          </p>

          <footer className={styles.galleryFooter}>
            <button
              type="button"
              className={styles.galleryStepBtn}
              onClick={() => paginate(-1)}
              aria-label={`Previous project: ${prevItem.name}`}
            >
              <span aria-hidden="true">←</span>
              <span className={styles.galleryStepName}>{prevItem.name}</span>
            </button>

            <nav className={styles.galleryMarkers} aria-label="Choose a project">
              {items.map((item, idx) => {
                const isSelected = idx === activeIndex;
                return (
                  <button
                    key={item.id}
                    type="button"
                    className={styles.galleryMarkerBtn}
                    onClick={() =>
                      goToIndex(idx, idx > activeIndex ? 1 : -1)
                    }
                    aria-label={`Go to ${item.name} (${idx + 1} of ${items.length})`}
                    aria-current={isSelected ? 'true' : undefined}
                  >
                    <span className={styles.galleryMarkerDot} aria-hidden="true" />
                  </button>
                );
              })}
            </nav>

            <button
              type="button"
              className={`${styles.galleryStepBtn} ${styles.galleryStepNext}`}
              onClick={() => paginate(1)}
              aria-label={`Next project: ${nextItem.name}`}
            >
              <span className={styles.galleryStepName}>{nextItem.name}</span>
              <span aria-hidden="true">→</span>
            </button>
          </footer>
        </>
      )}
    </dialog>
  );
}
