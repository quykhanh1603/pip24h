import { LAUNCHED, SOURCE_LOCALE } from '../config/site';

/**
 * Small content rules shared by the pages, the sitemap and the tests, so all enforce the same thing.
 */

/** A translated page must name a native speaker with financial knowledge who checked it. */
export const requiresNativeReviewer = (lang: string) => lang !== SOURCE_LOCALE;

/**
 * Indexing is closed by default, like partner buttons: nothing is indexable before launch
 * (staging and preview builds must never reach a search index). After launch a page is
 * indexable when its own condition holds.
 */
export const canIndex = (ok = true) => LAUNCHED && ok;

/** A vertical hub with no published review is thin: keep it out of the index and the sitemap. */
export const hubIsIndexable = (reviewCount: number) => canIndex(reviewCount > 0);

/** Draft trust pages stay out of the index and the sitemap. */
export const pageIsIndexable = (draft: boolean) => canIndex(!draft);

/** Content ids look like "<lang>/<slug>". */
export function splitId(id: string): { lang: string; slug: string } {
  const [lang = '', slug = ''] = id.split('/');
  return { lang, slug };
}

/** Dates are shown as YYYY-MM-DD in UTC so every language reads the same day. */
export const isoDay = (d: Date) => d.toISOString().slice(0, 10);
