import { z } from 'astro/zod';
import { VERTICALS } from '../config/site';

/**
 * Schemas for every data file. Astro checks content against them at build time
 * (src/content.config.ts) and the tests check the raw files (tests/data.test.ts),
 * so a broken or incomplete entry stops the build instead of reaching readers.
 */

const id = z.string().regex(/^[a-z0-9-]+$/, 'Use lowercase letters, digits and hyphens');
const countryCode = z.string().regex(/^[A-Z]{2}$/, 'Use an ISO 3166-1 alpha-2 country code, e.g. GB');
const date = z.coerce.date();
const httpsUrl = z.url().refine((u) => u.startsWith('https://'), 'Use an https:// URL');

/** A legal entity of a broker and the licence that lets it serve some countries. */
export const entitySchema = z.object({
  id,
  legalName: z.string().min(2),
  regulator: id,
  licenseNumber: z
    .string()
    .trim()
    .min(1)
    .refine((v) => !/^(declared|n\/?a|unknown|tbd)$/i.test(v), 'Give the real licence number from the register'),
  registerUrl: httpsUrl,
  servesCountries: z.array(countryCode).min(1),
  verifiedAt: date,
  verifiedBy: id,
});

export const sourceSchema = z.object({
  url: httpsUrl,
  accessedAt: date,
});

export const brokerSchema = z.object({
  name: z.string().min(2),
  website: httpsUrl,
  verticals: z.array(z.enum(VERTICALS)).min(1),
  status: z.enum(['active', 'suspended', 'closed']),
  entities: z.array(entitySchema),
  sources: z.array(sourceSchema).min(1),
});

export const regulatorSchema = z.object({
  name: z.string().min(2),
  shortName: z.string().min(2),
  country: countryCode,
  website: httpsUrl,
  registerUrl: httpsUrl,
});

export const authorSchema = z.object({
  name: z.string().min(2),
  role: z.string().min(2),
  bio: z.string().min(40),
  expertise: z.array(z.string()).min(1),
  languages: z.array(z.string().regex(/^[a-z]{2}(-[A-Z]{2})?$/)).min(1),
  links: z.array(httpsUrl).default([]),
});

export const TEST_STEPS = [
  'account-opened',
  'kyc-approved',
  'deposit',
  'trade',
  'withdrawal-requested',
  'withdrawal-received',
] as const;

export const testStepSchema = z.object({
  date,
  step: z.enum(TEST_STEPS),
  note: z.string().min(3),
  evidence: z.string().optional(),
});

/** Front matter of src/content/reviews/<lang>/<broker-id>.md */
export const reviewSchema = z
  .object({
    broker: id,
    title: z.string().min(10).max(70),
    description: z.string().min(50).max(160),
    author: id,
    reviewer: id,
    nativeReviewer: id.optional(),
    publishedAt: date,
    updatedAt: date,
    testLog: z.array(testStepSchema).default([]),
  })
  .refine((r) => r.author !== r.reviewer, {
    message: 'The fact-checker must be a different person from the author',
    path: ['reviewer'],
  });

/** Front matter of src/content/pages/<lang>/<slug>.md (trust pages). */
export const pageSchema = z.object({
  title: z.string().min(5).max(70),
  description: z.string().min(50).max(160),
  updatedAt: date,
  draft: z.boolean().default(false),
});
