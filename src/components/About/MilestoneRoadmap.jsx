import { useRef, useState } from 'react';
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from 'framer-motion';
import Icon from '../Icon/Icon';
import { experience } from '../../data/experience';
import styles from './MilestoneRoadmap.module.css';

const FILTERS = [
  { id: 'all', label: 'ALL' },
  { id: 'ongoing', label: 'ACTIVE' },
  { id: 'completed', label: 'COMPLETED' },
];

const SWARM_CURSORS = [
  { id: 'c1', top: '8%', right: '7%', rotate: -14, xRange: [10, -14], yRange: [-8, 12] },
  { id: 'c2', top: '16%', right: '14%', rotate: 18, xRange: [-8, 12], yRange: [-10, 8] },
  { id: 'c3', bottom: '10%', right: '5%', rotate: -22, xRange: [12, -10], yRange: [10, -12] },
  { id: 'c4', bottom: '18%', left: '3%', rotate: 28, xRange: [-12, 10], yRange: [8, -10] },
];

const SECONDARY_DOTS = Array.from({ length: 20 }, (_, i) => i);

export default function MilestoneRoadmap() {
  const [activeFilter, setActiveFilter] = useState('all');
  const [expandedIds, setExpandedIds] = useState(() => new Set([experience[0]?.id]));
  const stageRef = useRef(null);
  const shouldReduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: stageRef,
    offset: ['start end', 'end start'],
  });

  const ongoingCount = experience.filter((item) => item.status === 'ongoing').length;
  const completedCount = experience.filter((item) => item.status !== 'ongoing').length;

  const counts = {
    all: experience.length,
    ongoing: ongoingCount,
    completed: completedCount,
  };

  const visibleItems =
    activeFilter === 'all'
      ? experience
      : experience.filter((item) =>
          activeFilter === 'ongoing'
            ? item.status === 'ongoing'
            : item.status !== 'ongoing',
        );

  const toggleExpand = (id) => {
    setExpandedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  };

  return (
    <div ref={stageRef} className={styles.scheduleStage}>
      {/* Floating Decorative Cursor Arrows (subtle Karol Ortyl cursor-swarm nod) */}
      <div className={styles.swarmLayer} aria-hidden="true">
        {SWARM_CURSORS.map((cursor) => (
          <FloatingCursorGlyph
            key={cursor.id}
            cursor={cursor}
            scrollYProgress={scrollYProgress}
            shouldReduceMotion={shouldReduceMotion}
          />
        ))}
      </div>

      {/* Stage Top Utility Bar: Filter Pills + Secondary Dotted Indicator */}
      <div className={styles.stageHeader}>
        <div className={styles.filterGroup} role="group" aria-label="Filter experience milestones">
          {FILTERS.map((filter) => {
            const isActive = activeFilter === filter.id;
            const countLabel = String(counts[filter.id]).padStart(2, '0');
            return (
              <button
                key={filter.id}
                type="button"
                className={`${styles.filterPill} ${isActive ? styles.filterPillActive : ''}`}
                aria-pressed={isActive}
                onClick={() => setActiveFilter(filter.id)}
              >
                <span>{filter.label}</span>
                <span className={styles.filterCount}>{countLabel}</span>
              </button>
            );
          })}
        </div>

        {/* Karol Ortyl-inspired secondary 20-dot indicator */}
        <div className={styles.secondaryDots} aria-hidden="true">
          {SECONDARY_DOTS.map((dotIdx) => (
            <span
              key={dotIdx}
              className={`${styles.dotItem} ${
                dotIdx < (activeFilter === 'all' ? 20 : 12) ? styles.dotItemLit : ''
              }`}
            />
          ))}
        </div>
      </div>

      {/* Time-Stamped Schedule Rows */}
      <div className={styles.scheduleList} role="list">
        {visibleItems.map((item, idx) => {
          const isOngoing = item.status === 'ongoing';
          const isExpanded = expandedIds.has(item.id);
          const panelId = `milestone-panel-${item.id}`;

          return (
            <article
              key={item.id}
              role="listitem"
              className={`${styles.scheduleRow} ${
                isOngoing ? styles.rowOngoing : styles.rowCompleted
              }`}
            >
              {/* Column 1: Date Stamp & Live Pulse / Check */}
              <div className={styles.dateCol}>
                <span className={styles.rowIndex}>
                  {String(idx + 1).padStart(2, '0')}
                </span>
                <div className={styles.dateStampWrap}>
                  {isOngoing ? (
                    <span className={styles.liveDot} aria-hidden="true" />
                  ) : (
                    <span className={styles.doneMark} aria-hidden="true">
                      <Icon name="check" size={11} />
                    </span>
                  )}
                  <time className={styles.dateText}>{item.dateLabel}</time>
                </div>
                <span className={styles.locationText}>{item.location}</span>
              </div>

              {/* Column 2: Logo, Role, Org Website Link, Expand Toggle & Details */}
              <div className={styles.mainCol}>
                <div className={styles.roleHeader}>
                  <div className={styles.avatarWrap}>
                    {item.image ? (
                      <img
                        src={item.image}
                        alt={item.imageAlt || item.org}
                        width={44}
                        height={44}
                        className={styles.avatarImg}
                        loading="lazy"
                        decoding="async"
                      />
                    ) : (
                      <div className={styles.monogramAvatar}>
                        <span>{item.monogram || 'EXP'}</span>
                      </div>
                    )}
                  </div>

                  <div className={styles.titleBlock}>
                    <h3 className={styles.roleTitle}>{item.title}</h3>
                    <div className={styles.orgRow}>
                      {item.url ? (
                        <a
                          href={item.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={styles.orgLink}
                          title={`Visit official website of ${item.org}`}
                        >
                          <span>{item.org}</span>
                          <Icon name="arrow-up-right" size={13} />
                        </a>
                      ) : (
                        <span className={styles.orgName}>{item.org}</span>
                      )}
                    </div>
                  </div>
                </div>

                {item.highlights?.[0] && (
                  <p className={styles.leadSummary}>{item.highlights[0]}</p>
                )}

                {isExpanded && (
                  <div id={panelId} className={styles.expandedDetails}>
                    {item.highlights?.slice(1).map((highlight) => (
                      <p key={highlight} className={styles.extraHighlight}>
                        {highlight}
                      </p>
                    ))}
                    {item.skills && item.skills.length > 0 && (
                      <ul className={styles.skillsList} aria-label="Skills applied">
                        {item.skills.map((skill) => (
                          <li key={skill} className={styles.skillTag}>
                            {skill}
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                )}

                <div className={styles.rowFooterAction}>
                  <button
                    type="button"
                    className={styles.expandBtn}
                    aria-expanded={isExpanded}
                    aria-controls={panelId}
                    onClick={() => toggleExpand(item.id)}
                  >
                    <span>{isExpanded ? 'HIDE DETAILS' : 'VIEW DETAILS'}</span>
                    <span className={styles.cursorArrowGlyph} aria-hidden="true">
                      <Icon
                        name={isExpanded ? 'chevron-up' : 'chevron-down'}
                        size={13}
                      />
                    </span>
                  </button>
                </div>
              </div>

              {/* Column 3: Category & Status Pill */}
              <div className={styles.metaCol}>
                <span className={styles.categoryTag}>{item.category}</span>
                {isOngoing ? (
                  <span className={styles.statusPillLive}>
                    <span className={styles.liveDot} aria-hidden="true" />
                    <span>{item.statusLabel || 'In Progress'}</span>
                  </span>
                ) : (
                  <span className={styles.statusPillDone}>
                    <Icon name="check" size={11} />
                    <span>{item.statusLabel || 'Completed'}</span>
                  </span>
                )}
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}

function FloatingCursorGlyph({ cursor, scrollYProgress, shouldReduceMotion }) {
  const x = useTransform(scrollYProgress, [0, 1], cursor.xRange);
  const y = useTransform(scrollYProgress, [0, 1], cursor.yRange);

  return (
    <motion.div
      className={styles.swarmCursor}
      style={{
        top: cursor.top,
        bottom: cursor.bottom,
        left: cursor.left,
        right: cursor.right,
        rotate: cursor.rotate,
        x: shouldReduceMotion ? 0 : x,
        y: shouldReduceMotion ? 0 : y,
      }}
    >
      <svg width="20" height="22" viewBox="0 0 20 22" fill="none">
        <path
          d="M2.5 2L17.5 10.8L10.4 12.6L7.4 19.5L2.5 2Z"
          fill="#FFFFFF"
          stroke="#111827"
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
      </svg>
    </motion.div>
  );
}
