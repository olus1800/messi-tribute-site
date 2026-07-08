/**
 * StatCard Component
 * Reusable component for displaying statistics
 */

import React from 'react';
import { motion } from 'framer-motion';
import type { StatCard as StatCardType } from '../../types';
import { colors, borderRadius, shadows, spacing } from '../../data/designTokens';
import { getAnimationVariants } from '../../utils/animation';

interface StatCardProps extends Omit<StatCardType, 'label' | 'value'> {
  label: string;
  value: string | number;
  unit?: string;
  highlight?: boolean;
  className?: string;
  onClick?: () => void;
}

export const StatCard: React.FC<StatCardProps> = ({
  label,
  value,
  unit,
  note,
  highlight = false,
  className = '',
  onClick,
}) => {
  const variants = getAnimationVariants();

  return (
    <motion.div
      variants={variants.item}
      whileHover={{ y: -8, boxShadow: shadows.glow }}
      onClick={onClick}
      className={`
        relative overflow-hidden rounded-lg p-6
        backdrop-blur border transition-all duration-300
        cursor-pointer group
        ${
          highlight
            ? `bg-gold/10 border-gold/50 hover:border-gold`
            : `bg-navy/60 border-sky-blue/30 hover:border-sky-blue/50`
        }
        ${className}
      `}
      style={{ borderRadius: borderRadius.lg }}
    >
      {/* Background gradient on hover */}
      <div
        className={`
          absolute inset-0 opacity-0 group-hover:opacity-5
          transition-opacity duration-300
          ${highlight ? 'bg-gold' : 'bg-sky-blue'}
        `}
      />

      {/* Content */}
      <div className="relative z-10">
        <p
          className={`
            text-sm font-inter uppercase tracking-widest mb-2
            ${highlight ? 'text-gold/80' : 'text-sky-blue/80'}
          `}
        >
          {label}
        </p>

        <p
          className={`
            text-4xl md:text-5xl font-archivo-black mb-2
            ${highlight ? 'text-gold' : 'text-sky-blue'}
          `}
        >
          {value}
        </p>

        {unit && (
          <p className="text-sm font-inter text-off-white/60 mb-3">
            {unit}
          </p>
        )}

        {note && (
          <p className="text-xs font-jetbrains text-slate mt-3 border-t border-sky-blue/20 pt-3">
            {note}
          </p>
        )}
      </div>
    </motion.div>
  );
};

export default StatCard;
