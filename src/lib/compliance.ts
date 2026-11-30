import type { Vertical } from '../config/site';

/**
 * Decides whether a partner button may be shown to a reader.
 * Pure function with no dependencies: the Worker, the build and the tests share it.
 *
 * Rules of the game (closed by default):
 * - no usable country -> closed
 * - any matching "blocked" rule -> closed, even if an "allowed" rule also matches
 * - an "allowed" rule must name one country, one market and one broker (enforced by the schema)
 * - an "allowed" rule past its expiresAt date no longer counts
 */

export type RuleStatus = 'allowed' | 'blocked';

export interface ComplianceRule {
  country: string; // ISO 3166-1 alpha-2, or "*" (blocking rules only)
  vertical: Vertical | '*';
  broker: string; // broker id, or "*" (blocking rules only)
  status: RuleStatus;
  basis: string; // reference to the lawyer's written opinion
  reviewedAt: string; // YYYY-MM-DD
  expiresAt?: string; // YYYY-MM-DD; after this date the rule must be reviewed again
}

export interface CtaQuery {
  country: string | null | undefined;
  vertical: Vertical;
  broker: string;
  now: Date;
}

export type CtaDecision =
  | { open: true; basis: string }
  | { open: false; reason: 'no-country' | 'blocked' | 'not-allowed' | 'expired' };

const matches = (ruleValue: string, value: string) => ruleValue === '*' || ruleValue === value;

export function decideCta(query: CtaQuery, rules: readonly ComplianceRule[]): CtaDecision {
  const country = (query.country ?? '').toUpperCase();
  // Cloudflare reports XX when the country is unknown and T1 for Tor.
  if (!/^[A-Z]{2}$/.test(country) || country === 'XX') return { open: false, reason: 'no-country' };

  const applicable = rules.filter(
    (r) => matches(r.country, country) && matches(r.vertical, query.vertical) && matches(r.broker, query.broker),
  );
  if (applicable.some((r) => r.status === 'blocked')) return { open: false, reason: 'blocked' };

  const allowed = applicable.filter((r) => r.status === 'allowed');
  if (allowed.length === 0) return { open: false, reason: 'not-allowed' };

  const today = query.now.toISOString().slice(0, 10);
  const valid = allowed.find((r) => !r.expiresAt || r.expiresAt >= today);
  return valid ? { open: true, basis: valid.basis } : { open: false, reason: 'expired' };
}
