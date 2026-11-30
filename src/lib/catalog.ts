import { getCollection } from 'astro:content';
import type { Locale, Vertical } from '../config/site';
import { splitId } from './rules';

/** Active brokers in a market that have a published review in this language, A to Z. Used by the hub pages and the sitemap. */
export async function hubBrokers(lang: Locale, vertical: Vertical) {
  const [brokers, reviews] = await Promise.all([
    getCollection('brokers'),
    getCollection('reviews', (r) => splitId(r.id).lang === lang),
  ]);
  const reviewed = new Set(reviews.map((r) => r.data.broker));
  return brokers
    .filter((b) => b.data.status === 'active' && b.data.verticals.includes(vertical) && reviewed.has(b.id))
    .sort((a, b) => a.data.name.localeCompare(b.data.name, 'en'));
}
