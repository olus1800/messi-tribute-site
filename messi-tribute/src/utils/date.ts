/**
 * Date Utilities
 * Countdown calculations and date formatting
 */

export interface TimeRemaining {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  isExpired: boolean;
  totalSeconds: number;
}

/**
 * Calculate time remaining until target date
 * Returns structured time object and expired status
 */
export const calculateTimeRemaining = (targetDate: string | Date): TimeRemaining => {
  const target = new Date(targetDate).getTime();
  const now = new Date().getTime();
  const distance = target - now;

  if (distance < 0) {
    return {
      days: 0,
      hours: 0,
      minutes: 0,
      seconds: 0,
      isExpired: true,
      totalSeconds: 0,
    };
  }

  const days = Math.floor(distance / (1000 * 60 * 60 * 24));
  const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
  const seconds = Math.floor((distance % (1000 * 60)) / 1000);

  return {
    days,
    hours,
    minutes,
    seconds,
    isExpired: false,
    totalSeconds: Math.floor(distance / 1000),
  };
};

/**
 * Format date to readable string
 */
export const formatDate = (date: string | Date, format: 'short' | 'long' = 'long'): string => {
  const d = new Date(date);
  const options: Intl.DateTimeFormatOptions =
    format === 'short'
      ? { month: 'short', day: 'numeric', year: 'numeric' }
      : { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' };
  return d.toLocaleDateString('en-US', options);
};

/**
 * Format time to display string (e.g., "2d 3h 45m 12s")
 */
export const formatCountdown = (time: TimeRemaining): string => {
  return `${time.days}d ${time.hours}h ${time.minutes}m ${time.seconds}s`;
};

/**
 * Get human-readable relative time (e.g., "in 3 days")
 */
export const getRelativeTime = (targetDate: string | Date): string => {
  const time = calculateTimeRemaining(targetDate);

  if (time.isExpired) return 'Match started!';
  if (time.days > 0) return `${time.days} day${time.days > 1 ? 's' : ''} away`;
  if (time.hours > 0) return `${time.hours} hour${time.hours > 1 ? 's' : ''} away`;
  return `${time.minutes} minute${time.minutes > 1 ? 's' : ''} away`;
};

export default {
  calculateTimeRemaining,
  formatDate,
  formatCountdown,
  getRelativeTime,
};
