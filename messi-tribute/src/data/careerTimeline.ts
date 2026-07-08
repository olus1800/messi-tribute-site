/**
 * Career Timeline Data
 * Verified milestones in Lionel Messi's career
 */

import type { CareerMilestone } from '../types';

export const CAREER_MILESTONES: CareerMilestone[] = [
  {
    year: 2004,
    title: 'Barcelona Debut',
    description: 'First professional appearance for FC Barcelona',
    icon: '🎯',
    items: ['La Liga debut', 'Start of legendary era at Barça'],
  },
  {
    year: 2008,
    title: 'First Treble Season',
    description: 'Barcelona wins La Liga, Copa del Rey, and UEFA Champions League',
    icon: '🏆',
    items: ['Primera Treble for Barça', 'Rise to global prominence'],
  },
  {
    year: 2009,
    title: '2008-09 Historic Season',
    description: 'Messi reaches peak form at Barcelona with 47 goals in 53 games',
    icon: '⚡',
    items: ['2nd Ballon d\'Or', 'Champions League winner', 'La Liga champion'],
  },
  {
    year: 2015,
    title: 'Historic Season Continues',
    description: 'Fifth Ballon d\'Or award and continued dominance',
    icon: '👑',
    items: ['5th Ballon d\'Or', 'Multiple La Liga titles', 'Copa del Rey victories'],
  },
  {
    year: 2021,
    title: 'Paris Saint-Germain Transfer',
    description: 'Messi joins PSG after 20 seasons with Barcelona',
    icon: '🚀',
    items: ['Historic move to Ligue 1', 'Champions League ambitions', 'Ligue 1 experience'],
  },
  {
    year: 2022,
    title: 'World Cup Glory',
    description: 'Lionel Messi finally wins the FIFA World Cup with Argentina',
    icon: '🌟',
    items: ['World Cup champion', 'Finals MVP candidate', 'Redemption for Argentina', 'First World Cup at age 35'],
  },
  {
    year: 2023,
    title: 'Inter Miami Transfer',
    description: 'Messi joins MLS club Inter Miami CF',
    icon: '🌎',
    items: ['MLS debut', 'Continued excellence in new league', 'Global ambassador for MLS'],
  },
  {
    year: 2026,
    title: 'World Cup 2026 Campaign',
    description: 'Argentina\'s journey in World Cup 2026 with Messi leading the charge',
    icon: '🎪',
    items: ['Historic comeback vs Egypt (3-2, R16)', '8 tournament goals through QF', '21 career World Cup goals (all-time record)', 'Quarterfinal vs Switzerland/Colombia'],
  },
];

/**
 * Career Records - Curated list
 */
export const CAREER_RECORDS = [
  {
    title: 'Ballon d\'Or Awards',
    value: 8,
    unit: 'all-time record',
  },
  {
    title: 'World Cup Goals',
    value: 21,
    unit: 'all-time record',
  },
  {
    title: 'International Caps',
    value: '~200',
    unit: 'for Argentina',
  },
  {
    title: 'Career Goals',
    value: '~918',
    unit: 'club + country (verify)',
  },
  {
    title: 'Argentina National Goals',
    value: '~124',
    unit: 'national record',
  },
  {
    title: 'World Cups Won',
    value: 1,
    unit: 'Qatar 2022',
  },
] as const;

/**
 * Iconic Quotes
 */
export const ICONIC_QUOTES = [
  {
    text: 'I always dream about winning the World Cup.',
    context: 'Before 2022 Qatar World Cup',
  },
  {
    text: 'Everything I do, I do it to help my team win.',
    context: 'On his approach to football',
  },
  {
    text: 'The most important thing is to be happy.',
    context: 'On life and career balance',
  },
] as const;
