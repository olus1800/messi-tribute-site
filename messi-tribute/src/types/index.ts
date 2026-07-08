/**
 * Type definitions for the Messi Tribute site
 * Single source of truth for all TypeScript interfaces
 */

export interface StatCard {
  label: string;
  value: string | number;
  unit?: string;
  note?: string;
  highlight?: boolean;
}

export interface TimelineEvent {
  minute: string;
  event: string;
  player: string;
  description: string;
  icon: string;
  highlight?: boolean;
  color: 'gold' | 'slate';
  metadata?: string;
}

export interface CareerMilestone {
  year: number;
  title: string;
  description: string;
  icon: string;
  items?: string[];
}

export interface MatchStats {
  label: string;
  value: string;
  highlight?: boolean;
}

export interface CountdownUnit {
  value: number;
  label: 'Days' | 'Hours' | 'Minutes' | 'Seconds';
}

export interface MomentumPoint {
  minute: number;
  differential: number;
  label?: string;
  icon?: string;
}

export interface TournamentStage {
  stage: string;
  status: 'completed' | 'current' | 'upcoming';
  icon: string;
}

export interface NavLink {
  label: string;
  href: string;
  icon?: string;
}

export interface SiteConfig {
  title: string;
  description: string;
  author: string;
  disclaimer: string;
  currentYear: number;
  lastUpdated: string;
}
