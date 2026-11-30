import { SITE_URL, LOCALES, SOURCE_LOCALE, type Locale } from '../config/site';

/** Absolute URL for a site path such as "en/reviews/x/" ("" is the root). */
export function absoluteUrl(path: string): string {
  return `${SITE_URL}/${path.replace(/^\/+/, '')}`;
}

/** Path of a page in one language. `rest` is the part after the language, e.g. "reviews/x/", or "" for the home page. */
export function localePath(lang: Locale, rest: string): string {
  return `${lang}/${rest.replace(/^\/+/, '')}`;
}

export interface Alternate {
  hreflang: string;
  href: string;
}

/**
 * hreflang links for one page, built from one source so every version lists the same set.
 * `available` = the languages in which this page really exists.
 * Every version lists all versions including itself, plus x-default:
 * the language chooser for home pages, the source-language version for every other page.
 */
export function alternates(rest: string, available: readonly Locale[]): Alternate[] {
  const langs = LOCALES.filter((l) => available.includes(l));
  const links: Alternate[] = langs.map((l) => ({ hreflang: l, href: absoluteUrl(localePath(l, rest)) }));
  const isHome = rest.replace(/^\/+|\/+$/g, '') === '';
  const xDefault = isHome
    ? absoluteUrl('')
    : available.includes(SOURCE_LOCALE)
      ? absoluteUrl(localePath(SOURCE_LOCALE, rest))
      : null;
  return xDefault ? [...links, { hreflang: 'x-default', href: xDefault }] : links;
}
