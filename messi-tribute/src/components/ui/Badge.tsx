/**
 * Badge Component
 * Small label component for statuses and tags
 */

import React from 'react';
import { borderRadius } from '../../data/designTokens';
import { getStatusColor } from '../../utils';
import { cn } from '../../utils';

interface BadgeProps {
  children: React.ReactNode;
  variant?: 'default' | 'success' | 'warning' | 'error' | 'info' | 'status';
  status?: 'completed' | 'current' | 'upcoming';
  className?: string;
  icon?: React.ReactNode;
}

export const Badge: React.FC<BadgeProps> = ({
  children,
  variant = 'default',
  status,
  className = '',
  icon,
}) => {
  const variantClasses = {
    default: 'bg-sky-blue/20 border-sky-blue/50 text-sky-blue',
    success: 'bg-emerald-500/20 border-emerald-500/50 text-emerald-400',
    warning: 'bg-amber-500/20 border-amber-500/50 text-amber-400',
    error: 'bg-red-500/20 border-red-500/50 text-red-400',
    info: 'bg-blue-500/20 border-blue-500/50 text-blue-400',
    status: status ? getStatusColor(status) : 'bg-sky-blue/20 border-sky-blue/50 text-sky-blue',
  };

  const baseClasses = 'inline-flex items-center gap-2 px-3 py-1 rounded-full border text-xs font-semibold tracking-wide';

  return (
    <span
      className={cn(baseClasses, variantClasses[variant], className)}
      style={{ borderRadius: borderRadius.full }}
    >
      {icon && <span className="flex-shrink-0">{icon}</span>}
      {children}
    </span>
  );
};

export default Badge;
