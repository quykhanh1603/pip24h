import { describe, expect, it } from 'vitest';
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { parse } from 'yaml';
import type { ZodType } from 'astro/zod';
import { authorSchema, brokerSchema, pageSchema, regulatorSchema, reviewSchema } from '../src/lib/schemas';
import { LOCALES, MAX_DATA_AGE_DAYS, TRUST_PAGES } from '../src/config/site';
import { WEIGHTS } from '../src/config/scoring';
import { requiresNativeReviewer, splitId } from '../src/lib/rules';
import en from '../src/i18n/en.json';

interface RawEntry {
  id: string;
  data: unknown;
}

const ID = /^[a-z0-9-]+$/;

function yamlEntries(dir: string): RawEntry[] {
  if (!existsSync(dir)) return [];
  return readdirSync(dir)
    .filter((f) => /\.ya?ml$/.test(f))
    .map((f) => ({ id: f.replace(/\.ya?ml$/, ''), data: parse(readFileSync(join(dir, f), 'utf8')) }));
}

function markdownEntries(dir: string): RawEntry[] {
  if (!existsSync(dir)) return [];
  return readdirSync(dir, { withFileTypes: true })
    .filter((d) => d.isDirectory())
    .flatMap((d) =>
      readdirSync(join(dir, d.name))
        .filter((f) => f.endsWith('.md'))
        .map((f) => {
          const front = /^---\n([\s\S]*?)\n---/.exec(readFileSync(join(dir, d.name, f), 'utf8'));
          if (!front) throw new Error(`${d.name}/${f}: missing front matter`);
          return { id: `${d.name}/${f.replace(/\.md$/, '')}`, data: parse(front[1]!) };
        }),
    );
}

function parseAll<T>(schema: ZodType<T>, entries: RawEntry[]) {
  return entries.map((e) => {
    const result = schema.safeParse(e.data);
    if (!result.success) throw new Error(`${e.id}: ${result.error.message}`);
    return { id: e.id, data: result.data };
  });
}

const load = (root: string) => ({
  brokers: parseAll(brokerSchema, yamlEntries(`${root}/data/brokers`)),
  regulators: parseAll(regulatorSchema, yamlEntries(`${root}/data/regulators`)),
  authors: parseAll(authorSchema, yamlEntries(`${root}/data/authors`)),
  reviews: parseAll(reviewSchema, markdownEntries(`${root}/content/reviews`)),
});

describe.each(['src', 'tests/fixtures'])('data in %s', (root) => {
  it('every file matches its schema and has a valid id', () => {
    const d = load(root);
    for (const e of [...d.brokers, ...d.regulators, ...d.authors]) expect(e.id).toMatch(ID);
  });

  it('every reference points to an existing entry', () => {
    const d = load(root);
    const exists = (list: { id: string }[], id: string) => list.some((x) => x.id === id);
    const problems: string[] = [];
    for (const b of d.brokers) {
      for (const e of b.data.entities) {
        if (!exists(d.regulators, e.regulator)) problems.push(`${b.id}: unknown regulator ${e.regulator}`);
        if (!exists(d.authors, e.verifiedBy)) problems.push(`${b.id}: unknown checker ${e.verifiedBy}`);
      }
    }
    for (const r of d.reviews) {
      const { lang, slug } = splitId(r.id);
      if (r.data.broker !== slug) problems.push(`${r.id}: the file name must be the broker id`);
      if (!exists(d.brokers, r.data.broker)) problems.push(`${r.id}: unknown broker ${r.data.broker}`);
      for (const person of [r.data.author, r.data.reviewer, r.data.nativeReviewer]) {
        if (person && !exists(d.authors, person)) problems.push(`${r.id}: unknown person ${person}`);
      }
      if (requiresNativeReviewer(lang) && !r.data.nativeReviewer) problems.push(`${r.id}: needs a native reviewer`);
    }
    expect(problems).toEqual([]);
  });
});

describe('real data stays fresh', () => {
  it(`licences in src/data were checked in the last ${MAX_DATA_AGE_DAYS} days`, () => {
    const cutoff = Date.now() - MAX_DATA_AGE_DAYS * 86_400_000;
    const stale = load('src').brokers.flatMap((b) =>
      b.data.entities.filter((e) => e.verifiedAt.getTime() < cutoff).map((e) => `${b.id}/${e.id}`),
    );
    expect(stale).toEqual([]);
  });
});

describe('trust pages and translations', () => {
  it('every language has every trust page', () => {
    const pages = parseAll(pageSchema, markdownEntries('src/content/pages'));
    const missing = LOCALES.flatMap((l) =>
      TRUST_PAGES.filter((p) => !pages.some((x) => x.id === `${l}/${p}`)).map((p) => `${l}/${p}`),
    );
    expect(missing).toEqual([]);
  });

  it('every language file has exactly the keys of en.json', () => {
    for (const l of LOCALES) {
      const file = JSON.parse(readFileSync(`src/i18n/${l}.json`, 'utf8')) as Record<string, string>;
      expect(Object.keys(file).sort()).toEqual(Object.keys(en).sort());
    }
  });
});

describe('scoring', () => {
  it('the weights of every market add up to 100', () => {
    for (const [market, weights] of Object.entries(WEIGHTS)) {
      expect(Object.values(weights).reduce((a, b) => a + b, 0), market).toBe(100);
    }
  });
});
