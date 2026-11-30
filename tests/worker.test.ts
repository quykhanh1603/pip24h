import { describe, expect, it } from 'vitest';
import { fillSlot, openSlotHtml, parseGoPath, resolveGo, slotIsOpen, type Partners } from '../worker/cta';
import type { ComplianceRule } from '../src/lib/compliance';

const now = new Date('2027-01-15T00:00:00Z');
const rules: ComplianceRule[] = [
  {
    country: 'GB',
    vertical: 'forex',
    broker: 'example-markets',
    status: 'allowed',
    basis: 'memo-test-gb-forex',
    reviewedAt: '2027-01-01',
  },
];
const partners: Partners = { 'example-markets': { forex: 'https://partner.example.com/?ref=site' } };
const target = { lang: 'en', vertical: 'forex' as const, broker: 'example-markets' };

describe('parseGoPath', () => {
  it('reads a partner path', () => {
    expect(parseGoPath('/go/en/forex/example-markets/')).toEqual(target);
    expect(parseGoPath('/go/en/forex/example-markets')).toEqual(target);
  });

  it.each([
    '/go/xx/forex/example-markets/',
    '/go/en/bonds/example-markets/',
    '/go/en/forex/Example-Markets/',
    '/go/en/forex/../admin/',
    '/go/en/forex/',
    '/en/reviews/example-markets/',
  ])('rejects %s', (path) => {
    expect(parseGoPath(path)).toBeNull();
  });
});

describe('resolveGo and slotIsOpen', () => {
  it('sends an allowed reader to the partner', () => {
    expect(resolveGo('/go/en/forex/example-markets/', 'GB', now, rules, partners)).toBe(
      'https://partner.example.com/?ref=site',
    );
  });

  it('sends every other reader back to the review', () => {
    expect(resolveGo('/go/en/forex/example-markets/', 'US', now, rules, partners)).toBe(
      '/en/reviews/example-markets/?cta=unavailable',
    );
    expect(resolveGo('/go/en/forex/example-markets/', null, now, rules, partners)).toBe(
      '/en/reviews/example-markets/?cta=unavailable',
    );
  });

  it('keeps a slot closed without a partner URL, even where it is allowed', () => {
    expect(slotIsOpen(target, 'GB', now, rules, {})).toBe(false);
    expect(slotIsOpen(target, 'GB', now, rules, partners)).toBe(true);
  });

  it('returns null for paths that are not partner links', () => {
    expect(resolveGo('/go/en/forex/', 'GB', now, rules, partners)).toBeNull();
  });
});

describe('fillSlot (what the Worker does to each [data-cta] slot)', () => {
  const slotAttributes = {
    'data-lang': 'en',
    'data-vertical': 'forex',
    'data-broker': 'example-markets',
    'data-label': 'Visit Example Markets (Forex)',
    'data-disclosure': 'Partner link',
  };
  const fakeSlot = (attrs: Record<string, string>) => {
    const state = { inner: '', attrs: { ...attrs } as Record<string, string> };
    const el = {
      getAttribute: (name: string) => state.attrs[name] ?? null,
      setAttribute: (name: string, value: string) => void (state.attrs[name] = value),
      setInnerContent: (content: string) => void (state.inner = content),
    };
    return { el, state };
  };

  it('opens an allowed slot with a /go/ link', () => {
    const { el, state } = fakeSlot(slotAttributes);
    expect(fillSlot(el, 'GB', now, rules, partners)).toBe(true);
    expect(state.inner).toContain('href="/go/en/forex/example-markets/"');
    expect(state.attrs['data-cta-state']).toBe('open');
  });

  it('leaves the slot untouched for a country that is not allowed', () => {
    const { el, state } = fakeSlot(slotAttributes);
    expect(fillSlot(el, 'US', now, rules, partners)).toBe(false);
    expect(state.inner).toBe('');
    expect(state.attrs['data-cta-state']).toBeUndefined();
  });

  it('leaves a slot with tampered attributes closed', () => {
    const { el, state } = fakeSlot({ ...slotAttributes, 'data-broker': '"><script>alert(1)</script>' });
    expect(fillSlot(el, 'GB', now, rules, partners)).toBe(false);
    expect(state.inner).toBe('');
  });
});

describe('openSlotHtml', () => {
  it('escapes text and marks the link as sponsored', () => {
    const html = openSlotHtml({ ...target, label: '<b>Visit</b>', disclosure: 'Partner "link"' });
    expect(html).toContain('href="/go/en/forex/example-markets/"');
    expect(html).toContain('rel="sponsored nofollow noopener"');
    expect(html).toContain('&lt;b&gt;Visit&lt;/b&gt;');
    expect(html).toContain('Partner &quot;link&quot;');
    expect(html).not.toContain('<b>');
  });
});
