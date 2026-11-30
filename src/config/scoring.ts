import type { Vertical } from './site';

/** Bump the version and date on the methodology page whenever a weight or pillar changes. */
export const METHODOLOGY_VERSION = '1.0-draft';

export const PILLARS = [
  'safety',
  'costs',
  'onboarding',
  'platforms',
  'products',
  'research',
  'local',
] as const;
export type Pillar = (typeof PILLARS)[number];

/** Percent weight of each pillar, per market. Each market adds up to 100 (checked in tests). */
export const WEIGHTS: Record<Vertical, Record<Pillar, number>> = {
  stocks: { safety: 20, costs: 20, onboarding: 10, platforms: 20, products: 15, research: 10, local: 5 },
  crypto: { safety: 30, costs: 20, onboarding: 15, platforms: 15, products: 10, research: 5, local: 5 },
  forex: { safety: 35, costs: 20, onboarding: 15, platforms: 15, products: 5, research: 5, local: 5 },
};
