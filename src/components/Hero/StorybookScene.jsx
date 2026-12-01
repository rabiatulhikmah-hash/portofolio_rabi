import { useEffect, useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useAnimationFrame,
  useReducedMotion,
} from 'framer-motion';
import styles from './Hero.module.css';

// ============================================================================
// STORYBOOK SCENE (Grass removed as requested; clean canvas with characters)
// - Little Girl stays peacefully stationed in the RIGHT CORNER ("pojok kanan aja")
// - 3D White Rabbit hops dynamically along the floor ("bisa bergerak adalah rabbitnya")
// ============================================================================
export default function StorybookScene() {
  const stageRef = useRef(null);
  const shouldReduceMotion = useReducedMotion();

  // Little Girl is permanently stationed in the RIGHT CORNER (84%)
  const GIRL_X = 84;

  // Normalized horizontal rabbit position [12% .. 88%]
  const stateRef = useRef({
    rabbitX: 28,
    rabbitTargetX: 28,
    rabbitFacing: 1, // 1 = facing right, -1 = facing left
    hopPhase: 0,
    isHopping: false,
    nextHopTimer: 1.8,
    userControlling: false,
    lastPointerTime: 0,

    isNearGirl: false,
    cuddleTimer: 0,
    cuddleCount: 0,
    idlePhase: 0,
  });

  const [renderState, setRenderState] = useState({
    rabbitX: 28,
    rabbitFacing: 1,
    hopY: 0,
    isHopping: false,
    isNearGirl: false,
    cuddleCount: 0,
    girlFacing: -1,
    idlePhase: 0,
  });

  // Target update when user clicks or moves pointer along the bottom stage
  const updateTargetFromClientX = (clientX) => {
    if (!stageRef.current) return;
    const rect = stageRef.current.getBoundingClientRect();
    const pct = ((clientX - rect.left) / rect.width) * 100;
    const clamped = Math.max(12, Math.min(88, pct));
    const s = stateRef.current;
    s.rabbitTargetX = clamped;
    s.userControlling = true;
    s.lastPointerTime = performance.now();
  };

  const handlePointerMove = (e) => {
    updateTargetFromClientX(e.clientX);
  };

  const handlePointerDown = (e) => {
    updateTargetFromClientX(e.clientX);
  };

  // Keyboard controls for moving the rabbit (Arrow keys or A / D)
  useEffect(() => {
    const handleKeyDown = (e) => {
      const s = stateRef.current;
      if (e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'A') {
        s.rabbitTargetX = Math.max(12, s.rabbitX - 14);
        s.userControlling = true;
        s.lastPointerTime = performance.now();
      } else if (e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D') {
        s.rabbitTargetX = Math.min(88, s.rabbitX + 14);
        s.userControlling = true;
        s.lastPointerTime = performance.now();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // 60fps dynamic animation loop:
  // - Girl stays peacefully in the right corner, breathing gently, looking towards the rabbit
  // - Rabbit hops across the floor in parabolic arcs
  useAnimationFrame((time, delta) => {
    if (shouldReduceMotion) return;
    const dt = Math.min(delta / 1000, 0.05);
    const s = stateRef.current;

    s.idlePhase += dt * 2.8;

    // Return to autonomous hopping if user hasn't interacted for 3.2s
    if (s.userControlling && performance.now() - s.lastPointerTime > 3200) {
      s.userControlling = false;
    }

    const distToGirl = s.rabbitX - GIRL_X;
    const isVeryClose = Math.abs(distToGirl) < 7.8;

    // 1. CUDDLE STATE (Rabbit cuddling next to the little girl in the right corner)
    if (isVeryClose && !s.isHopping) {
      s.cuddleTimer += dt;
      if (!s.isNearGirl) {
        s.isNearGirl = true;
        s.cuddleCount += 1;
      }

      // Rabbit snuggles beside her looking towards her
      s.rabbitFacing = distToGirl >= 0 ? -1 : 1;

      // After 2.6s of cuddling, rabbit autonomously hops away to explore again
      if (!s.userControlling && s.cuddleTimer > 2.6) {
        s.cuddleTimer = 0;
        s.isNearGirl = false;
        // Hop back across to the left side
        s.rabbitTargetX = 20 + Math.random() * 35;
        s.nextHopTimer = 1.6;
      }
    } else {
      s.cuddleTimer = 0;
      s.isNearGirl = false;

      // 2. AUTONOMOUS IDLE HOPPING (when user is not moving the cursor)
      if (!s.userControlling) {
        s.nextHopTimer -= dt;
        if (s.nextHopTimer <= 0 && !s.isHopping) {
          // 45% chance to hop towards the girl in the right corner, 55% chance to roam
          if (Math.random() < 0.45) {
            s.rabbitTargetX = GIRL_X - 5.5;
            s.nextHopTimer = 3.8;
          } else {
            const roamX = 14 + Math.random() * 56;
            s.rabbitTargetX = roamX;
            s.nextHopTimer = 2.4 + Math.random() * 2;
          }
        }
      }

      // 3. MOVE RABBIT TOWARD TARGET WITH PARABOLIC HOP ARCS
      const diff = s.rabbitTargetX - s.rabbitX;
      if (Math.abs(diff) > 0.6) {
        s.rabbitFacing = diff > 0 ? 1 : -1;
        const hopSpeed = s.userControlling ? 34 : 24; // % per second
        const step = Math.sign(diff) * Math.min(Math.abs(diff) * 4.8, hopSpeed) * dt;
        s.rabbitX = Math.max(12, Math.min(88, s.rabbitX + step));
        s.hopPhase += dt * 14.5;
        s.isHopping = true;
      } else {
        s.isHopping = false;
        s.hopPhase = 0;
      }
    }

    const hopArcY = s.isHopping ? -Math.abs(Math.sin(s.hopPhase)) * 20 : 0;
    // Girl faces the rabbit: since girl is at right corner (84%), she normally faces left (-1)
    const girlFaceDirection = s.rabbitX >= GIRL_X ? 1 : -1;

    setRenderState({
      rabbitX: s.rabbitX,
      rabbitFacing: s.rabbitFacing,
      hopY: hopArcY,
      isHopping: s.isHopping,
      isNearGirl: s.isNearGirl,
      cuddleCount: s.cuddleCount,
      girlFacing: girlFaceDirection,
      idlePhase: s.idlePhase,
    });
  });

  return (
    <div
      ref={stageRef}
      className={styles.actorsPlayground}
      onPointerMove={handlePointerMove}
      onPointerDown={handlePointerDown}
      role="region"
      aria-label="Karakter interaktif: kelinci putih melompat, anak kecil di pojok kanan"
    >
      {/* Volumetric Gradients for Characters */}
      <svg className={styles.hiddenSvgDefs} aria-hidden="true">
        <defs>
          <radialGradient id="pg-skin-3d" cx="65%" cy="30%" r="65%">
            <stop offset="0%" stopColor="#FFF4E6" />
            <stop offset="48%" stopColor="#F7D5B8" />
            <stop offset="84%" stopColor="#DFAD8B" />
            <stop offset="100%" stopColor="#C48E6A" />
          </radialGradient>
          <linearGradient id="pg-limb-3d" x1="80%" y1="15%" x2="20%" y2="85%">
            <stop offset="0%" stopColor="#FDE8D2" />
            <stop offset="55%" stopColor="#EBBFA0" />
            <stop offset="100%" stopColor="#C99573" />
          </linearGradient>
          <radialGradient id="pg-hair-3d" cx="68%" cy="24%" r="68%">
            <stop offset="0%" stopColor="#6E4E3E" />
            <stop offset="30%" stopColor="#3E2A20" />
            <stop offset="75%" stopColor="#241711" />
            <stop offset="100%" stopColor="#140C08" />
          </radialGradient>
          <linearGradient id="pg-dress-3d" x1="80%" y1="10%" x2="20%" y2="90%">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="50%" stopColor="#F4EFE2" />
            <stop offset="85%" stopColor="#DCD4C0" />
            <stop offset="100%" stopColor="#C2B8A3" />
          </linearGradient>
          <radialGradient id="pg-rabbit-3d" cx="68%" cy="26%" r="68%">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="50%" stopColor="#F6F2E8" />
            <stop offset="85%" stopColor="#DBD4C3" />
            <stop offset="100%" stopColor="#BFB6A2" />
          </radialGradient>
        </defs>
      </svg>

      {/* ====================================================================
          CHARACTERS LAYER (Clean Canvas, Grass Removed as Requested):
          - The Girl: Stays peacefully in the RIGHT CORNER at 84% ("pojok kanan aja")
          - The Rabbit: Hops dynamically across the bottom ("bisa bergerak")
         ==================================================================== */}
      <div className={styles.actorsTrack}>
        {/* LITTLE GIRL IN THE RIGHT CORNER (Looks left towards rabbit, pets when close) */}
        <div
          className={styles.girlFixedActor}
          style={{
            left: `${GIRL_X}%`,
            transform: `translate3d(-50%, ${renderState.isNearGirl ? 3 : 0}px, 0) scaleX(${renderState.girlFacing})`,
          }}
        >
          <GirlStationaryCharacter
            isNearRabbit={renderState.isNearGirl}
            idlePhase={renderState.idlePhase}
          />

          {/* Floating celebration hearts & sparkles when rabbit cuddles beside her! */}
          <AnimatePresence>
            {renderState.isNearGirl && (
              <motion.div
                key={`cuddle-fx-${renderState.cuddleCount}`}
                className={styles.catchHearts}
                style={{ transform: `scaleX(${renderState.girlFacing})` }}
                initial={{ opacity: 0, y: 10, scale: 0.5 }}
                animate={{ opacity: 1, y: -20, scale: 1 }}
                exit={{ opacity: 0, y: -36, scale: 0.8 }}
                transition={{ duration: 0.45, ease: 'easeOut' }}
              >
                <span className={styles.heartIcon}>♥</span>
                <span className={styles.sparkleIcon}>✦</span>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* 3D WHITE RABBIT (Hops freely across the floor & cuddles with the girl) */}
        <div
          className={styles.rabbitActor}
          style={{
            left: `${renderState.rabbitX}%`,
            transform: `translate3d(-50%, ${renderState.hopY}px, 0) scaleX(${renderState.rabbitFacing})`,
          }}
        >
          <Rabbit3DCharacter
            isHopping={renderState.isHopping}
            isNearGirl={renderState.isNearGirl}
          />
        </div>
      </div>
    </div>
  );
}

// ============================================================================
// STATIONARY LITTLE GIRL CHARACTER (Stationed in right corner, pets bunny when close)
// ============================================================================
function GirlStationaryCharacter({ isNearRabbit, idlePhase }) {
  const breatheY = Math.sin(idlePhase) * 2;
  const torsoTilt = isNearRabbit ? 12 : 2;
  const armReachAngle = isNearRabbit ? -46 : -12 + Math.cos(idlePhase) * 4;

  return (
    <svg viewBox="0 0 130 165" className={styles.girlSvg} aria-hidden="true">
      {/* Soft Ground Contact Shadow on Clean Floor */}
      <ellipse
        cx="65"
        cy="154"
        rx={isNearRabbit ? 26 : 22}
        ry="4.5"
        fill="#14281A"
        opacity="0.18"
      />

      <g
        transform={`translate(0, ${breatheY}) rotate(${torsoTilt} 65 110)`}
        style={{ transition: 'transform 0.28s ease-out' }}
      >
        {/* Back Arm */}
        <g transform={`rotate(${isNearRabbit ? -32 : -10} 68 78)`}>
          <path
            d="M68 78 C74 88, 82 95, 92 94"
            fill="none"
            stroke="#D9A887"
            strokeWidth="8"
            strokeLinecap="round"
          />
          <circle cx="93" cy="94" r="4.8" fill="#D9A887" />
        </g>

        {/* Legs resting peacefully */}
        <g>
          <path
            d="M60 114 L58 143"
            fill="none"
            stroke="#D9A887"
            strokeWidth="9.5"
            strokeLinecap="round"
          />
          <ellipse cx="61" cy="146" rx="6.5" ry="3.8" fill="#D9A887" />

          <path
            d="M70 114 L72 143"
            fill="none"
            stroke="url(#pg-limb-3d)"
            strokeWidth="9.5"
            strokeLinecap="round"
          />
          <ellipse cx="75" cy="146" rx="6.5" ry="3.8" fill="url(#pg-skin-3d)" />
        </g>

        {/* Sculpted 3D Cream-White Linen Dress */}
        <path
          d="M48 72 C56 68, 74 68, 82 72 C90 92, 94 112, 88 120 C72 125, 54 125, 40 120 C34 112, 40 92, 48 72 Z"
          fill="url(#pg-dress-3d)"
        />
        {/* Dress Folds */}
        <path
          d="M56 82 C57 96, 54 108, 51 118 M74 82 C75 96, 78 108, 80 118"
          fill="none"
          stroke="#CEC6B2"
          strokeWidth="2"
          strokeLinecap="round"
        />

        {/* Front Arm (Reaches forward warmly to pet bunny when close) */}
        <g
          transform={`rotate(${armReachAngle} 58 80)`}
          style={{ transition: 'transform 0.28s ease-out' }}
        >
          <path
            d="M58 80 C66 92, 78 100, 92 98"
            fill="none"
            stroke="url(#pg-limb-3d)"
            strokeWidth="9"
            strokeLinecap="round"
          />
          <circle cx="93" cy="98" r="5.2" fill="url(#pg-skin-3d)" />
        </g>

        {/* Head & Short Bob Hair */}
        <g transform={`rotate(${isNearRabbit ? 8 : 0} 65 48)`}>
          {/* Bob Hair Back */}
          <path
            d="M38 50 C34 26, 48 12, 66 12 C84 12, 98 26, 94 50 C96 60, 88 66, 78 64 L52 64 C42 66, 36 60, 38 50 Z"
            fill="url(#pg-hair-3d)"
          />
          {/* 3D Sculpted Face */}
          <ellipse cx="68" cy="46" rx="22" ry="20" fill="url(#pg-skin-3d)" />
          {/* Rosy Blush Cheeks */}
          <ellipse cx="56" cy="51" rx="5" ry="3.5" fill="#E88D82" opacity="0.55" />
          <ellipse cx="81" cy="51" rx="5" ry="3.5" fill="#E88D82" opacity="0.55" />

          {/* Expressive Eyes (Happy curved eyes when petting rabbit, glossy open eyes otherwise) */}
          {isNearRabbit ? (
            <g>
              <path
                d="M57 44 Q61 39 65 44"
                fill="none"
                stroke="#1E1410"
                strokeWidth="2.2"
                strokeLinecap="round"
              />
              <path
                d="M75 44 Q79 39 83 44"
                fill="none"
                stroke="#1E1410"
                strokeWidth="2.2"
                strokeLinecap="round"
              />
            </g>
          ) : (
            <g>
              <ellipse cx="61" cy="44" rx="2.6" ry="3" fill="#1E1410" />
              <circle cx="61.9" cy="43" r="1" fill="#FFFFFF" />
              <ellipse cx="79" cy="44" rx="2.6" ry="3" fill="#1E1410" />
              <circle cx="79.9" cy="43" r="1" fill="#FFFFFF" />
            </g>
          )}

          {/* Joyful Smile */}
          <path
            d={isNearRabbit ? 'M66 52 Q71 58 76 52' : 'M67 52 Q71 55 75 52'}
            fill="none"
            stroke="#824F42"
            strokeWidth="1.8"
            strokeLinecap="round"
          />

          {/* Bob Bangs */}
          <path
            d="M44 39 C46 22, 56 16, 67 16 C78 16, 88 22, 91 39 C84 30, 79 36, 73 28 C70 36, 63 36, 60 28 C54 36, 49 30, 44 39 Z"
            fill="url(#pg-hair-3d)"
          />
          {/* Hair Sheen */}
          <path
            d="M54 20 C64 17, 76 19, 84 28"
            fill="none"
            stroke="#8C6852"
            strokeWidth="2"
            strokeLinecap="round"
            opacity="0.6"
          />
        </g>
      </g>
    </svg>
  );
}

// ============================================================================
// 3D WHITE RABBIT CHARACTER (Hopping / Ear-Twitching / Cuddling)
// ============================================================================
function Rabbit3DCharacter({ isHopping, isNearGirl }) {
  const stretchAngle = isHopping ? -14 : isNearGirl ? -6 : 0;

  return (
    <svg viewBox="0 0 90 85" className={styles.rabbitSvg} aria-hidden="true">
      {/* Soft Ground Contact Shadow on Clean Floor */}
      <ellipse
        cx="46"
        cy="76"
        rx={isHopping ? 16 : 22}
        ry="3.8"
        fill="#14281A"
        opacity={isHopping ? 0.1 : 0.18}
      />

      <g transform={`rotate(${stretchAngle} 45 56)`}>
        {/* Fluffy Round Tail */}
        <circle cx="20" cy="58" r="6.5" fill="url(#pg-rabbit-3d)" />

        {/* Sculpted 3D Bunny Body */}
        <path
          d="M22 62 C20 44, 36 38, 52 42 C62 46, 64 58, 58 66 L24 66 C18 66, 18 60, 22 62 Z"
          fill="url(#pg-rabbit-3d)"
        />
        {/* Sunlit back rim */}
        <path
          d="M28 42 C38 39, 50 41, 57 48"
          fill="none"
          stroke="#FFFFFF"
          strokeWidth="2"
          strokeLinecap="round"
        />

        {/* Paws */}
        <ellipse cx="58" cy="66" rx="6" ry="3.2" fill="url(#pg-rabbit-3d)" />
        <ellipse cx="30" cy="66" rx="7" ry="3.5" fill="#E5DFD0" />

        {/* Long 3D Bunny Ears (perk up when hopping, wiggle when near girl) */}
        <motion.g
          style={{ originX: '54px', originY: '36px' }}
          animate={
            isNearGirl
              ? { rotateZ: [-8, 10, -8] }
              : isHopping
              ? { rotateZ: [-14, -4, -14] }
              : { rotateZ: [0, -6, 2, 0] }
          }
          transition={{
            duration: isNearGirl ? 0.5 : isHopping ? 0.35 : 2.4,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        >
          <ellipse
            cx="48"
            cy="22"
            rx="4.2"
            ry="13.5"
            transform="rotate(-18 48 22)"
            fill="#DFD9C8"
          />
          <ellipse
            cx="54"
            cy="22"
            rx="4.5"
            ry="14"
            transform="rotate(-8 54 22)"
            fill="url(#pg-rabbit-3d)"
          />
          <ellipse
            cx="54"
            cy="23"
            rx="2.2"
            ry="9"
            transform="rotate(-8 54 23)"
            fill="#E59890"
          />
        </motion.g>

        {/* 3D Bunny Head */}
        <ellipse
          cx="58"
          cy="44"
          rx="13"
          ry="11"
          transform="rotate(10 58 44)"
          fill="url(#pg-rabbit-3d)"
        />
        {/* Cheek blush, glossy eye & pink nose */}
        <circle cx="63" cy="47" r="3" fill="#EAA39B" opacity="0.5" />
        <circle cx="62" cy="42" r="2.2" fill="#1F1612" />
        <circle cx="62.7" cy="41.3" r="0.8" fill="#FFFFFF" />
        <ellipse cx="69.5" cy="44.5" rx="2" ry="1.4" fill="#E08B84" />
      </g>
    </svg>
  );
}
