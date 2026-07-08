/**
 * TimelineItem Component
 * Reusable component for timeline events
 */

import React from 'react';
import { motion } from 'framer-motion';
import type { TimelineEvent } from '../../types';
import { borderRadius, shadows } from '../../data/designTokens';
import { getAnimationVariants } from '../../utils/animation';

interface TimelineItemProps extends TimelineEvent {
  index: number;
  isAlternating?: boolean;
}

export const TimelineItem: React.FC<TimelineItemProps> = ({
  minute,
  event,
  player,
  description,
  icon,
  highlight = false,
  color,
  metadata,
  index,
  isAlternating = true,
}) => {
  const variants = getAnimationVariants();
  const isLeft = isAlternating ? index % 2 === 0 : true;

  // Color mapping for timeline items
  const colorClasses = {
    gold: 'from-gold/20 to-gold/0 border-gold/30',
    slate: 'from-slate/20 to-slate/0 border-slate/20',
  };

  const textColorClasses = {
    gold: 'text-gold',
    slate: 'text-slate',
  };

  const bgColorClasses = {
    gold: 'bg-gold text-navy',
    slate: 'bg-slate/30 text-sky-blue',
  };

  return (
    <motion.div
      variants={variants.item}
      className={`flex gap-6 ${isAlternating && !isLeft ? 'flex-row-reverse' : ''}`}
    >
      {/* Timeline marker */}
      <div className="flex flex-col items-center flex-shrink-0">
        <motion.div
          whileHover={{ scale: 1.1 }}
          className={`
            w-10 h-10 rounded-full flex items-center justify-center
            text-base font-archivo-black transition-all duration-300
            ${bgColorClasses[color]}
          `}
          style={{ borderRadius: borderRadius.full }}
        >
          {icon}
        </motion.div>
        {/* Timeline connector */}
        <div
          className={`w-1 h-8 ${color === 'gold' ? 'bg-gold' : 'bg-slate/20'} mt-1`}
        />
      </div>

      {/* Event content */}
      <motion.div className="pt-1 pb-3 flex-1">
        <div
          className={`
            bg-gradient-to-r ${colorClasses[color]}
            border rounded-lg p-4
            hover:border-gold/50 hover:shadow-lg transition-all duration-300
          `}
          style={{ borderRadius: borderRadius.lg }}
        >
          {/* Header */}
          <div className="flex flex-wrap items-baseline gap-2.5 mb-1.5">
            <span className="font-jetbrains text-gold text-xs font-semibold tracking-widest">
              {minute}
            </span>
            <h3 className={`font-archivo-black text-base ${textColorClasses[color]}`}>
              {event}
            </h3>
          </div>

          {/* Player info */}
          <p className="text-off-white/70 font-inter text-sm mb-1.5">{player}</p>

          {/* Description */}
          <p className="text-off-white text-sm leading-relaxed mb-2">
            {description}
          </p>


          {/* Metadata (if provided) */}
          {metadata && (
            <p className="text-xs font-jetbrains text-sky-blue bg-sky-blue/10 px-3 py-2 rounded inline-block">
              ✨ {metadata}
            </p>
          )}

          {/* Highlight indicator */}
          {highlight && (
            <div className="mt-3 flex items-center gap-2">
              <span className="text-lg">⭐</span>
              <span className="text-xs font-inter text-gold font-semibold uppercase tracking-wide">
                Key Moment
              </span>
            </div>
          )}
        </div>
      </motion.div>
    </motion.div>
  );
};

export default TimelineItem;
