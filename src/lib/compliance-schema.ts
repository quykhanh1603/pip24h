import { z } from 'astro/zod';
import { VERTICALS } from '../config/site';

/**
 * Schema for src/data/compliance.json. Kept apart from compliance.ts so the
 * Worker bundle stays free of zod.
 */
export const complianceRuleSchema = z
  .object({
    country: z.union([z.literal('*'), z.string().regex(/^[A-Z]{2}$/)]),
    vertical: z.union([z.literal('*'), z.enum(VERTICALS)]),
    broker: z.union([z.literal('*'), z.string().regex(/^[a-z0-9-]+$/)]),
    status: z.enum(['allowed', 'blocked']),
    basis: z.string().min(3),
    reviewedAt: z.iso.date(),
    expiresAt: z.iso.date().optional(),
  })
  .refine((r) => r.status === 'blocked' || (r.country !== '*' && r.vertical !== '*' && r.broker !== '*'), {
    message: 'An "allowed" rule must name one country, one market and one broker. Wildcards may only block.',
  });

export const complianceFileSchema = z.object({
  version: z.literal(1),
  rules: z.array(complianceRuleSchema),
});
