import { Suspense, lazy, useCallback, useEffect, useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from 'framer-motion';
import { certificates } from '../../data/certificates';
import Icon from '../Icon/Icon';
import CertificateCard from './CertificateCard';
import styles from './Certificates.module.css';

const CertificateLightbox = lazy(() => import('./CertificateLightbox'));

const AUTO_CYCLE_MS = 1500;
const WING_DEPTH = 3; // 3 stacked plates per side + 1 central spotlight = balanced inside container

export default function Certificates({ mode = 'preview', onNavigate }) {
  const [lightboxCert, setLightboxCert] = useState(null);

  if (mode === 'page') {
    return (
      <article className={styles.subpage}>
        <div className={styles.container}>
          <div className={styles.subpageTopBar}>
            <button
              type="button"
              className={styles.backBtn}
              onClick={() => onNavigate?.('home')}
            >
              <span>← BACK TO EXHIBITION</span>
            </button>
            <span className={styles.figCaption}>
              FIG. 05 — CREDENTIALS &amp; CERTIFICATIONS
            </span>
          </div>

          <header className={styles.pageHero}>
            <span className={styles.pageNote}>
              [ VERIFIED INDUSTRY &amp; COHORT CREDENTIALS ]
            </span>
            <h1 id="page-heading" tabIndex={-1} className={styles.pageTitle}>
              Certifications &amp; Awards
            </h1>
            <p className={styles.pageLead}>
              Proof of hours dedicated to software engineering, cloud backends, machine learning, and modern web development — click any certificate to inspect in high resolution.
            </p>
          </header>
        </div>

        <div className={styles.container}>
          <div className={styles.gridHeader}>
            <span className={styles.figCaption}>
              COMPLETE CREDENTIAL INDEX ({certificates.length} ITEMS)
            </span>
            <span className={styles.figCaption}>CLICK ANY PLATE TO ENLARGE</span>
          </div>

          <div className={styles.fullGrid}>
            {certificates.map((cert, idx) => (
              <figure key={`grid-${cert.title}-${idx}`} className={styles.gridItem}>
                <CertificateCard {...cert} onOpen={setLightboxCert} />
                <figcaption className={styles.gridCaption}>
                  <span className={styles.gridFig}>
                    FIG. 5.{idx + 1} — {cert.title}
                  </span>
                  <span className={styles.gridMeta}>
                    {cert.track} · {cert.dateLabel}
                  </span>
                </figcaption>
              </figure>
            ))}
          </div>

          <div
            className={styles.nextPageBanner}
            data-cursor-pill="ABOUT ME"
            onClick={() => onNavigate?.('about')}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                onNavigate?.('about');
              }
            }}
            role="button"
            tabIndex={0}
          >
            <span className={styles.nextLabel}>NEXT SECTION</span>
            <span className={styles.nextTitle}>About &amp; Studio Profile →</span>
          </div>
        </div>

        {lightboxCert && (
          <Suspense fallback={null}>
            <CertificateLightbox
              cert={lightboxCert}
              onClose={() => setLightboxCert(null)}
            />
          </Suspense>
        )}
      </article>
    );
  }

  return (
    <DualWingCertificatesStage
      onNavigate={onNavigate}
      lightboxCert={lightboxCert}
      onOpenCert={setLightboxCert}
      onCloseCert={() => setLightboxCert(null)}
    />
  );
}

// ============================================================================
// BALANCED DUAL-WING 3D STAGE
// - Aligned inside `.container` so width & margins stay balanced with About & Selected Works
// - Side wings are softly blurred with depth-of-field so the center plate holds primary focus
// - Advancing smoothly swaps center -> left wing and right wing -> center in parallel
// ============================================================================
function DualWingCertificatesStage({
  onNavigate,
  lightboxCert,
  onOpenCert,
  onCloseCert,
}) {
  const stageRef = useRef(null);
  const didDragRef = useRef(false);
  const shouldReduceMotion = useReducedMotion();

  const total = certificates.length;
  const [activeIndex, setActiveIndex] = useState(12);
  const [isPaused, setIsPaused] = useState(false);
  const [isHovering, setIsHovering] = useState(false);
  const [stageWidth, setStageWidth] = useState(1180);

  // Pointer micro-tilt & holographic glare for the centered spotlight certificate
  const ptrX = useMotionValue(0.5);
  const ptrY = useMotionValue(0.5);
  const smoothPtrX = useSpring(ptrX, { stiffness: 240, damping: 24 });
  const smoothPtrY = useSpring(ptrY, { stiffness: 240, damping: 24 });
  const centerTiltY = useTransform(smoothPtrX, [0, 1], [-5, 5]);
  const centerTiltX = useTransform(smoothPtrY, [0, 1], [4, -4]);
  const glareX = useTransform(smoothPtrX, [0, 1], [0, 100]);
  const glareY = useTransform(smoothPtrY, [0, 1], [0, 100]);
  const glareBg = useMotionTemplate`radial-gradient(340px circle at ${glareX}% ${glareY}%, rgba(156, 213, 255, 0.36), rgba(255, 212, 233, 0.22) 48%, transparent 78%)`;

  useEffect(() => {
    const el = stageRef.current;
    if (!el || typeof ResizeObserver === 'undefined') return undefined;

    const updateSize = () => {
      setStageWidth(el.clientWidth || 1180);
    };
    updateSize();

    const ro = new ResizeObserver(updateSize);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const stepBy = useCallback(
    (delta) => {
      setActiveIndex((prev) => (prev + delta + total) % total);
    },
    [total],
  );

  useEffect(() => {
    if (shouldReduceMotion || isPaused || isHovering || Boolean(lightboxCert)) {
      return undefined;
    }
    const timer = setInterval(() => {
      stepBy(1);
    }, AUTO_CYCLE_MS);
    return () => clearInterval(timer);
  }, [shouldReduceMotion, isPaused, isHovering, lightboxCert, stepBy]);

  // Balanced container geometry: keeps both side stacks framed neatly inside `--max-w`
  const isCompact = stageWidth < 760;
  const wingDepthVisible = isCompact ? 2 : WING_DEPTH;
  const wingBaseX = isCompact
    ? Math.max(96, stageWidth * 0.24)
    : Math.min(stageWidth * 0.265, 315);
  const stackStepX = isCompact
    ? Math.max(16, stageWidth * 0.038)
    : Math.min(stageWidth * 0.04, 46);

  const visibleSlots = [];
  for (let offset = -wingDepthVisible; offset <= wingDepthVisible; offset += 1) {
    const certIndex = (activeIndex + offset + total) % total;
    visibleSlots.push({
      offset,
      certIndex,
      cert: certificates[certIndex],
    });
  }

  const activeCert = certificates[activeIndex];

  const getPose = (offset) => {
    if (offset === 0) {
      return {
        x: 0,
        y: 0,
        scale: 1,
        rotateY: 0,
        rotateZ: 0,
        opacity: 1,
        blurPx: 0,
        zIndex: 30,
      };
    }

    const dir = offset > 0 ? 1 : -1;
    const depth = Math.abs(offset); // 1 .. wingDepthVisible
    const x = dir * (wingBaseX + (depth - 1) * stackStepX);
    const y = (depth - 1) * 7 + 8;
    const scale = Math.max(0.52, 0.72 - (depth - 1) * 0.085);
    const rotateY = -dir * (24 + (depth - 1) * 4.5);
    const rotateZ = dir * (2.2 + (depth - 1) * 1.6);
    const opacity = Math.max(0.26, 0.74 - (depth - 1) * 0.22);
    // Subtle depth-of-field blur so side wings recede smoothly behind the sharp center hero
    const blurPx = 2.2 + (depth - 1) * 1.4;
    const zIndex = 22 - depth * 3;

    return { x, y, scale, rotateY, rotateZ, opacity, blurPx, zIndex };
  };

  const handleStageKeyDown = (e) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      stepBy(1);
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      stepBy(-1);
    }
  };

  const handleCenterPointerMove = (e) => {
    if (shouldReduceMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
    const ny = Math.max(0, Math.min(1, (e.clientY - rect.top) / rect.height));
    ptrX.set(nx);
    ptrY.set(ny);
  };

  const handleCenterPointerLeave = () => {
    ptrX.set(0.5);
    ptrY.set(0.5);
  };

  return (
    <section id="certificates" className={styles.certificates}>
      <div className={styles.container}>
        <div className={styles.sectionBar}>
          <span className={styles.figCaption}>FIG. 05 — CERTIFICATIONS</span>
          <span className={styles.figCaption}>
            PLATE {String(activeIndex + 1).padStart(2, '0')} / {String(total).padStart(2, '0')} · VERIFIED
          </span>
        </div>

        <div className={styles.karolTitleStage}>
          <h2 className={styles.karolPrimaryHeading}>credentials &amp; awards dump</h2>
          <span className={styles.karolGhostHeading} aria-hidden="true">
            competency archive
          </span>
          <p className={styles.categoryTrackLine} aria-label="Certificate categories">
            <span>REACT &amp; WEB</span>
            <span className={styles.categoryDivider} aria-hidden="true">/</span>
            <span>BACKEND ENGINEERING</span>
            <span className={styles.categoryDivider} aria-hidden="true">/</span>
            <span>MACHINE LEARNING</span>
            <span className={styles.categoryDivider} aria-hidden="true">/</span>
            <span>AI FUNDAMENTALS</span>
            <span className={styles.categoryDivider} aria-hidden="true">/</span>
            <span>DATA SCIENCE</span>
          </p>
          <span className={styles.karolSubCaption}>
            CLICK LEFT OR RIGHT STACK TO BRING TO CENTER · CLICK CENTER PLATE TO ENLARGE
          </span>
        </div>

        {/* Bounded Dual-Wing 3D Stage aligned with the rest of the sections */}
        <div
          ref={stageRef}
          className={styles.dualWingBackdrop}
          onPointerEnter={() => setIsHovering(true)}
          onPointerLeave={() => setIsHovering(false)}
          onKeyDown={handleStageKeyDown}
          tabIndex={0}
          role="region"
          aria-roledescription="carousel"
          aria-label="Interactive 3D certificates stage. Use Left and Right arrow keys to cycle certificates."
        >
          <div className={styles.wingPerspectiveArena}>
            <AnimatePresence initial={false}>
              {visibleSlots.map(({ offset, cert }) => {
                const isCenter = offset === 0;
                const pose = getPose(offset);
                const dir = offset >= 0 ? 1 : -1;
                const farEdgeX = dir * (wingBaseX + wingDepthVisible * stackStepX + 28);

                return (
                  <motion.div
                    key={cert.title}
                    className={`${styles.wingPlateWrap} ${
                      isCenter ? styles.wingPlateCenter : styles.wingPlateSide
                    }`}
                    style={{
                      zIndex: pose.zIndex,
                      transformPerspective: 1500,
                    }}
                    initial={
                      shouldReduceMotion
                        ? {
                            opacity: 0,
                            x: pose.x,
                            scale: pose.scale,
                            filter: `blur(${pose.blurPx}px)`,
                          }
                        : {
                            opacity: 0,
                            x: farEdgeX,
                            y: pose.y + 10,
                            scale: 0.44,
                            rotateY: -dir * 34,
                            rotateZ: dir * 7,
                            filter: `blur(${pose.blurPx + 2}px)`,
                          }
                    }
                    animate={
                      shouldReduceMotion
                        ? {
                            opacity: pose.opacity,
                            x: pose.x,
                            y: pose.y,
                            scale: pose.scale,
                            rotateY: 0,
                            rotateZ: 0,
                            filter: `blur(${pose.blurPx}px)`,
                          }
                        : {
                            opacity: pose.opacity,
                            x: pose.x,
                            y: pose.y,
                            scale: pose.scale,
                            rotateY: pose.rotateY,
                            rotateZ: pose.rotateZ,
                            filter: `blur(${pose.blurPx}px)`,
                          }
                    }
                    exit={
                      shouldReduceMotion
                        ? { opacity: 0 }
                        : {
                            opacity: 0,
                            x: farEdgeX,
                            scale: 0.44,
                            rotateY: -dir * 34,
                            filter: `blur(${pose.blurPx + 2}px)`,
                            transition: { duration: 0.22, ease: [0.22, 1, 0.36, 1] },
                          }
                    }
                    transition={
                      shouldReduceMotion
                        ? { duration: 0.18 }
                        : {
                            type: 'spring',
                            stiffness: 260,
                            damping: 26,
                            mass: 0.8,
                            filter: { duration: 0.28, ease: [0.22, 1, 0.36, 1] },
                          }
                    }
                    drag={isCenter && !shouldReduceMotion ? 'x' : false}
                    dragConstraints={{ left: 0, right: 0 }}
                    dragElastic={0.45}
                    onDragStart={() => {
                      didDragRef.current = true;
                    }}
                    onDragEnd={(_, info) => {
                      if (info.offset.x < -55 || info.velocity.x < -300) {
                        stepBy(1);
                      } else if (info.offset.x > 55 || info.velocity.x > 300) {
                        stepBy(-1);
                      }
                      setTimeout(() => {
                        didDragRef.current = false;
                      }, 120);
                    }}
                    whileHover={
                      shouldReduceMotion
                        ? undefined
                        : isCenter
                          ? { scale: 1.025, y: -4 }
                          : {
                              scale: pose.scale + 0.035,
                              y: pose.y - 6,
                              opacity: Math.min(0.9, pose.opacity + 0.16),
                              filter: 'blur(0.8px)',
                            }
                    }
                    onClick={() => {
                      if (didDragRef.current) {
                        didDragRef.current = false;
                        return;
                      }
                      if (isCenter) {
                        onOpenCert(cert);
                      } else {
                        stepBy(offset);
                      }
                    }}
                    data-cursor-pill={
                      isCenter ? 'INSPECT' : offset < 0 ? 'BRING LEFT' : 'BRING RIGHT'
                    }
                    data-cursor-variant={
                      isCenter ? 'yellow' : offset < 0 ? 'sage' : 'coral'
                    }
                  >
                    <motion.div
                      className={`${styles.stagePlateCard} ${
                        isCenter ? styles.stagePlateCardCenter : ''
                      }`}
                      style={
                        isCenter && !shouldReduceMotion
                          ? {
                              rotateX: centerTiltX,
                              rotateY: centerTiltY,
                              transformPerspective: 1000,
                            }
                          : undefined
                      }
                      onPointerMove={isCenter ? handleCenterPointerMove : undefined}
                      onPointerLeave={isCenter ? handleCenterPointerLeave : undefined}
                    >
                      <div className={styles.plateChromeBar} aria-hidden="true">
                        <span className={styles.chromeDot} />
                        <span className={styles.chromeDot} />
                        <span className={styles.chromeDot} />
                        <span className={styles.chromeLabel}>
                          {cert.track} · {cert.dateLabel}
                        </span>
                      </div>

                      <div className={styles.plateVisualFrame}>
                        <img
                          src={cert.image}
                          alt={`Certificate: ${cert.title} — ${cert.track}`}
                          width={1104}
                          height={781}
                          loading="lazy"
                          decoding="async"
                          className={styles.plateVisualImg}
                          draggable={false}
                        />
                      </div>

                      {isCenter && !shouldReduceMotion && (
                        <motion.div
                          className={styles.centerGlare}
                          style={{ background: glareBg }}
                          aria-hidden="true"
                        />
                      )}
                    </motion.div>
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </div>

          {/* Sleek Centered Control Dock & Active Plate Meta */}
          <div className={styles.stageControlDock}>
            <div className={styles.controlNavGroup}>
              <button
                type="button"
                className={styles.wingNavBtn}
                onClick={() => stepBy(-1)}
                aria-label="Bring certificate from left stack to center"
              >
                <span aria-hidden="true">←</span>
                <span>LEFT STACK</span>
              </button>

              <button
                type="button"
                className={styles.pauseToggleBtn}
                onClick={() => setIsPaused((p) => !p)}
              >
                <span>{isPaused ? 'PLAY MOTION' : 'PAUSE'}</span>
              </button>

              <button
                type="button"
                className={styles.wingNavBtn}
                onClick={() => stepBy(1)}
                aria-label="Bring certificate from right stack to center"
              >
                <span>RIGHT STACK</span>
                <span aria-hidden="true">→</span>
              </button>
            </div>

            <div className={styles.activeCaptionBox} aria-live="polite">
              <h3 className={styles.activeCertTitle}>{activeCert.title}</h3>
              <div className={styles.activeCertMetaRow}>
                <span className={styles.activeCertMeta}>
                  {activeCert.track} · {activeCert.dateLabel}
                </span>
                <button
                  type="button"
                  className={styles.inspectInlineBtn}
                  onClick={() => onOpenCert(activeCert)}
                >
                  <span>Inspect Fullscreen</span>
                  <Icon name="arrow-up-right" size={13} />
                </button>
              </div>
            </div>

            <div className={styles.dotRail} role="tablist" aria-label="Select certificate">
              {certificates.map((cert, idx) => {
                const isCurrent = idx === activeIndex;
                return (
                  <button
                    key={`dot-${cert.title}-${idx}`}
                    type="button"
                    role="tab"
                    aria-selected={isCurrent}
                    aria-label={`Show ${cert.title}`}
                    className={`${styles.railDot} ${isCurrent ? styles.railDotActive : ''}`}
                    onClick={() => setActiveIndex(idx)}
                  />
                );
              })}
            </div>
          </div>
        </div>

        {/* Bottom Archive Trigger Bar */}
        <div
          className={styles.archiveTriggerBar}
          data-cursor-pill="ALL CERTIFICATES"
          onClick={() => onNavigate?.('certificates')}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              onNavigate?.('certificates');
            }
          }}
          role="button"
          tabIndex={0}
        >
          <span className={styles.showcaseCount}>
            {total} VERIFIED CREDENTIALS · DICODING &amp; COHORT TRACKS
          </span>
          <span className={styles.editorialActionLink}>
            <span>OPEN FULL CREDENTIAL INDEX</span>
            <span className={styles.arrowSign} aria-hidden="true">→</span>
          </span>
        </div>
      </div>

      {lightboxCert && (
        <Suspense fallback={null}>
          <CertificateLightbox cert={lightboxCert} onClose={onCloseCert} />
        </Suspense>
      )}
    </section>
  );
}
