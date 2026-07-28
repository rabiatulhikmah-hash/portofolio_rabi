import { useEffect, useRef, useState } from 'react';
import { Snowflake } from 'lucide-react';
import styles from './CursorGlow.module.css';

const PARTICLE_COUNT = 30;

export default function CursorGlow() {
  const [enabled, setEnabled] = useState(false);
  const cursorRef = useRef(null);
  const particlesRef = useRef([]);
  const mouse = useRef({ x: -100, y: -100 });
  const lastDrop = useRef({ x: -100, y: -100 });
  const particleIdx = useRef(0);
  const rafId = useRef(null);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    setEnabled(window.matchMedia('(pointer: fine)').matches);
  }, []);

  useEffect(() => {
    if (!enabled) return;

    const handleMove = (e) => {
      mouse.current = { x: e.clientX, y: e.clientY };
      if (cursorRef.current) {
        cursorRef.current.style.transform = `translate(${e.clientX}px, ${e.clientY}px)`;
      }
    };

    window.addEventListener('mousemove', handleMove);
    document.body.classList.add(styles.cursorHidden);

    const particles = particlesRef.current;
    
    const animate = () => {
      const dx = mouse.current.x - lastDrop.current.x;
      const dy = mouse.current.y - lastDrop.current.y;
      const dist = Math.sqrt(dx * dx + dy * dy);
      
      // Drop a frost particle if cursor moved a bit
      if (dist > 12) {
        lastDrop.current = { ...mouse.current };
        const p = particles[particleIdx.current];
        if (p && p.el) {
          // Spread them slightly around the cursor
          const offsetX = (Math.random() - 0.5) * 10;
          const offsetY = (Math.random() - 0.5) * 10;
          p.x = mouse.current.x + offsetX;
          p.y = mouse.current.y + offsetY;
          p.life = 1;
          p.scale = Math.random() * 0.6 + 0.4;
          p.rot = Math.random() * 360;
          p.el.style.transform = `translate(${p.x}px, ${p.y}px) rotate(${p.rot}deg) scale(${p.scale})`;
          p.el.style.opacity = 1;
        }
        particleIdx.current = (particleIdx.current + 1) % PARTICLE_COUNT;
      }

      // Animate living particles (slowly drifting and fading)
      for (let i = 0; i < PARTICLE_COUNT; i++) {
        const p = particles[i];
        if (!p || p.life <= 0) continue;
        
        p.life -= 0.015; // fade speed
        p.y += 0.3; // slowly drift down
        p.rot += 0.5; // slowly rotate
        
        if (p.life > 0) {
           p.el.style.transform = `translate(${p.x}px, ${p.y}px) rotate(${p.rot}deg) scale(${p.scale * p.life})`;
           p.el.style.opacity = p.life;
        } else {
           p.el.style.opacity = 0;
        }
      }

      rafId.current = requestAnimationFrame(animate);
    };
    
    rafId.current = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener('mousemove', handleMove);
      if (rafId.current) cancelAnimationFrame(rafId.current);
      document.body.classList.remove(styles.cursorHidden);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <>
      <div className={styles.particlesContainer} aria-hidden="true">
        {Array.from({ length: PARTICLE_COUNT }).map((_, i) => (
          <div
            key={i}
            ref={(el) => {
              if (el && !particlesRef.current[i]) {
                particlesRef.current[i] = { el, x: -100, y: -100, life: 0, scale: 1, rot: 0 };
              }
            }}
            className={styles.particle}
          >
            <Snowflake size={14} color="#8fd3f4" strokeWidth={2.5} />
          </div>
        ))}
      </div>
      
      <div ref={cursorRef} className={styles.mainCursor} aria-hidden="true">
        <Snowflake size={26} color="#ffffff" className={styles.mainSnowflake} />
      </div>
    </>
  );
}