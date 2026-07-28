// A single detailed snowflake arm, drawn in local space with the arm
// pointing "up" (toward negative Y from the center at 0,0). The whole
// snowflake is built by rendering this same arm 6 times, each rotated
// 60deg further, giving the usual 6-fold ice-crystal symmetry.
export const ARM_ANGLES = [0, 60, 120, 180, 240, 300];

// Each fragment is one breakable piece of an arm. On scroll, every fragment
// flies outward/tumbles away independently (staggered by `startAt`, a
// fraction of the overall scroll progress at which that piece starts
// moving), so the flake reads as shattering into many pieces rather than
// one solid shape sliding away.
export const FRAGMENTS = [
  {
    id: 'tip',
    d: 'M0,-70 L0,-165 M0,-165 L-14,-180 M0,-165 L14,-180',
    sparkle: { cx: 0, cy: -173, r: 3 },
    distX: 16,
    distY: -66,
    rot: 34,
    startAt: 0.04,
  },
  {
    id: 'branchUpper',
    d: 'M0,-112 L-24,-140 M0,-112 L24,-140',
    sparkle: { cx: 0, cy: -122, r: 2.2 },
    distX: 28,
    distY: -26,
    rot: 44,
    startAt: 0.2,
  },
  {
    id: 'branchLower',
    d: 'M0,-50 L-30,-84 M0,-50 L30,-84',
    distX: -24,
    distY: -30,
    rot: -40,
    startAt: 0.32,
  },
  {
    id: 'stem',
    d: 'M0,0 L0,-70',
    distX: -10,
    distY: -34,
    rot: -22,
    startAt: 0.42,
  },
];

// Small hexagonal core at the very center, shared by all 6 arms. It stays
// put a little longer than the arms before dissolving, like the last bit
// of ice to let go.
export const CORE_PATH = 'M16,0 L8,13.9 L-8,13.9 L-16,0 L-8,-13.9 L8,-13.9 Z';
