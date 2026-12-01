import { motion, useReducedMotion } from 'framer-motion';

// ============================================================================
// ULTRA-REALISTIC 3D FLYING BIRDS (Zero flat paper filter; pure volumetric 3D)
// 1. Swallow3D: Sleek, aerodynamic swallow with fork tail & articulated wings
// 2. Robin3D: Charming songbird with vibrant russet-orange breast & plumage depth
// ============================================================================
export function BotanicalSvg({
  kind = 'swallowPrimary',
  className,
  flapDuration = 0.45,
  flapDelay = 0,
}) {
  const shouldReduceMotion = useReducedMotion();
  const uid = `${kind}-realistic-3d`;

  if (kind === 'robinFlight') {
    return (
      <svg viewBox="0 0 140 110" className={className} aria-hidden="true">
        <defs>
          {/* Volumetric 3D Torso Gradient */}
          <radialGradient id={`robin-body-${uid}`} cx="68%" cy="32%" r="70%">
            <stop offset="0%" stopColor="#A7724E" />
            <stop offset="42%" stopColor="#784728" />
            <stop offset="82%" stopColor="#4A2612" />
            <stop offset="100%" stopColor="#2A1208" />
          </radialGradient>

          {/* Glowing Orange-Red Robin Breast (Spherical 3D shading) */}
          <radialGradient id={`robin-breast-${uid}`} cx="74%" cy="26%" r="68%">
            <stop offset="0%" stopColor="#FFA67A" />
            <stop offset="35%" stopColor="#EA5E35" />
            <stop offset="78%" stopColor="#BA3816" />
            <stop offset="100%" stopColor="#7C1E08" />
          </radialGradient>

          {/* Near Wing Feathered 3D Gradient */}
          <linearGradient id={`robin-wing-near-${uid}`} x1="85%" y1="5%" x2="15%" y2="95%">
            <stop offset="0%" stopColor="#B6835F" />
            <stop offset="38%" stopColor="#6E4023" />
            <stop offset="80%" stopColor="#3F200E" />
            <stop offset="100%" stopColor="#200E06" />
          </linearGradient>

          {/* Far Wing Shadow Gradient */}
          <linearGradient id={`robin-wing-far-${uid}`} x1="80%" y1="0%" x2="20%" y2="100%">
            <stop offset="0%" stopColor="#5E351C" />
            <stop offset="60%" stopColor="#361B0A" />
            <stop offset="100%" stopColor="#1B0B04" />
          </linearGradient>

          {/* Cream Underbelly */}
          <linearGradient id={`robin-belly-${uid}`} x1="50%" y1="0%" x2="50%" y2="100%">
            <stop offset="0%" stopColor="#FAF5E8" />
            <stop offset="65%" stopColor="#E6DCBF" />
            <stop offset="100%" stopColor="#C4B796" />
          </linearGradient>
        </defs>

        <g>
          {/* 1. FAR WING (Flapping in 3D perspective behind the torso) */}
          <motion.g
            style={{ originX: '70px', originY: '52px' }}
            animate={
              shouldReduceMotion
                ? undefined
                : {
                    rotate: [-18, 30, -18],
                    scaleY: [1, 0.32, 1],
                  }
            }
            transition={
              shouldReduceMotion
                ? undefined
                : {
                    duration: flapDuration,
                    delay: flapDelay,
                    repeat: Infinity,
                    ease: 'easeInOut',
                  }
            }
          >
            {/* Far Wing Flight Feathers */}
            <path
              d="M68 50 C58 24, 36 8, 14 16 C26 30, 44 42, 60 52 Z"
              fill={`url(#robin-wing-far-${uid})`}
            />
            {/* Far Wing Covert Layer */}
            <path
              d="M66 50 C58 34, 46 22, 32 26 C42 36, 54 44, 62 52 Z"
              fill="#422210"
              opacity="0.8"
            />
          </motion.g>

          {/* 2. TAIL FEATHERS (3D layered plumage) */}
          <g>
            <path
              d="M44 58 L12 70 L28 60 L16 80 L48 64 Z"
              fill="#3A1C0E"
            />
            <path
              d="M44 58 L18 72 L32 62 L48 64 Z"
              fill="#522A16"
              opacity="0.85"
            />
          </g>

          {/* 3. VOLUMETRIC ROUNDED TORSO */}
          <path
            d="M42 58 C56 44, 82 42, 102 48 C90 66, 62 70, 42 58 Z"
            fill={`url(#robin-body-${uid})`}
          />

          {/* 4. SOFT CREAM UNDERBELLY (Rounded 3D depth) */}
          <path
            d="M52 60 C68 56, 84 56, 92 53 C82 67, 64 69, 52 60 Z"
            fill={`url(#robin-belly-${uid})`}
          />

          {/* 5. VIBRANT ORANGE-RED ROBIN BREAST & FACE */}
          <path
            d="M80 44 C90 39, 102 42, 102 52 C94 59, 84 58, 80 44 Z"
            fill={`url(#robin-breast-${uid})`}
          />
          {/* Subtle throat highlight */}
          <path
            d="M84 46 C90 43, 98 44, 98 49 C94 54, 87 53, 84 46 Z"
            fill="#FF8C5A"
            opacity="0.65"
          />

          {/* 6. SUNLIT RIM HIGHLIGHT on Crown and Back */}
          <path
            d="M62 45 C76 40, 92 41, 100 45"
            fill="none"
            stroke="#FFF4D0"
            strokeWidth="2.2"
            strokeLinecap="round"
            opacity="0.85"
          />

          {/* 7. NEAR WING (Articulated 3D flap with layered feather plumage) */}
          <motion.g
            style={{ originX: '74px', originY: '54px' }}
            animate={
              shouldReduceMotion
                ? undefined
                : {
                    rotate: [24, -34, 24],
                    scaleY: [0.95, 0.22, 0.95],
                  }
            }
            transition={
              shouldReduceMotion
                ? undefined
                : {
                    duration: flapDuration,
                    delay: flapDelay,
                    repeat: Infinity,
                    ease: 'easeInOut',
                  }
            }
          >
            {/* Primary Flight Feathers */}
            <path
              d="M72 52 C84 24, 108 10, 128 18 C112 38, 94 50, 74 58 Z"
              fill={`url(#robin-wing-near-${uid})`}
            />
            {/* Secondary Covert Layer (Adds tangible 3D wing thickness) */}
            <path
              d="M74 52 C82 34, 98 24, 114 28 C102 42, 88 50, 76 56 Z"
              fill="#8A512D"
              opacity="0.88"
            />
            {/* Leading Edge Specular Rim */}
            <path
              d="M76 50 C86 26, 108 14, 126 19"
              fill="none"
              stroke="#FFF2CC"
              strokeWidth="2"
              strokeLinecap="round"
              opacity="0.8"
            />
            {/* Feather Separation Lines */}
            <path
              d="M102 30 L118 24 M94 38 L110 32 M86 46 L102 40"
              fill="none"
              stroke="#3D1D0C"
              strokeWidth="1.2"
              strokeLinecap="round"
              opacity="0.45"
            />
          </motion.g>

          {/* 8. HEAD DETAILS: Slender Beak & Glossy Glass Eye */}
          <polygon points="101,46 115,44 102,51" fill="#1F1510" />
          {/* Beak rim sheen */}
          <line x1="102" y1="46" x2="114" y2="44" stroke="#8C6E5A" strokeWidth="1" strokeLinecap="round" />
          {/* 3D Eyeball */}
          <circle cx="94" cy="46" r="2.6" fill="#140E0A" />
          {/* Specular Catchlight */}
          <circle cx="94.9" cy="45.2" r="0.9" fill="#FFFFFF" />
          <circle cx="93.6" cy="46.8" r="0.4" fill="#FFFFFF" opacity="0.6" />
        </g>
      </svg>
    );
  }

  // ==========================================================================
  // SWALLOW 3D: Streamlined Aerodynamic Fuselage & Scissor Fork Tail
  // ==========================================================================
  return (
    <svg viewBox="0 0 140 110" className={className} aria-hidden="true">
      <defs>
        {/* Iridescent Deep Indigo-Teal 3D Body Gradient */}
        <radialGradient id={`swallow-body-${uid}`} cx="70%" cy="30%" r="72%">
          <stop offset="0%" stopColor="#5E8C82" />
          <stop offset="40%" stopColor="#355850" />
          <stop offset="78%" stopColor="#1B332E" />
          <stop offset="100%" stopColor="#0B1A17" />
        </radialGradient>

        {/* Near Wing Gradient with Plumage Depth */}
        <linearGradient id={`swallow-wing-near-${uid}`} x1="88%" y1="0%" x2="12%" y2="100%">
          <stop offset="0%" stopColor="#7BAA9F" />
          <stop offset="42%" stopColor="#436C62" />
          <stop offset="80%" stopColor="#223D37" />
          <stop offset="100%" stopColor="#0E1D1A" />
        </linearGradient>

        {/* Far Wing Shadow Gradient */}
        <linearGradient id={`swallow-wing-far-${uid}`} x1="82%" y1="0%" x2="18%" y2="100%">
          <stop offset="0%" stopColor="#456C63" />
          <stop offset="55%" stopColor="#25423C" />
          <stop offset="100%" stopColor="#0E1E1B" />
        </linearGradient>

        {/* Cream-White Silky Underbelly */}
        <linearGradient id={`swallow-belly-${uid}`} x1="50%" y1="0%" x2="50%" y2="100%">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="55%" stopColor="#F2ECE0" />
          <stop offset="100%" stopColor="#D5CBB9" />
        </linearGradient>

        {/* Rich Crimson-Rust Swallow Throat */}
        <radialGradient id={`swallow-throat-${uid}`} cx="70%" cy="30%" r="65%">
          <stop offset="0%" stopColor="#FF7A5C" />
          <stop offset="55%" stopColor="#D94E34" />
          <stop offset="100%" stopColor="#8F2512" />
        </radialGradient>
      </defs>

      <g>
        {/* 1. FAR WING (Articulated 3D flap with aerodynamic sweep) */}
        <motion.g
          style={{ originX: '66px', originY: '50px' }}
          animate={
            shouldReduceMotion
              ? undefined
              : {
                  rotate: [-16, 28, -16],
                  scaleY: [1, 0.3, 1],
                }
            }
          transition={
            shouldReduceMotion
              ? undefined
              : {
                  duration: flapDuration,
                  delay: flapDelay,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }
          }
        >
          {/* Primary Outer Wing */}
          <path
            d="M64 48 C52 22, 30 6, 8 12 C24 28, 42 42, 56 50 Z"
            fill={`url(#swallow-wing-far-${uid})`}
          />
          {/* Inner Covert Thickness */}
          <path
            d="M62 48 C52 30, 38 18, 22 22 C34 32, 48 42, 58 50 Z"
            fill="#1B332E"
            opacity="0.75"
          />
        </motion.g>

        {/* 2. ICONIC FORKED SCISSOR TAIL (Distinctive outer streamers) */}
        <g>
          <path
            d="M46 56 L8 72 L28 60 L14 84 L50 62 Z"
            fill="#152B26"
          />
          {/* Tail streamer specular catchlight */}
          <path
            d="M46 56 L10 72 L26 60 L16 82 L48 62 Z"
            fill="#27463E"
            opacity="0.8"
          />
        </g>

        {/* 3. SLEEK AERODYNAMIC 3D FUSELAGE */}
        <path
          d="M44 56 C58 42, 84 40, 104 47 C88 60, 64 64, 44 56 Z"
          fill={`url(#swallow-body-${uid})`}
        />

        {/* 4. SILKY CREAM UNDERBELLY */}
        <path
          d="M54 58 C68 53, 84 53, 94 50 C82 62, 66 64, 54 58 Z"
          fill={`url(#swallow-belly-${uid})`}
        />

        {/* 5. VIBRANT RUST-RED THROAT PATCH */}
        <path
          d="M86 45 C94 41, 102 43, 102 49 C96 54, 88 53, 86 45 Z"
          fill={`url(#swallow-throat-${uid})`}
        />

        {/* 6. SPECULAR CROWN & DORSAL HIGHLIGHT */}
        <path
          d="M60 44 C74 39, 90 40, 100 44"
          fill="none"
          stroke="#E6F4EF"
          strokeWidth="2.2"
          strokeLinecap="round"
          opacity="0.85"
        />

        {/* 7. NEAR WING (Articulated 3D flap with aerodynamic taper) */}
        <motion.g
          style={{ originX: '70px', originY: '52px' }}
          animate={
            shouldReduceMotion
              ? undefined
              : {
                  rotate: [20, -32, 20],
                  scaleY: [1, 0.22, 1],
                }
          }
          transition={
            shouldReduceMotion
              ? undefined
              : {
                  duration: flapDuration,
                  delay: flapDelay,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }
          }
        >
          {/* Primary Scythe Flight Feathers */}
          <path
            d="M68 50 C80 22, 104 8, 126 14 C110 32, 92 48, 72 54 Z"
            fill={`url(#swallow-wing-near-${uid})`}
          />
          {/* Secondary Covert Mantle */}
          <path
            d="M70 50 C80 30, 98 18, 114 24 C100 38, 86 46, 72 52 Z"
            fill="#568076"
            opacity="0.82"
          />
          {/* Leading Edge Sunlit Rim */}
          <path
            d="M72 48 C82 24, 104 11, 124 15"
            fill="none"
            stroke="#E9F7F2"
            strokeWidth="2.2"
            strokeLinecap="round"
            opacity="0.88"
          />
          {/* Aerodynamic Feather Grooves */}
          <path
            d="M98 28 L116 20 M90 36 L108 28 M82 44 L100 36"
            fill="none"
            stroke="#172D27"
            strokeWidth="1.2"
            strokeLinecap="round"
            opacity="0.4"
          />
        </motion.g>

        {/* 8. SHARP AERODYNAMIC BEAK & GLOSSY EYE */}
        <polygon points="103,45 116,42 104,49" fill="#141E1C" />
        <line x1="104" y1="45" x2="115" y2="42" stroke="#688C82" strokeWidth="0.9" strokeLinecap="round" />
        {/* Glossy 3D Eye */}
        <circle cx="96" cy="45" r="2.4" fill="#0C1412" />
        <circle cx="96.8" cy="44.2" r="0.8" fill="#FFFFFF" />
        <circle cx="95.6" cy="45.6" r="0.3" fill="#FFFFFF" opacity="0.6" />
      </g>
    </svg>
  );
}
