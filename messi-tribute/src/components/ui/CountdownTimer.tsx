/**
 * CountdownTimer Component
 * Displays real-time countdown to next match
 * Target: July 11, 2026, 3 PM UTC (Kansas City quarterfinal)
 */

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import type { CountdownUnit, TimeRemaining } from '../../types';
import { calculateTimeRemaining, getRelativeTime } from '../../utils/date';
import { borderRadius, shadows } from '../../data/designTokens';
import { getAnimationVariants, getStaggerDelay } from '../../utils/animation';
import { padNumber } from '../../utils';

interface CountdownTimerProps {
  targetDate: string;
  showRelativeTime?: boolean;
  className?: string;
  onExpired?: () => void;
}

export const CountdownTimer: React.FC<CountdownTimerProps> = ({
  targetDate,
  showRelativeTime = true,
  className = '',
  onExpired,
}) => {
  const [timeRemaining, setTimeRemaining] = useState<TimeRemaining>(() =>
    calculateTimeRemaining(targetDate)
  );
  const [isClient, setIsClient] = useState(false);

  const variants = getAnimationVariants();

  useEffect(() => {
    setIsClient(true);
  }, []);

  useEffect(() => {
    const timer = setInterval(() => {
      const updated = calculateTimeRemaining(targetDate);
      setTimeRemaining(updated);

      if (updated.isExpired && onExpired) {
        onExpired();
        clearInterval(timer);
      }
    }, 1000);

    return () => clearInterval(timer);
  }, [targetDate, onExpired]);

  // Prevent hydration mismatch by not rendering until client-side
  if (!isClient) {
    return (
      <div className={`flex gap-4 ${className}`}>
        {[...Array(4)].map((_, i) => (
          <div
            key={i}
            className="w-20 h-24 md:w-24 md:h-32 rounded-lg bg-navy/50 border border-sky-blue/20 animate-pulse"
          />
        ))}
      </div>
    );
  }

  const units: CountdownUnit[] = [
    { value: timeRemaining.days, label: 'Days' },
    { value: timeRemaining.hours, label: 'Hours' },
    { value: timeRemaining.minutes, label: 'Minutes' },
    { value: timeRemaining.seconds, label: 'Seconds' },
  ];

  return (
    <motion.div
      variants={variants.container}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      className={`space-y-6 ${className}`}
    >
      {/* Countdown Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {units.map((unit, idx) => (
          <motion.div
            key={unit.label}
            variants={variants.item}
            whileHover={{ scale: 1.05, boxShadow: shadows.glow }}
            className={`
              rounded-lg p-4 md:p-6 text-center
              backdrop-blur border-2 transition-all duration-300
              ${
                timeRemaining.isExpired
                  ? 'bg-slate/10 border-slate/30'
                  : 'bg-navy/50 border-sky-blue/50 hover:border-gold'
              }
            `}
            style={{ borderRadius: borderRadius.lg }}
          >
            <p
              className={`
                text-3xl md:text-5xl font-archivo-black mb-2
                ${timeRemaining.isExpired ? 'text-slate' : 'text-gold'}
              `}
            >
              {padNumber(unit.value)}
            </p>
            <p className="text-off-white/60 font-jetbrains text-xs uppercase tracking-widest">
              {unit.label}
            </p>
          </motion.div>
        ))}
      </div>

      {/* Relative time indicator */}
      {showRelativeTime && (
        <motion.div
          variants={variants.fadeIn}
          className="text-center"
        >
          <p className="text-sky-blue font-jetbrains text-sm">
            {timeRemaining.isExpired
              ? '⏱️ Match has started!'
              : `⏱️ Match ${getRelativeTime(targetDate)}`}
          </p>
        </motion.div>
      )}

      {/* Expired state message */}
      {timeRemaining.isExpired && (
        <motion.div
          variants={variants.fadeIn}
          className="bg-gold/20 border border-gold/50 rounded-lg p-4 text-center"
        >
          <p className="text-gold font-inter font-semibold">
            🏆 Quarterfinal match is live!
          </p>
        </motion.div>
      )}
    </motion.div>
  );
};

export default CountdownTimer;
