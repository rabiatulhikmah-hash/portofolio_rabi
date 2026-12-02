import { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import {
  HERO_CHARMS,
  HERO_LETTERS,
  HERO_STAGE_RATIO,
} from '../../data/heroLetters';
import styles from './Hero.module.css';

// Tactile 3D mechanical keycaps inspired by Reference Image 1 (Lime Green, Bubblegum Pink, Pearl White)
const KEYCAPS = [
  {
    id: 'key-r',
    label: 'R',
    variant: 'keyLime',
    rotate: -14,
    delay: 0.62,
    scatterX: -90,
    scatterY: 220,
  },
  {
    id: 'key-h',
    label: 'H',
    variant: 'keyPink',
    rotate: 10,
    delay: 0.72,
    scatterX: -60,
    scatterY: 250,
  },
  {
    id: 'key-spark',
    label: '✦',
    variant: 'keyPearl',
    rotate: -8,
    delay: 0.82,
    scatterX: -30,
    scatterY: 280,
  },
];

const WATER_SPLASH_VECTORS = [
  { x: -34, y: -36, size: 9, delay: 0 },
  { x: 32, y: -42, size: 11, delay: 0.03 },
  { x: -42, y: 10, size: 8, delay: 0.05 },
  { x: 40, y: 14, size: 9, delay: 0.02 },
  { x: 4, y: 42, size: 7, delay: 0.06 },
];

const WATER_HOVER_BUBBLES = [
  { left: '26%', top: '14%', size: 8, delay: 0 },
  { left: '68%', top: '8%', size: 10, delay: 0.25 },
  { left: '48%', top: '4%', size: 6, delay: 0.5 },
];

const DONUT_SPRINKLES = [
  { x: -36, y: -32, rot: -48, color: '#FF82B8', delay: 0 },
  { x: 34, y: -36, rot: 42, color: '#7AE3FF', delay: 0.02 },
  { x: -40, y: 20, rot: -25, color: '#90E637', delay: 0.04 },
  { x: 42, y: 16, rot: 65, color: '#FDE047', delay: 0.01 },
  { x: 2, y: -46, rot: 12, color: '#C4B5FD', delay: 0.03 },
];

const MOSS_SPORES = [
  { left: '20%', top: '26%', x: -16, y: -36, size: 6, delay: 0 },
  { left: '72%', top: '18%', x: 18, y: -42, size: 5, delay: 0.04 },
  { left: '64%', top: '82%', x: 22, y: -28, size: 7, delay: 0.06 },
  { left: '34%', top: '88%', x: -12, y: -32, size: 5, delay: 0.02 },
];

export default function Hero() {
  const shouldReduceMotion = useReducedMotion();

  const scrollToSection = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="hero" className={styles.hero}>
      {!shouldReduceMotion && <HeroMaterialFilters />}

      {/* Dreamy Fresh Sky-Blue & Pastel Pink Cumulus Atmosphere Layer */}
      <div className={styles.skyBackdrop} aria-hidden="true">
        <div className={styles.skySunGlow} />
        <div className={styles.cloudLeftPink} />
        <div className={styles.cloudRightPink} />
        <div className={styles.cloudHorizonWhite} />
      </div>

      <div className={styles.container}>
        {/* Top Minimalist Exhibition Metadata Bar */}
        <motion.div
          className={`${styles.topMeta} notranslate`}
          translate="no"
          initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className={styles.figTag}>FIG. 00 — EXHIBITION PORTFOLIO</span>
          <span className={styles.roleTag}>
            FULL-STACK WEB DEVELOPER · AI &amp; INTERFACE ARCHITECTURE
          </span>
          <span className={styles.locationTag}>SAMARINDA, ID · 2026</span>
        </motion.div>

        {/* Central Fresh Sky-Blue Exhibition Stage */}
        <div className={styles.artStage}>
          {/* Floating Tactile 3D Objects Layer — rises in on load, stays grounded after */}
          <div className={styles.floatingObjectsLayer} aria-hidden="true">
            {/* 1. Lush Leafy / Grassy 3D Cursor Arrow (Top-Left) */}
            <div className={styles.grassCursorWrap}>
              <div>
                <motion.div
                  initial={
                    shouldReduceMotion
                      ? { opacity: 1, rotate: -4 }
                      : { x: -90, y: 360, scale: 0.28, rotate: -28, opacity: 0 }
                  }
                  animate={{ x: 0, y: 0, scale: 1, rotate: -4, opacity: 1 }}
                  transition={{
                    type: 'spring',
                    stiffness: 145,
                    damping: 16,
                    mass: 0.95,
                    delay: 0.44,
                    opacity: { duration: 0.4, ease: 'easeOut', delay: 0.44 },
                  }}
                >
                  <img
                    src="/hero/grass-cursor.webp"
                    alt=""
                    width={240}
                    height={320}
                    loading="eager"
                    decoding="async"
                    className={styles.grassCursorImg}
                  />
                </motion.div>
              </div>
            </div>

            {/* 2. Top-Right 3D Fluffy Winking Cloud (Balances Top-Left Cursor) */}
            <div className={styles.cuteCloudWrap}>
              <div>
                <motion.div
                  initial={
                    shouldReduceMotion
                      ? { opacity: 1, rotate: 4 }
                      : { x: 86, y: 280, scale: 0.34, rotate: 16, opacity: 0 }
                  }
                  animate={{ x: 0, y: 0, scale: 1, rotate: 4, opacity: 1 }}
                  whileHover={
                    shouldReduceMotion
                      ? undefined
                      : {
                          scale: 1.08,
                          rotate: -4,
                          transition: { type: 'spring', stiffness: 280, damping: 16 },
                        }
                  }
                  whileTap={
                    shouldReduceMotion
                      ? undefined
                      : { scaleX: 1.12, scaleY: 0.88 }
                  }
                  transition={{
                    type: 'spring',
                    stiffness: 150,
                    damping: 16,
                    delay: 0.52,
                    opacity: { duration: 0.35, ease: 'easeOut', delay: 0.52 },
                  }}
                >
                  <img
                    src="/hero/cute-cloud.webp"
                    alt=""
                    width={320}
                    height={224}
                    loading="eager"
                    decoding="async"
                    draggable={false}
                    className={styles.cuteCloudImg}
                  />
                </motion.div>
              </div>
            </div>
          </div>

          {/* Centerpiece: 14 Independent 3D Material Letter Sprites + 4 Charm Clusters */}
          <div className={styles.headingStage}>
            <h1
              className={`${styles.srOnly} notranslate`}
              translate="no"
              lang="id"
            >
              Rabiatul Hikmah
            </h1>

            <div className={styles.titleArtworkWrap} aria-hidden="true">
              <div
                className={styles.lettersCanvas}
                style={{
                  aspectRatio: `${HERO_STAGE_RATIO.width} / ${HERO_STAGE_RATIO.height}`,
                }}
              >
                {HERO_LETTERS.map((letter, index) => (
                  <FloatingLetterSprite
                    key={letter.id}
                    item={letter}
                    index={index}
                    shouldReduceMotion={shouldReduceMotion}
                  />
                ))}

                {HERO_CHARMS.map((charm) => (
                  <FloatingCharmSprite
                    key={charm.id}
                    item={charm}
                    shouldReduceMotion={shouldReduceMotion}
                  />
                ))}
              </div>
            </div>
          </div>

          {/* Structured 3-Column Bottom Dock: Keycaps (Left) | Vertical Scroll Rail (Center) | more.jpg (Right) */}
          <div className={styles.heroBottomDock}>
            {/* Bottom-Left: Compact 3D Keycaps Cluster */}
            <div className={styles.dockLeft} aria-hidden="true">
              <div className={styles.keycapsCluster}>
                <div className={styles.keycapsInnerRow}>
                  {KEYCAPS.map((key) => (
                    <motion.div
                      key={key.id}
                      className={`${styles.keycap3D} ${styles[key.variant]}`}
                      initial={
                        shouldReduceMotion
                          ? { opacity: 1, rotate: key.rotate }
                          : {
                              opacity: 0,
                              x: key.scatterX,
                              y: key.scatterY,
                              scale: 0.28,
                              rotate: key.rotate - 24,
                            }
                      }
                      animate={{
                        opacity: 1,
                        x: 0,
                        y: 0,
                        scale: 1,
                        rotate: key.rotate,
                      }}
                      whileHover={
                        shouldReduceMotion
                          ? undefined
                          : { y: -8, scale: 1.08, rotate: key.rotate * 0.4 }
                      }
                      whileTap={
                        shouldReduceMotion ? undefined : { y: 4, scale: 0.95 }
                      }
                      transition={{
                        type: 'spring',
                        stiffness: 175,
                        damping: 16,
                        delay: key.delay,
                        opacity: {
                          duration: 0.35,
                          ease: 'easeOut',
                          delay: key.delay,
                        },
                      }}
                    >
                      <span className={styles.keycapTopFace}>{key.label}</span>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>

            {/* Bottom-Center: Horizontally Elongated Frosted Scroll Bar */}
            <div className={styles.dockCenter}>
              <motion.div
                initial={
                  shouldReduceMotion
                    ? { opacity: 1 }
                    : { opacity: 0, y: 36, scale: 0.84 }
                }
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{
                  type: 'spring',
                  stiffness: 170,
                  damping: 18,
                  delay: 0.88,
                }}
              >
                <button
                  type="button"
                  className={styles.horizontalScrollCue}
                  onClick={() => scrollToSection('about')}
                  aria-label="Scroll down to About section"
                >
                  <span className={styles.scrollCueText}>SCROLL</span>
                  <span className={styles.scrollTrackBar} aria-hidden="true">
                    <motion.span
                      className={styles.scrollTrackGlider}
                      animate={
                        shouldReduceMotion
                          ? undefined
                          : { x: [0, 50, 0] }
                      }
                      transition={
                        shouldReduceMotion
                          ? undefined
                          : {
                              repeat: Infinity,
                              repeatType: 'loop',
                              duration: 2.2,
                              ease: 'easeInOut',
                            }
                      }
                    />
                  </span>
                  <span className={styles.scrollDownGlyph} aria-hidden="true">
                    ↓
                  </span>
                </button>
              </motion.div>
            </div>

            {/* Bottom-Right: Minimalist White macOS Mini-Window CTA ("more.jpg — Want to see more?") */}
            <div className={styles.dockRight}>
              <motion.div
                initial={
                  shouldReduceMotion
                    ? { opacity: 1 }
                    : { opacity: 0, y: 90, scale: 0.78 }
                }
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{
                  type: 'spring',
                  stiffness: 165,
                  damping: 18,
                  delay: 0.92,
                  opacity: { duration: 0.4, ease: 'easeOut', delay: 0.92 },
                }}
              >
                <button
                  type="button"
                  className={styles.miniMacWindow}
                  onClick={() => scrollToSection('about')}
                  aria-label="Scroll down to explore portfolio exhibition"
                >
                  <span className={styles.miniWindowBar} aria-hidden="true">
                    <span className={styles.miniDots}>
                      <span className={styles.miniDot} />
                      <span className={styles.miniDot} />
                      <span className={styles.miniDot} />
                    </span>
                    <span className={styles.miniFilename}>more.jpg</span>
                  </span>

                  <span className={styles.miniWindowBody}>
                    <span className={styles.miniPromptText}>
                      Want to see
                      <br />
                      more?
                    </span>
                    <svg
                      className={styles.miniHandIcon}
                      width="24"
                      height="24"
                      viewBox="0 0 24 24"
                      fill="none"
                      aria-hidden="true"
                    >
                      <path
                        d="M9 4.5V12.5M9 4.5C9 3.67 9.67 3 10.5 3C11.33 3 12 3.67 12 4.5V10.5M12 9.5C12 8.67 12.67 8 13.5 8C14.33 8 15 8.67 15 9.5V11M15 10.5C15 9.67 15.67 9 16.5 9C17.33 9 18 9.67 18 10.5V15C18 18.31 15.31 21 12 21H10.5C7.95 21 6.18 19.65 5.15 17.55L3.65 14.3C3.28 13.52 3.62 12.58 4.4 12.22C5.14 11.88 6.02 12.16 6.42 12.88L8 15.5V4.5"
                        stroke="currentColor"
                        strokeWidth="1.6"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                      <path
                        d="M6.2 2.5L7.1 4M13.8 2.5L12.9 4M4.2 6.2L5.8 6.8"
                        stroke="currentColor"
                        strokeWidth="1.4"
                        strokeLinecap="round"
                      />
                    </svg>
                  </span>
                </button>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function HeroMaterialFilters() {
  return (
    <svg className={styles.svgDefs} aria-hidden="true" focusable="false">
      <defs>
        <filter
          id="hero-fur-wind-r"
          x="-18%"
          y="-18%"
          width="136%"
          height="136%"
          colorInterpolationFilters="sRGB"
        >
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.025 0.055"
            numOctaves="2"
            seed="3"
            result="windNoiseR"
          >
            <animate
              attributeName="baseFrequency"
              values="0.025 0.055; 0.036 0.072; 0.022 0.048; 0.025 0.055"
              dur="4.2s"
              repeatCount="indefinite"
            />
          </feTurbulence>
          <feDisplacementMap
            in="SourceGraphic"
            in2="windNoiseR"
            scale="3.6"
            xChannelSelector="R"
            yChannelSelector="G"
          />
        </filter>

        <filter
          id="hero-fur-wind-m"
          x="-18%"
          y="-18%"
          width="136%"
          height="136%"
          colorInterpolationFilters="sRGB"
        >
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.022 0.05"
            numOctaves="2"
            seed="11"
            result="windNoiseM"
          >
            <animate
              attributeName="baseFrequency"
              values="0.022 0.05; 0.034 0.068; 0.026 0.045; 0.022 0.05"
              dur="4.8s"
              repeatCount="indefinite"
            />
          </feTurbulence>
          <feDisplacementMap
            in="SourceGraphic"
            in2="windNoiseM"
            scale="3.6"
            xChannelSelector="R"
            yChannelSelector="G"
          />
        </filter>

        <filter
          id="hero-water-ripple"
          x="-18%"
          y="-18%"
          width="136%"
          height="136%"
          colorInterpolationFilters="sRGB"
        >
          <feTurbulence
            type="turbulence"
            baseFrequency="0.03 0.08"
            numOctaves="2"
            seed="7"
            result="waterNoise"
          >
            <animate
              attributeName="baseFrequency"
              values="0.03 0.08; 0.052 0.13; 0.025 0.065; 0.03 0.08"
              dur="0.9s"
              repeatCount="indefinite"
            />
          </feTurbulence>
          <feDisplacementMap
            in="SourceGraphic"
            in2="waterNoise"
            scale="5"
            xChannelSelector="R"
            yChannelSelector="G"
          />
        </filter>
      </defs>
    </svg>
  );
}

function getMaterialInteraction(material, { isHovered, isPressed, hoverRotate }) {
  if (material === 'water') {
    if (isPressed) {
      return {
        scaleX: [1.24, 0.86, 1.1, 0.96, 1],
        scaleY: [0.76, 1.16, 0.91, 1.04, 1],
        y: [6, -6, 2, 0],
        transition: { duration: 0.62, ease: [0.22, 1, 0.36, 1] },
      };
    }
    if (isHovered) {
      return {
        scaleX: [1, 1.09, 0.94, 1.04, 1],
        scaleY: [1, 0.91, 1.07, 0.97, 1],
        y: -2,
        transition: { duration: 0.68, ease: 'easeInOut' },
      };
    }
  }

  if (material === 'slime') {
    if (isPressed) {
      return {
        scaleX: [1.14, 0.92, 1.05, 1],
        scaleY: [0.88, 1.12, 0.96, 1],
        y: 3,
        transition: { duration: 0.56, ease: 'easeOut' },
      };
    }
    if (isHovered) {
      return {
        scaleY: 1.06,
        scaleX: 0.95,
        y: 2,
        transition: { type: 'spring', stiffness: 220, damping: 14 },
      };
    }
  }

  if (material === 'fur') {
    if (isPressed) {
      return {
        scale: [1, 1.08, 0.96, 1],
        rotate: [0, hoverRotate, -hoverRotate * 0.6, 0],
        transition: { duration: 0.45, ease: 'easeOut' },
      };
    }
    if (isHovered) {
      return {
        rotate: [0, hoverRotate * 0.7, -hoverRotate * 0.4, 0],
        scale: 1.04,
        transition: { duration: 0.55, ease: 'easeInOut' },
      };
    }
  }

  if (material === 'donut') {
    if (isPressed) {
      return {
        scaleX: [1.16, 0.93, 1.04, 1],
        scaleY: [0.84, 1.07, 0.96, 1],
        y: [3, -2, 0],
        transition: { duration: 0.52, ease: 'easeOut' },
      };
    }
    if (isHovered) {
      return {
        scaleX: 1.07,
        scaleY: 0.93,
        y: 2,
        transition: { type: 'spring', stiffness: 280, damping: 16 },
      };
    }
  }

  if (material === 'chrome') {
    if (isPressed) {
      return {
        y: [-2, -14, 2, 0],
        scale: [0.95, 1.09, 0.98, 1],
        rotate: [0, hoverRotate, 0],
        transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] },
      };
    }
    if (isHovered) {
      return {
        y: -8,
        scale: 1.05,
        rotate: hoverRotate,
        transition: { type: 'spring', stiffness: 260, damping: 14 },
      };
    }
  }

  if (material === 'plush') {
    if (isPressed || isHovered) {
      return {
        scaleX: isPressed ? 1.06 : 1.03,
        scaleY: isPressed ? 0.9 : 0.94,
        y: isPressed ? 3 : 1,
        transition: { type: 'spring', stiffness: 180, damping: 18 },
      };
    }
  }

  if (material === 'jelly') {
    if (isPressed || isHovered) {
      return {
        skewX: [0, -7, 6, -3.5, 1.5, 0],
        scaleX: [1, 1.1, 0.92, 1.05, 0.98, 1],
        scaleY: [1, 0.9, 1.08, 0.96, 1.02, 1],
        transition: { duration: 0.72, ease: 'easeOut' },
      };
    }
  }

  if (material === 'stone') {
    if (isPressed || isHovered) {
      return {
        x: [0, -3, 3, -2, 1.5, 0],
        y: [0, 2, -1, 1, 0],
        transition: { duration: 0.34, ease: 'easeInOut' },
      };
    }
  }

  return {
    x: 0,
    y: 0,
    scale: 1,
    scaleX: 1,
    scaleY: 1,
    rotate: 0,
    skewX: 0,
    transition: { type: 'spring', stiffness: 260, damping: 20 },
  };
}

function FloatingLetterSprite({ item, index, shouldReduceMotion }) {
  const [isHovered, setIsHovered] = useState(false);
  const [isRebounding, setIsRebounding] = useState(false);
  const [burstCount, setBurstCount] = useState(0);

  const isFur = item.material === 'fur';
  const isWater = item.material === 'water';
  const isSlime = item.material === 'slime';
  const isDonut = item.material === 'donut';
  const isChrome = item.material === 'chrome';
  const isPlush = item.material === 'plush';
  const isJelly = item.material === 'jelly';
  const isStone = item.material === 'stone';

  useEffect(() => {
    if (!isRebounding) return undefined;
    const timer = window.setTimeout(() => setIsRebounding(false), 680);
    return () => window.clearTimeout(timer);
  }, [isRebounding]);

  const svgFilter =
    !shouldReduceMotion && isFur
      ? item.id === '01-r'
        ? 'url(#hero-fur-wind-r)'
        : 'url(#hero-fur-wind-m)'
      : !shouldReduceMotion && isWater && (isHovered || isRebounding)
        ? 'url(#hero-water-ripple)'
        : undefined;

  const interactionTarget = shouldReduceMotion
    ? undefined
    : getMaterialInteraction(item.material, {
        isHovered,
        isPressed: isRebounding,
        hoverRotate: item.hoverRotate,
      });

  const handleEnter = () => {
    if (shouldReduceMotion) return;
    setIsHovered(true);
    if (isDonut || isStone) {
      setBurstCount((c) => c + 1);
    }
  };

  const handleLeave = () => {
    setIsHovered(false);
  };

  const handleTap = () => {
    if (shouldReduceMotion) return;
    setIsRebounding(false);
    window.requestAnimationFrame(() => setIsRebounding(true));
    setBurstCount((c) => c + 1);
  };

  return (
    <div
      className={styles.letterSlot}
      style={{
        left: `${item.leftPct}%`,
        top: `${item.topPct}%`,
        width: `${item.widthPct}%`,
        height: `${item.heightPct}%`,
      }}
      onPointerEnter={handleEnter}
      onPointerLeave={handleLeave}
      onClick={handleTap}
    >
      {/* Opening One-by-One Assembly From Distance Below */}
      <motion.div
        className={styles.letterInnerMotion}
        initial={
          shouldReduceMotion
            ? { opacity: 1 }
            : {
                x: item.scatterX,
                y: item.scatterY,
                scale: item.scatterScale,
                rotate: item.scatterRotate,
                opacity: 0,
              }
        }
        animate={{ x: 0, y: 0, scale: 1, rotate: 0, opacity: 1 }}
        transition={{
          type: 'spring',
          stiffness: 155,
          damping: 16,
          mass: 0.92,
          delay: item.entryDelay,
          opacity: { duration: 0.35, ease: 'easeOut', delay: item.entryDelay },
        }}
      >
        {/* Material-Specific Tactile Physics Layer */}
        <motion.div
          className={`${styles.letterPhysicsBox} ${
            isSlime ? styles.slimeBodyMelt : ''
          } ${isPlush ? styles.plushBreath : ''}`}
          animate={interactionTarget}
          whileTap={
            shouldReduceMotion
              ? undefined
              : isWater
                ? { scaleX: 1.24, scaleY: 0.76, y: 6 }
                : isPlush || isDonut
                  ? { scaleX: 1.12, scaleY: 0.88 }
                  : { scale: 0.95 }
          }
        >
          <div
            className={styles.letterFilterWrap}
            style={svgFilter ? { filter: svgFilter } : undefined}
          >
            <img
              src={item.src}
              alt=""
              width={item.width}
              height={item.height}
              loading="eager"
              decoding="async"
              fetchPriority={index < 2 ? 'high' : undefined}
              draggable={false}
              className={styles.letterFloatImg}
            />
          </div>

          {/* Chrome Liquid Mirror Reflection Sweep (b, h) */}
          {!shouldReduceMotion && isChrome && (
            <span
              className={styles.chromeShimmerLayer}
              style={{
                WebkitMaskImage: `url(${item.src})`,
                maskImage: `url(${item.src})`,
              }}
              aria-hidden="true"
            />
          )}

          {/* Iridescent Pastel Jelly Sheen (u) */}
          {!shouldReduceMotion && isJelly && (
            <span
              className={styles.jellySheenLayer}
              style={{
                WebkitMaskImage: `url(${item.src})`,
                maskImage: `url(${item.src})`,
              }}
              aria-hidden="true"
            />
          )}

          {/* Continuous Melting & Falling Lime Slime Droplets (t, k) */}
          {!shouldReduceMotion &&
            isSlime &&
            item.dripAnchors?.map((drip) => (
              <span
                key={drip.id}
                className={styles.slimeDrop}
                style={{
                  left: `${drip.leftPct}%`,
                  top: `${drip.topPct}%`,
                  '--drip-delay': `${drip.delay}s`,
                  '--drip-dur': `${drip.dur}s`,
                }}
                aria-hidden="true"
              />
            ))}

          {/* Rising Micro-Bubbles When Water Capsule Hovered (i1, i2) */}
          {!shouldReduceMotion &&
            isWater &&
            isHovered &&
            WATER_HOVER_BUBBLES.map((bub, bIdx) => (
              <motion.span
                key={`hb-${bIdx}`}
                className={styles.waterBubble}
                style={{
                  left: bub.left,
                  top: bub.top,
                  width: bub.size,
                  height: bub.size,
                }}
                initial={{ opacity: 0, y: 8, scale: 0.5 }}
                animate={{
                  opacity: [0, 0.95, 0],
                  y: [-4, -26, -44],
                  scale: [0.6, 1.05, 0.85],
                }}
                transition={{
                  duration: 1.05,
                  repeat: Infinity,
                  delay: bub.delay,
                  ease: 'easeOut',
                }}
                aria-hidden="true"
              />
            ))}

          {/* Radial Water Droplet Splash on Squish Click (i1, i2) */}
          {!shouldReduceMotion &&
            isWater &&
            burstCount > 0 &&
            WATER_SPLASH_VECTORS.map((sp, sIdx) => (
              <motion.span
                key={`ws-${burstCount}-${sIdx}`}
                className={styles.waterSplashDrop}
                style={{ width: sp.size, height: sp.size }}
                initial={{ opacity: 1, x: 0, y: 0, scale: 0.4 }}
                animate={{
                  opacity: [1, 0.9, 0],
                  x: sp.x,
                  y: sp.y,
                  scale: [0.6, 1.15, 0.4],
                }}
                transition={{
                  duration: 0.58,
                  delay: sp.delay,
                  ease: [0.22, 1, 0.36, 1],
                }}
                aria-hidden="true"
              />
            ))}

          {/* Donut Pastel Sprinkles Pop on Hover / Click (a1, a3) */}
          {!shouldReduceMotion &&
            isDonut &&
            burstCount > 0 &&
            DONUT_SPRINKLES.map((spr, spIdx) => (
              <motion.span
                key={`sp-${burstCount}-${spIdx}`}
                className={styles.donutSprinkle}
                style={{ backgroundColor: spr.color }}
                initial={{ opacity: 0, x: 0, y: 0, rotate: 0, scale: 0.5 }}
                animate={{
                  opacity: [0, 1, 0],
                  x: spr.x,
                  y: spr.y,
                  rotate: spr.rot,
                  scale: [0.7, 1.15, 0.7],
                }}
                transition={{
                  duration: 0.62,
                  delay: spr.delay,
                  ease: 'easeOut',
                }}
                aria-hidden="true"
              />
            ))}

          {/* Moss Spores Drifting When Heavy Stone Knocked (l) */}
          {!shouldReduceMotion &&
            isStone &&
            burstCount > 0 &&
            MOSS_SPORES.map((m, mIdx) => (
              <motion.span
                key={`ms-${burstCount}-${mIdx}`}
                className={styles.mossSpore}
                style={{
                  left: m.left,
                  top: m.top,
                  width: m.size,
                  height: m.size,
                }}
                initial={{ opacity: 0, x: 0, y: 0, scale: 0.4 }}
                animate={{
                  opacity: [0, 0.95, 0],
                  x: m.x,
                  y: m.y,
                  scale: [0.6, 1.1, 0.5],
                }}
                transition={{
                  duration: 0.78,
                  delay: m.delay,
                  ease: 'easeOut',
                }}
                aria-hidden="true"
              />
            ))}
        </motion.div>
      </motion.div>
    </div>
  );
}

function FloatingCharmSprite({ item, shouldReduceMotion }) {
  return (
    <div
      className={`${styles.letterSlot} ${styles.charmSlot}`}
      style={{
        left: `${item.leftPct}%`,
        top: `${item.topPct}%`,
        width: `${item.widthPct}%`,
        height: `${item.heightPct}%`,
      }}
    >
      <motion.div
        className={styles.letterInnerMotion}
        initial={
          shouldReduceMotion
            ? { opacity: 1 }
            : {
                x: item.scatterX,
                y: item.scatterY,
                scale: item.scatterScale,
                rotate: item.scatterRotate,
                opacity: 0,
              }
        }
        animate={{ x: 0, y: 0, scale: 1, rotate: 0, opacity: 1 }}
        transition={{
          type: 'spring',
          stiffness: 150,
          damping: 17,
          mass: 0.9,
          delay: item.entryDelay,
          opacity: { duration: 0.35, ease: 'easeOut', delay: item.entryDelay },
        }}
      >
        <img
          src={item.src}
          alt=""
          width={item.width}
          height={item.height}
          loading="eager"
          decoding="async"
          draggable={false}
          className={styles.letterFloatImg}
        />
      </motion.div>
    </div>
  );
}
