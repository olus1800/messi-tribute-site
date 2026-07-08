/**
 * Match Timeline Data
 * Argentina 3-2 Egypt, World Cup 2026 Round of 16
 */

import type { TimelineEvent, MomentumPoint } from '../types';

/**
 * Match Events Timeline
 */
export const MATCH_TIMELINE: TimelineEvent[] = [
  {
    minute: '15\'',
    event: 'Egypt Goal',
    player: 'Egypt Forward',
    description: 'Egypt strikes early with a clinical finish. 0-1 Egypt.',
    icon: '⚽',
    color: 'slate',
  },
  {
    minute: 'HT',
    event: 'Halftime',
    player: 'Intermission',
    description: 'Egypt leads 2-0 at halftime. Argentina needs a tactical adjustment.',
    icon: '⏸️',
    color: 'slate',
  },
  {
    minute: '62\'',
    event: 'Messi Chance',
    player: 'Lionel Messi',
    description: 'Messi creates space but shot goes wide. Argentina responding.',
    icon: '🎯',
    color: 'slate',
    highlight: false,
  },
  {
    minute: '67\'',
    event: 'Egypt Doubles Lead',
    player: 'Egypt Midfielder',
    description: 'Egypt extends their advantage with a second goal. 0-2 Egypt. Argentina under pressure.',
    icon: '⚽',
    color: 'slate',
  },
  {
    minute: '79\'',
    event: 'Romero Breakthrough',
    player: 'Lisandro Romero',
    description: 'Romero scores off a free kick. Argentina cuts the deficit! 1-2.',
    icon: '⚽',
    color: 'gold',
    highlight: true,
  },
  {
    minute: '83\'',
    event: 'Messi Equalizer',
    player: 'Lionel Messi',
    description: 'Messi levels the match with a clinical finish! 8th goal in 2026 tournament. 2-2.',
    icon: '⭐',
    color: 'gold',
    highlight: true,
    metadata: '21st World Cup goal (all-time record)',
  },
  {
    minute: '90+2\'',
    event: 'Winning Goal',
    player: 'Enzo Fernández',
    description: 'Enzo Fernández scores the winner! Argentina completes the comeback. 3-2!',
    icon: '🏆',
    color: 'gold',
    highlight: true,
  },
  {
    minute: '90+5\'',
    event: 'Full Time',
    player: 'Argentina Victory',
    description: 'Final whistle! Argentina wins 3-2 against all odds. Greatest World Cup comeback.',
    icon: '✓',
    color: 'gold',
    highlight: true,
  },
];

/**
 * Match Momentum Graph Data
 * Tracks score differential over match minutes
 * Positive = Argentina leading, Negative = Egypt leading, Zero = tied
 */
export const MOMENTUM_DATA: MomentumPoint[] = [
  { minute: 0, differential: 0, label: 'Kickoff' },
  { minute: 15, differential: -1, label: 'Egypt 1-0' },
  { minute: 45, differential: -2, label: 'Halftime' },
  { minute: 62, differential: -2, label: 'Messi Chance' },
  { minute: 67, differential: -2, label: 'Egypt 2-0' },
  { minute: 79, differential: -1, label: 'Romero Goal' },
  { minute: 83, differential: 0, label: 'Messi Equal' },
  { minute: 90.2, differential: 1, label: 'Enzo Winner' },
  { minute: 90.5, differential: 1, label: 'Full Time' },
];

/**
 * Match Statistics
 */
export const MATCH_STATS = [
  { label: 'Final Score', value: 'ARG 3-2 EGY', highlight: true },
  { label: 'Competition', value: 'World Cup 2026', highlight: false },
  { label: 'Stage', value: 'Round of 16', highlight: false },
  { label: 'Location', value: 'TBD', highlight: false },
  { label: 'Attendance', value: 'TBD', highlight: false },
];

/**
 * Match Statistics
 */
export const MATCH_STATS_DETAILED = {
  possession: { argentina: 58, egypt: 42 },
  shots: { argentina: 18, egypt: 12 },
  onTarget: { argentina: 6, egypt: 4 },
  corners: { argentina: 7, egypt: 3 },
  fouls: { argentina: 12, egypt: 14 },
  offsides: { argentina: 2, egypt: 1 },
  cards: {
    argentina: { yellow: 3, red: 0 },
    egypt: { yellow: 2, red: 0 },
  },
} as const;

/**
 * Key Match Facts
 */
export const MATCH_KEY_FACTS = [
  'Down 2-0 at halftime, Argentina completed one of the greatest comebacks in World Cup history',
  'Messi scored his 8th goal of the 2026 tournament',
  'With his 83rd-minute goal, Messi reached 21 career World Cup goals, breaking Miroslav Klose\'s previous record of 16',
  'This was Argentina\'s first knockout round test in 2026, and they passed with flying colors',
  'Enzo Fernández\'s winning goal came in the 90+2 minute with less than 5 minutes remaining',
  'The match took place on July 5, 2026, as part of the World Cup Round of 16',
] as const;
