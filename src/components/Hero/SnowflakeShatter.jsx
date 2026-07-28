import { ARM_ANGLES, FRAGMENTS, CORE_PATH } from './snowflakeFragments';
import styles from './Hero.module.css';

function easeInOutCubic(t) {
  return t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2;
}

export default function SnowflakeShatter({ progress }) {
  const coreOpacity = 1 - Math.min(Math.max((progress - 0.5) / 0.5, 0), 1);

  return (
    <svg className={styles.snowflakeSvg} viewBox="-200 -200 400 400" aria-hidden="true">
      <g style={{ opacity: coreOpacity }}>
        <path d={CORE_PATH} className={styles.flakeCore} />
      </g>

      {ARM_ANGLES.map((angle) => (
        <g key={angle} transform={`rotate(${angle})`}>
          {FRAGMENTS.map((frag) => {
            const t = Math.min(
              Math.max((progress - frag.startAt) / (1 - frag.startAt), 0),
              1
            );
            const eased = easeInOutCubic(t);

            return (
              <g
                key={frag.id}
                style={{
                  transform: `translate(${frag.distX * eased}px, ${frag.distY * eased}px) rotate(${frag.rot * eased}deg)`,
                  opacity: 1 - eased,
                }}
              >
                <path d={frag.d} className={styles.flakeLine} />
                {frag.sparkle && (
                  <circle
                    cx={frag.sparkle.cx}
                    cy={frag.sparkle.cy}
                    r={frag.sparkle.r}
                    className={styles.flakeSparkle}
                  />
                )}
              </g>
            );
          })}
        </g>
      ))}
    </svg>
  );
}
