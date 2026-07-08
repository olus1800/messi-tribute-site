/**
 * MomentumGraph Component
 * Data-driven SVG visualization of match score differential over time
 */

import React from 'react';
import { motion } from 'framer-motion';
import type { MomentumPoint } from '../../types';
import { colors, borderRadius } from '../../data/designTokens';

interface MomentumGraphProps {
  data: MomentumPoint[];
  featured?: boolean;
  className?: string;
  height?: number;
  width?: number;
}

export const MomentumGraph: React.FC<MomentumGraphProps> = ({
  data,
  featured = true,
  className = '',
  height = featured ? 300 : 100,
  width = 800,
}) => {
  if (!data || data.length === 0) {
    return null;
  }

  // Calculate SVG dimensions
  const padding = featured ? 40 : 20;
  const graphWidth = width - padding * 2;
  const graphHeight = height - padding * 2;

  // Find min/max differential for scaling
  const differentials = data.map(p => p.differential);
  const minDiff = Math.min(...differentials, -2);
  const maxDiff = Math.max(...differentials, 2);
  const range = maxDiff - minDiff;

  // Generate SVG points
  const points = data
    .map((point, idx) => {
      const x = (point.minute / 90) * graphWidth + padding;
      const y = height - (((point.differential - minDiff) / range) * graphHeight + padding);
      return `${x},${y}`;
    })
    .join(' ');

  // Calculate path for filled area
  const pathPoints = data
    .map((point, idx) => {
      const x = (point.minute / 90) * graphWidth + padding;
      const y = height - (((point.differential - minDiff) / range) * graphHeight + padding);
      return [x, y];
    });

  const pathD =
    `M ${pathPoints[0][0]},${height - padding}` +
    pathPoints.map(p => `L ${p[0]},${p[1]}`).join(' ') +
    ` L ${pathPoints[pathPoints.length - 1][0]},${height - padding} Z`;

  // Center line (y = 0 differential)
  const centerY = height - (((0 - minDiff) / range) * graphHeight + padding);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      transition={{ duration: 0.8 }}
      viewport={{ once: true }}
      className={`w-full overflow-x-auto ${className}`}
    >
      <div className={featured ? 'mb-6' : ''}>
        {featured && (
          <div className="mb-4">
            <h3 className="text-lg font-archivo-black text-off-white mb-2">
              Match Momentum
            </h3>
            <p className="text-sm text-off-white/60 font-inter">
              Score differential over 90 minutes (Positive = Argentina leading)
            </p>
          </div>
        )}

        <svg
          viewBox={`0 0 ${width} ${height}`}
          className="w-full h-auto min-h-[150px] md:min-h-[300px]"
          style={{ maxWidth: '100%', height: 'auto' }}
        >
          {/* Defs for gradients */}
          <defs>
            <linearGradient id="momentumGradient" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor={colors.primary.gold} stopOpacity="0.3" />
              <stop offset="100%" stopColor={colors.primary.gold} stopOpacity="0.01" />
            </linearGradient>
            <linearGradient id="negativeGradient" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor={colors.secondary.slate} stopOpacity="0.2" />
              <stop offset="100%" stopColor={colors.secondary.slate} stopOpacity="0.01" />
            </linearGradient>
          </defs>

          {/* Grid lines */}
          {featured && (
            <>
              {/* Horizontal grid - quarter marks */}
              {[0.25, 0.5, 0.75].map(pos => (
                <line
                  key={`grid-${pos}`}
                  x1={padding + graphWidth * pos}
                  y1={padding}
                  x2={padding + graphWidth * pos}
                  y2={height - padding}
                  stroke={colors.secondary.slate}
                  strokeOpacity="0.1"
                  strokeDasharray="4 2"
                />
              ))}

              {/* Center line (0 differential) */}
              <line
                x1={padding}
                y1={centerY}
                x2={width - padding}
                y2={centerY}
                stroke={colors.primary.skyBlue}
                strokeOpacity="0.3"
                strokeWidth="1"
                strokeDasharray="2 4"
              />
            </>
          )}

          {/* Filled area */}
          <path d={pathD} fill="url(#momentumGradient)" />

          {/* Main line */}
          <polyline
            points={points}
            fill="none"
            stroke={colors.primary.gold}
            strokeWidth={featured ? '2.5' : '1.5'}
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {/* Data points - animated */}
          {data.map((point, idx) => {
            const x = (point.minute / 90) * graphWidth + padding;
            const y = height - (((point.differential - minDiff) / range) * graphHeight + padding);
            const isHighlight = point.differential !== 0 && Math.abs(point.differential) === Math.max(...differentials.map(d => Math.abs(d)));

            return (
              <g key={`point-${idx}`}>
                {/* Glow for highlights */}
                {isHighlight && featured && (
                  <circle
                    cx={x}
                    cy={y}
                    r="8"
                    fill={colors.primary.gold}
                    opacity="0.2"
                  />
                )}
                {/* Data point circle */}
                <motion.circle
                  cx={x}
                  cy={y}
                  r={featured ? 4 : 2}
                  fill={point.differential >= 0 ? colors.primary.gold : colors.secondary.slate}
                  initial={{ scale: 0, opacity: 0 }}
                  whileInView={{ scale: 1, opacity: 1 }}
                  transition={{ delay: idx * 0.05 }}
                  viewport={{ once: true }}
                />
              </g>
            );
          })}

          {/* Labels */}
          {featured &&
            data.map((point, idx) => {
              if (idx !== 0 && idx !== data.length - 1 && idx % 2 !== 0) return null;
              const x = (point.minute / 90) * graphWidth + padding;
              const y = height - (((point.differential - minDiff) / range) * graphHeight + padding);

              return (
                <g key={`label-${idx}`}>
                  <text
                    x={x}
                    y={height - padding + 25}
                    textAnchor="middle"
                    className="text-xs font-jetbrains fill-off-white/60"
                  >
                    {point.minute}'
                  </text>
                </g>
              );
            })}
        </svg>
      </div>

      {/* Legend */}
      {featured && (
        <div className="flex flex-wrap gap-6 mt-6 justify-center text-xs font-inter">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full" style={{ backgroundColor: colors.primary.gold }} />
            <span className="text-off-white/70">Argentina Leading</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full" style={{ backgroundColor: colors.secondary.slate }} />
            <span className="text-off-white/70">Egypt Leading</span>
          </div>
        </div>
      )}
    </motion.div>
  );
};

export default MomentumGraph;
