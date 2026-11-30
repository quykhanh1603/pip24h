import { describe, expect, it } from 'vitest';
import { decideCta, type ComplianceRule } from '../src/lib/compliance';
import { complianceFileSchema } from '../src/lib/compliance-schema';
import complianceFile from '../src/data/compliance.json';

const now = new Date('2027-01-15T00:00:00Z');
const allowGbForex: ComplianceRule = {
  country: 'GB',
  vertical: 'forex',
  broker: 'example-markets',
  status: 'allowed',
  basis: 'memo-test-gb-forex',
  reviewedAt: '2027-01-01',
};
const ask = (country: string | null, rules: ComplianceRule[]) =>
  decideCta({ country, vertical: 'forex', broker: 'example-markets', now }, rules);

describe('decideCta: closed by default', () => {
  it('stays closed when there are no rules', () => {
    expect(ask('GB', [])).toEqual({ open: false, reason: 'not-allowed' });
  });

  it.each([null, '', 'XX', 'T1', 'gbr'])('stays closed when the country is unusable (%s)', (country) => {
    expect(ask(country, [allowGbForex])).toEqual({ open: false, reason: 'no-country' });
  });

  it('opens only for the exact country, market and broker that were allowed', () => {
    expect(ask('GB', [allowGbForex])).toEqual({ open: true, basis: 'memo-test-gb-forex' });
    expect(ask('gb', [allowGbForex]).open).toBe(true);
    expect(ask('FR', [allowGbForex]).open).toBe(false);
    expect(decideCta({ country: 'GB', vertical: 'crypto', broker: 'example-markets', now }, [allowGbForex]).open).toBe(false);
    expect(decideCta({ country: 'GB', vertical: 'forex', broker: 'other-broker', now }, [allowGbForex]).open).toBe(false);
  });

  it('lets a block win over an allow', () => {
    const blockAllForexInGb: ComplianceRule = { ...allowGbForex, broker: '*', status: 'blocked', basis: 'memo-block' };
    expect(ask('GB', [allowGbForex, blockAllForexInGb])).toEqual({ open: false, reason: 'blocked' });
  });

  it('closes an allow that has expired', () => {
    expect(ask('GB', [{ ...allowGbForex, expiresAt: '2027-01-14' }])).toEqual({ open: false, reason: 'expired' });
    expect(ask('GB', [{ ...allowGbForex, expiresAt: '2027-01-15' }]).open).toBe(true);
  });
});

describe('compliance.json', () => {
  it('matches the schema', () => {
    const result = complianceFileSchema.safeParse(complianceFile);
    expect(result.success, result.success ? '' : result.error.message).toBe(true);
  });

  it.each(['country', 'vertical', 'broker'] as const)('refuses an "allowed" rule with a wildcard %s', (field) => {
    const file = { version: 1, rules: [{ ...allowGbForex, [field]: '*' }] };
    expect(complianceFileSchema.safeParse(file).success).toBe(false);
  });

  it('accepts a wildcard "blocked" rule', () => {
    const file = { version: 1, rules: [{ ...allowGbForex, country: '*', broker: '*', status: 'blocked' }] };
    expect(complianceFileSchema.safeParse(file).success).toBe(true);
  });
});
