import { describe, expect, it } from 'vitest';
import { absoluteUrl, alternates, localePath } from '../src/lib/seo';
import { BRAND, LAUNCHED, SITE_URL } from '../src/config/site';
import { canIndex, hubIsIndexable, pageIsIndexable } from '../src/lib/rules';
import { t } from '../src/i18n';

describe('URLs', () => {
  it('builds absolute URLs from the configured site URL', () => {
    expect(SITE_URL).toMatch(/^https:\/\/[^/]+$/);
    expect(absoluteUrl('')).toBe(`${SITE_URL}/`);
    expect(absoluteUrl('/en/reviews/x/')).toBe(`${SITE_URL}/en/reviews/x/`);
  });

  it('puts the language first', () => {
    expect(localePath('en', '')).toBe('en/');
    expect(localePath('en', '/reviews/x/')).toBe('en/reviews/x/');
  });
});

describe('hreflang alternates', () => {
  it('points x-default of a home page to the language chooser', () => {
    expect(alternates('', ['en'])).toEqual([
      { hreflang: 'en', href: `${SITE_URL}/en/` },
      { hreflang: 'x-default', href: `${SITE_URL}/` },
    ]);
  });

  it('points x-default of any other page to its English version', () => {
    expect(alternates('reviews/x/', ['en'])).toEqual([
      { hreflang: 'en', href: `${SITE_URL}/en/reviews/x/` },
      { hreflang: 'x-default', href: `${SITE_URL}/en/reviews/x/` },
    ]);
  });

  it('lists only languages in which the page exists', () => {
    expect(alternates('reviews/x/', [])).toEqual([]);
  });
});

describe('indexing is closed by default', () => {
  it('lets nothing be indexed before launch, and only qualifying pages after', () => {
    expect(canIndex()).toBe(LAUNCHED);
    expect(canIndex(false)).toBe(false);
    expect(hubIsIndexable(0)).toBe(false);
    expect(hubIsIndexable(3)).toBe(LAUNCHED);
    expect(pageIsIndexable(true)).toBe(false);
    expect(pageIsIndexable(false)).toBe(LAUNCHED);
  });
});

describe('brand name', () => {
  it('comes from site.config.json through the {brand} variable', () => {
    expect(BRAND.length).toBeGreaterThan(0);
    expect(t('en', 'home.title')).toContain(BRAND);
    expect(t('en', 'home.title')).not.toContain('{brand}');
  });
});
