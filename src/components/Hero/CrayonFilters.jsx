// Hidden SVG filter library that gives the hero lettering and shapes a
// hand-painted crayon / watercolor look (rough edges, blotchy pigment,
// paper-tooth grain) — inspired by the "GUSTER" reference artwork.
//
// Every letter gets one of several filters with different noise seeds so
// the texture never visibly repeats from letter to letter.

import { LETTER_FILTER_IDS, SHAPE_FILTER_IDS } from './crayonConstants';

function LetterFilter({ id, seed }) {
  return (
    <filter
      id={id}
      x="-15%"
      y="-15%"
      width="130%"
      height="130%"
      colorInterpolationFilters="sRGB"
    >
      {/* 1. Wobbly, hand-cut edges */}
      <feTurbulence type="fractalNoise" baseFrequency="0.04" numOctaves="2" seed={seed} result="warp" />
      <feDisplacementMap
        in="SourceGraphic"
        in2="warp"
        scale="5"
        xChannelSelector="R"
        yChannelSelector="G"
        result="rough"
      />

      {/* 2. Watercolor pigment blotches: pale lime highlights + deeper green pools */}
      <feTurbulence type="fractalNoise" baseFrequency="0.016" numOctaves="3" seed={seed + 20} result="blotch" />
      <feColorMatrix
        in="blotch"
        type="matrix"
        values="0 0 0 0 0.80  0 0 0 0 0.87  0 0 0 0 0.58  2.4 0 0 0 -1.05"
        result="tint"
      />
      <feComposite in="tint" in2="rough" operator="atop" result="painted" />
      <feColorMatrix
        in="blotch"
        type="matrix"
        values="0 0 0 0 0.20  0 0 0 0 0.45  0 0 0 0 0.34  0 2.6 0 0 -1.45"
        result="shade"
      />
      <feComposite in="shade" in2="painted" operator="atop" result="pigment" />

      {/* 3. Crayon streaks + paper tooth knocked out of the alpha channel */}
      <feTurbulence type="fractalNoise" baseFrequency="0.9 0.07" numOctaves="2" seed={seed + 40} result="streak" />
      <feColorMatrix
        in="streak"
        type="matrix"
        values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 -1.8 1.75"
        result="streakMask"
      />
      <feComposite in="pigment" in2="streakMask" operator="in" result="streaked" />
      <feTurbulence type="fractalNoise" baseFrequency="1.1" numOctaves="1" seed={seed + 60} result="grain" />
      <feColorMatrix
        in="grain"
        type="matrix"
        values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 -2.4 2.15"
        result="grainMask"
      />
      <feComposite in="streaked" in2="grainMask" operator="in" />
    </filter>
  );
}

// Colour-agnostic version for the pink / yellow shapes: keeps the source
// colour, adds soft lighter patches and the same grainy paper tooth.
function ShapeFilter({ id, seed }) {
  return (
    <filter
      id={id}
      x="-20%"
      y="-20%"
      width="140%"
      height="140%"
      colorInterpolationFilters="sRGB"
    >
      <feTurbulence type="fractalNoise" baseFrequency="0.06" numOctaves="2" seed={seed} result="warp" />
      <feDisplacementMap
        in="SourceGraphic"
        in2="warp"
        scale="3"
        xChannelSelector="R"
        yChannelSelector="G"
        result="rough"
      />
      <feTurbulence type="fractalNoise" baseFrequency="0.05" numOctaves="2" seed={seed + 10} result="blotch" />
      <feColorMatrix
        in="blotch"
        type="matrix"
        values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  1.9 0 0 0 -0.85"
        result="light"
      />
      <feComposite in="light" in2="rough" operator="atop" result="painted" />
      <feTurbulence type="fractalNoise" baseFrequency="1.2" numOctaves="1" seed={seed + 30} result="grain" />
      <feColorMatrix
        in="grain"
        type="matrix"
        values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 -2.6 2.2"
        result="grainMask"
      />
      <feComposite in="painted" in2="grainMask" operator="in" />
    </filter>
  );
}

export default function CrayonFilters({ className }) {
  return (
    <svg className={className} aria-hidden="true" focusable="false">
      <defs>
        {LETTER_FILTER_IDS.map((id, i) => (
          <LetterFilter key={id} id={id} seed={i * 7 + 3} />
        ))}
        {SHAPE_FILTER_IDS.map((id, i) => (
          <ShapeFilter key={id} id={id} seed={i * 11 + 5} />
        ))}
      </defs>
    </svg>
  );
}
