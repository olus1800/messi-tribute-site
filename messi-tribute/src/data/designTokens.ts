/**
 * Design Tokens
 * Centralized styling system for the Messi Tribute site
 * Follows a consistent 8px spacing scale and semantic color naming
 */

// Color Palette - Stadium and Argentina themed
export const colors = {
  primary: {
    navy: '#0B1220', // Stadium navy (backgrounds)
    skyBlue: '#6CB4EE', // Argentina sky blue (primary accents)
    gold: '#F0B429', // Floodlight gold (highlights, accents)
  },
  secondary: {
    slate: '#64748B', // Muted slate (secondary text)
    offWhite: '#F1F5F9', // Off-white (main text)
  },
  semantic: {
    success: '#10B981',
    warning: '#F59E0B',
    error: '#EF4444',
    info: '#3B82F6',
  },
  neutral: {
    '50': '#F9FAFB',
    '100': '#F3F4F6',
    '200': '#E5E7EB',
    '300': '#D1D5DB',
    '400': '#9CA3AF',
    '500': '#6B7280',
    '600': '#4B5563',
    '700': '#374151',
    '800': '#1F2937',
    '900': '#111827',
  },
} as const;

// Spacing scale (8px base unit)
export const spacing = {
  '0': '0px',
  '1': '4px',
  '2': '8px',
  '3': '12px',
  '4': '16px',
  '5': '20px',
  '6': '24px',
  '7': '28px',
  '8': '32px',
  '9': '36px',
  '10': '40px',
  '12': '48px',
  '14': '56px',
  '16': '64px',
  '20': '80px',
  '24': '96px',
} as const;

// Border radius - consistent scale
export const borderRadius = {
  none: '0px',
  sm: '4px',
  base: '6px',
  md: '8px',
  lg: '12px',
  xl: '16px',
  '2xl': '20px',
  '3xl': '24px',
  full: '9999px',
} as const;

// Typography Scale
export const typography = {
  fontFamily: {
    archivo: '"Archivo Black", sans-serif',
    inter: '"Inter", sans-serif',
    jetbrains: '"JetBrains Mono", monospace',
  },
  fontSize: {
    xs: { size: '12px', height: '16px' },
    sm: { size: '14px', height: '20px' },
    base: { size: '16px', height: '24px' },
    lg: { size: '18px', height: '28px' },
    xl: { size: '20px', height: '28px' },
    '2xl': { size: '24px', height: '32px' },
    '3xl': { size: '30px', height: '36px' },
    '4xl': { size: '36px', height: '44px' },
    '5xl': { size: '48px', height: '56px' },
    '6xl': { size: '60px', height: '72px' },
    '7xl': { size: '72px', height: '90px' },
  },
  fontWeight: {
    light: 300,
    normal: 400,
    semibold: 600,
    bold: 700,
    black: 900,
  },
} as const;

// Shadows
export const shadows = {
  none: 'none',
  xs: '0 1px 2px 0 rgba(0, 0, 0, 0.05)',
  sm: '0 1px 3px 0 rgba(0, 0, 0, 0.1)',
  base: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
  md: '0 10px 15px -3px rgba(0, 0, 0, 0.1)',
  lg: '0 20px 25px -5px rgba(0, 0, 0, 0.1)',
  xl: '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
  glow: '0 0 30px rgba(108, 180, 238, 0.3)',
} as const;

// Transitions
export const transitions = {
  fast: '150ms cubic-bezier(0.4, 0, 0.2, 1)',
  base: '300ms cubic-bezier(0.4, 0, 0.2, 1)',
  slow: '500ms cubic-bezier(0.4, 0, 0.2, 1)',
} as const;

// Z-index scale
export const zIndex = {
  hide: -1,
  base: 0,
  dropdown: 1000,
  sticky: 1020,
  fixed: 1030,
  backdrop: 1040,
  modal: 1050,
  tooltip: 1070,
} as const;

// Animation presets
export const animations = {
  staggerContainer: {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.08,
        delayChildren: 0.1,
      },
    },
  },
  staggerItem: {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 },
    },
  },
  fadeIn: {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { duration: 0.6 } },
  },
  slideInLeft: {
    hidden: { opacity: 0, x: -30 },
    visible: { opacity: 1, x: 0, transition: { duration: 0.6 } },
  },
  slideInRight: {
    hidden: { opacity: 0, x: 30 },
    visible: { opacity: 1, x: 0, transition: { duration: 0.6 } },
  },
  scaleIn: {
    hidden: { opacity: 0, scale: 0.95 },
    visible: { opacity: 1, scale: 1, transition: { duration: 0.6 } },
  },
} as const;

export default {
  colors,
  spacing,
  borderRadius,
  typography,
  shadows,
  transitions,
  zIndex,
  animations,
};
