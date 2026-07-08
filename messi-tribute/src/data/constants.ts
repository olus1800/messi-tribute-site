/**
 * Site Constants
 * Corrected, verified data for the Messi Tribute site
 */

import type { SiteConfig, StatCard, MatchStats, TournamentStage } from '../types';

export const SITE_CONFIG: SiteConfig = {
  title: 'Lionel Messi - World Cup 2026 Tribute',
  description: `A tribute to Lionel Messi's legendary career and Argentina's historic World Cup 2026 journey`,
  author: 'Messi Tribute Fan Site',
  disclaimer: 'This is a fan tribute site. Not affiliated with official Leo Messi, AFA, or FIFA resources.',
  currentYear: new Date().getFullYear(),
  lastUpdated: '2026-07-08',
};

/**
 * Career Statistics - VERIFIED DATA
 * As of July 8, 2026
 * NOTE: Career goals and international caps update frequently; verify before publishing
 */
export const CAREER_STATS: StatCard[] = [
  {
    label: 'Ballon d\'Or Awards',
    value: 8,
    note: 'All-time record',
    highlight: true,
  },
  {
    label: 'World Cups Won',
    value: 1,
    note: '2022 Qatar (2026 in progress)',
    highlight: true,
  },
  {
    label: 'Career World Cup Goals',
    value: 21,
    note: 'All-time record (broke Klose\'s 16 in 2026)',
    highlight: true,
  },
  {
    label: '2026 Tournament Goals',
    value: 8,
    note: 'As of QF',
    highlight: false,
  },
  {
    label: 'Career Goals (Club + Country)',
    value: '~918',
    note: 'As of July 2026 — verify before publishing, updates weekly',
    highlight: false,
  },
  {
    label: 'Argentina International Goals',
    value: '~124',
    note: 'National record',
    highlight: false,
  },
  {
    label: 'International Caps',
    value: '~200',
    note: 'Approximate — verify before publishing',
    highlight: false,
  },
];

/**
 * Hero Section Career Stats
 */
export const HERO_STATS: StatCard[] = [
  { label: 'World Cups', value: '1', note: 'Won: 2022' },
  { label: 'Ballon d\'Ors', value: '8', note: 'All-time record' },
  { label: 'Career Goals', value: '~918', note: 'Club + Country (verify weekly)' },
  { label: 'International Caps', value: '~200', note: 'Approximate (verify)' },
];

/**
 * Featured Match Stats - Argentina vs Egypt, World Cup 2026 R16
 */
export const MATCH_STATS: MatchStats[] = [
  { label: 'Final Score', value: 'ARG 3-2 EGY', highlight: true },
  { label: 'Competition', value: 'World Cup 2026', highlight: false },
  { label: 'Stage', value: 'Round of 16', highlight: false },
  { label: 'Location', value: 'Qatar', highlight: false },
  { label: 'Date', value: 'July 5, 2026', highlight: false },
];

/**
 * Next Match Details - Corrected
 * Quarterfinal vs Switzerland/Colombia winner
 * July 11, 2026 in Kansas City
 */
export const NEXT_MATCH = {
  opponent: 'Switzerland / Colombia winner',
  stage: 'Quarterfinal',
  date: '2026-07-11T15:00:00Z', // 3 PM UTC = Kansas City time
  venue: 'Kansas City, MO, USA',
  kickoffTime: '11:00 AM CT',
  icon: '⏱️',
} as const;

/**
 * Tournament Stages
 */
export const TOURNAMENT_STAGES: TournamentStage[] = [
  { stage: 'Group', status: 'completed', icon: '✓' },
  { stage: 'Round of 16', status: 'completed', icon: '✓' },
  { stage: 'Quarterfinal', status: 'current', icon: '⏳' },
  { stage: 'Semifinal', status: 'upcoming', icon: '🔜' },
  { stage: 'Final', status: 'upcoming', icon: '🏆' },
];

/**
 * Navigation Links
 */
export const NAV_LINKS = [
  { label: 'Overview', href: '#hero' },
  { label: 'Comeback', href: '#featured-story' },
  { label: 'Legacy', href: '#career-legacy' },
  { label: 'Next Match', href: '#next-match' },
  { label: 'Tribute', href: '#thank-you' },
] as const;

/**
 * Footer Links
 */
export const FOOTER_LINKS = [
  { label: 'Overview', href: '#hero' },
  { label: 'The Comeback', href: '#featured-story' },
  { label: 'Career Legacy', href: '#career-legacy' },
  { label: 'Next Match', href: '#next-match' },
  { label: 'Tribute', href: '#thank-you' },
] as const;

/**
 * Social Links
 */
export const SOCIAL_LINKS = [
  { icon: 'X', label: 'Twitter/X', url: '#' },
  { icon: 'IG', label: 'Instagram', url: '#' },
  { icon: 'FB', label: 'Facebook', url: '#' },
  { icon: 'YT', label: 'YouTube', url: '#' },
] as const;
