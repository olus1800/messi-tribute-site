/**
 * Utility Functions
 * Class name handling and common helpers
 */

/**
 * Merge class names conditionally
 * Similar to clsx/classnames
 */
export const cn = (...classes: (string | false | null | undefined)[]): string => {
  return classes.filter(Boolean).join(' ');
};

/**
 * Get color class based on status
 */
export const getStatusColor = (status: 'completed' | 'current' | 'upcoming'): string => {
  switch (status) {
    case 'completed':
      return 'bg-gold/10 border-gold/50 text-gold';
    case 'current':
      return 'bg-sky-blue/10 border-sky-blue/50 text-sky-blue';
    case 'upcoming':
      return 'bg-navy/50 border-slate/30 text-slate';
    default:
      return 'bg-navy/50 border-slate/30 text-slate';
  }
};

/**
 * Pad number with leading zero
 */
export const padNumber = (num: number, length = 2): string => {
  return String(num).padStart(length, '0');
};

/**
 * Truncate text with ellipsis
 */
export const truncate = (text: string, maxLength: number): string => {
  if (text.length <= maxLength) return text;
  return `${text.substring(0, maxLength)}...`;
};

/**
 * Convert hex color to RGB
 */
export const hexToRgb = (hex: string): { r: number; g: number; b: number } | null => {
  const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
  return result
    ? {
        r: parseInt(result[1], 16),
        g: parseInt(result[2], 16),
        b: parseInt(result[3], 16),
      }
    : null;
};

export default {
  cn,
  getStatusColor,
  padNumber,
  truncate,
  hexToRgb,
};
