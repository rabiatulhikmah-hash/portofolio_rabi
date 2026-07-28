import { useEffect, useRef, useState } from 'react';
import { certificates } from '../../data/certificates';
import CertificateCard from './CertificateCard';
import CertificateLightbox from './CertificateLightbox';
import styles from './Certificates.module.css';

const AUTO_SCROLL_SPEED = 60; // pixels per second
const RESUME_DELAY = 1500;
const DRAG_THRESHOLD = 5;

export default function Certificates() {
  const hasCerts = certificates.length > 0;
  // Duplicate for seamless loop
  const track = hasCerts ? [...certificates, ...certificates] : [];

  const [lightboxCert, setLightboxCert] = useState(null);

  const trackRef = useRef(null);
  const rafRef = useRef(null);
  const resumeTimerRef = useRef(null);
  const dragRef = useRef({ dragging: false, moved: false, startX: 0, startScrollLeft: 0 });
  const [isPaused, setIsPaused] = useState(false);

  const exactScroll = useRef(0);
  // Set right before we programmatically move `scrollLeft` in the rAF loop,
  // so the resulting native `scroll` event doesn't get mistaken for a user
  // scroll and pause the belt. Without this the belt paused itself on every
  // single frame, which is why it looked like it moved in little bursts
  // instead of one continuous smooth motion.
  const isAutoScrollingRef = useRef(false);

  useEffect(() => {
    if (!hasCerts) return;
    const el = trackRef.current;
    if (!el) return;

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduceMotion) return;

    let lastTime = null;

    const step = (time) => {
      if (lastTime === null) lastTime = time;
      const delta = time - lastTime;
      lastTime = time;

      if (!isPaused && !dragRef.current.dragging) {
        const half = el.scrollWidth / 2;
        exactScroll.current += (AUTO_SCROLL_SPEED * delta) / 1000;
        if (exactScroll.current >= half) exactScroll.current -= half;
        isAutoScrollingRef.current = true;
        el.scrollLeft = exactScroll.current;
      } else {
        // sync exactScroll with current scrollLeft when paused/dragging
        exactScroll.current = el.scrollLeft;
      }

      rafRef.current = requestAnimationFrame(step);
    };

    rafRef.current = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafRef.current);
  }, [hasCerts, isPaused]);

  useEffect(() => () => clearTimeout(resumeTimerRef.current), []);

  const pauseThenResume = () => {
    setIsPaused(true);
    clearTimeout(resumeTimerRef.current);
    resumeTimerRef.current = setTimeout(() => setIsPaused(false), RESUME_DELAY);
  };

  useEffect(() => {
    const el = trackRef.current;
    if (!el) return;

    // Convert vertical wheel to horizontal scroll over the track
    const handleWheel = (e) => {
      if (e.deltaY !== 0 && Math.abs(e.deltaX) < Math.abs(e.deltaY)) {
        e.preventDefault();
        el.scrollLeft += e.deltaY;
        exactScroll.current = el.scrollLeft;
        pauseThenResume();
      }
    };

    el.addEventListener('wheel', handleWheel, { passive: false });
    return () => el.removeEventListener('wheel', handleWheel);
  }, []);

  const handleScroll = () => {
    // This scroll event is an echo of our own rAF-driven `scrollLeft` write,
    // not something the user did — ignore it so the belt doesn't pause itself.
    if (isAutoScrollingRef.current) {
      isAutoScrollingRef.current = false;
      exactScroll.current = trackRef.current?.scrollLeft || 0;
      return;
    }
    exactScroll.current = trackRef.current?.scrollLeft || 0;
    if (!dragRef.current.dragging) pauseThenResume();
  };

  const handlePointerDown = (event) => {
    if (event.pointerType && event.pointerType !== 'mouse') return;
    const el = trackRef.current;
    if (!el) return;
    dragRef.current = {
      dragging: true,
      moved: false,
      startX: event.clientX,
      startScrollLeft: el.scrollLeft,
      pointerId: event.pointerId,
    };
    setIsPaused(true);
    // Pointer capture is intentionally NOT set here. Capturing immediately
    // on pointerdown retargets the browser's `click` event to this track
    // div instead of whichever card was actually clicked — which is why
    // cards stopped being clickable. Capture is only grabbed once real
    // dragging is detected, in handlePointerMove below.
  };

  const handlePointerMove = (event) => {
    if (!dragRef.current.dragging) return;
    const el = trackRef.current;
    if (!el) return;
    const dx = event.clientX - dragRef.current.startX;

    if (!dragRef.current.moved && Math.abs(dx) > DRAG_THRESHOLD) {
      dragRef.current.moved = true;
      // Now that this is a genuine drag, capture the pointer so the drag
      // keeps tracking smoothly even if the cursor leaves the track.
      el.setPointerCapture?.(dragRef.current.pointerId);
    }

    if (dragRef.current.moved) {
      el.scrollLeft = dragRef.current.startScrollLeft - dx;
    }
  };

  const endDrag = () => {
    if (!dragRef.current.dragging) return;
    dragRef.current.dragging = false;
    pauseThenResume();
  };

  const handleClickCapture = (event) => {
    if (dragRef.current.moved) {
      event.preventDefault();
      event.stopPropagation();
      dragRef.current.moved = false;
    }
  };

  return (
    <section id="certificates" className={styles.certificates}>
      <div className={styles.container}>
        <p className={styles.eyebrow}>Certificates</p>
        <h2 className={styles.heading}>Proof of the hours I've put in.</h2>
        <p className={styles.hint}>Scroll or drag to browse — click any certificate to open it.</p>
      </div>

      {hasCerts ? (
        <div className={styles.marqueeWrap}>
          <div
            ref={trackRef}
            className={styles.marqueeTrack}
            onScroll={handleScroll}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={endDrag}
            onPointerLeave={endDrag}
            onPointerCancel={endDrag}
            onClickCapture={handleClickCapture}
          >
            {track.map((cert, i) => (
              <CertificateCard
                key={`${cert.title}-${i}`}
                {...cert}
                hidden={i >= certificates.length}
                onOpen={setLightboxCert}
              />
            ))}
          </div>
        </div>
      ) : (
        <div className={styles.container}>
          <p className={styles.empty}>Belum ada sertifikat ditambahkan.</p>
        </div>
      )}

      <CertificateLightbox cert={lightboxCert} onClose={() => setLightboxCert(null)} />
    </section>
  );
}