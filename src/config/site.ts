import siteConfig from '../../site.config.json';

/**
 * Single source of truth for site-wide settings.
 * Brand, domain and launch state live in /site.config.json, so the build, the Worker,
 * the tests and scripts/check-dist.mjs all read the same values.
 */
export const BRAND: string = siteConfig.brand;
export const SITE_URL: string = siteConfig.url;

/** false = staging: every page is noindex and the sitemap is empty (see canIndex in src/lib/rules.ts). */
export const LAUNCHED: boolean = siteConfig.launched;

/**
 * Languages that are built and published. Add a language here only when it has
 * passed the 4 criteria in the plan (demand, competition, legal monetisation, a native
 * reviewer) and its src/i18n/<lang>.json exists.
 */
export const LOCALES = ['en'] as const;
export type Locale = (typeof LOCALES)[number];

/** Source language: every other language is translated from it and needs a native reviewer. */
export const SOURCE_LOCALE: Locale = 'en';

export const LANGUAGE_NAMES: Record<Locale, string> = {
  en: 'English',
};

export const VERTICALS = ['stocks', 'crypto', 'forex'] as const;
export type Vertical = (typeof VERTICALS)[number];

/** Trust pages every language must have (src/content/pages/<lang>/<slug>.md). */
export const TRUST_PAGES = [
  'about',
  'methodology',
  'how-we-make-money',
  'editorial-policy',
  'corrections',
  'contact',
] as const;
export type TrustPage = (typeof TRUST_PAGES)[number];

/** Licence data older than this (days since verifiedAt) fails the freshness test. */
export const MAX_DATA_AGE_DAYS = 180;

export interface LegalEntity {
  name: string;
  registration: string;
  country: string;
}

/** Fill in before launch. While it is null, every page carries a draft marker and the launch check fails. */
export const LEGAL_ENTITY = null as LegalEntity | null;
