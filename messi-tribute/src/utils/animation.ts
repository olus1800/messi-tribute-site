/**
 * Animation Utilities
 * Stagger helpers and animation configuration
 */

export const shouldReduceMotion = (): boolean => {
  if (typeof window === 'undefined') return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
};

/**
 * Calculate stagger delay for sequential animations
 * Default 60ms stagger between items for perceived intentionality
 */
export const getStaggerDelay = (index: number, baseDelay = 0.06): number => {
  if (shouldReduceMotion()) return 0;
  return index * baseDelay;
};

/**
 * Animation variants that respect prefers-reduced-motion
 */
export const getAnimationVariants = () => {
  const noMotion = shouldReduceMotion();

  return {
    container: {
      hidden: { opacity: 0 },
      visible: {
        opacity: 1,
        transition: noMotion
          ? { duration: 0 }
          : {
              staggerChildren: 0.08,
              delayChildren: 0.1,
            },
      },
    },
    item: {
      hidden: { opacity: 0, y: noMotion ? 0 : 20 },
      visible: {
        opacity: 1,
        y: 0,
        transition: { duration: noMotion ? 0 : 0.6 },
      },
    },
    fadeIn: {
      hidden: { opacity: 0 },
      visible: { opacity: 1, transition: { duration: noMotion ? 0 : 0.6 } },
    },
    slideInLeft: {
      hidden: { opacity: 0, x: noMotion ? 0 : -30 },
      visible: { opacity: 1, x: 0, transition: { duration: noMotion ? 0 : 0.6 } },
    },
    slideInRight: {
      hidden: { opacity: 0, x: noMotion ? 0 : 30 },
      visible: { opacity: 1, x: 0, transition: { duration: noMotion ? 0 : 0.6 } },
    },
    scaleIn: {
      hidden: { opacity: 0, scale: noMotion ? 1 : 0.95 },
      visible: { opacity: 1, scale: 1, transition: { duration: noMotion ? 0 : 0.6 } },
    },
  };
};

export default {
  shouldReduceMotion,
  getStaggerDelay,
  getAnimationVariants,
};
