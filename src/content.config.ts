import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { authorSchema, brokerSchema, pageSchema, regulatorSchema, reviewSchema } from './lib/schemas';

// SITE_FIXTURES=1 builds a demo site from tests/fixtures (fictional data only),
// so templates can be checked before any real broker is published.
const dataRoot = process.env.SITE_FIXTURES === '1' ? './tests/fixtures' : './src';

const yamlIn = (dir: string) => glob({ pattern: '*.{yaml,yml}', base: `${dataRoot}/data/${dir}` });

export const collections = {
  brokers: defineCollection({ loader: yamlIn('brokers'), schema: brokerSchema }),
  regulators: defineCollection({ loader: yamlIn('regulators'), schema: regulatorSchema }),
  authors: defineCollection({ loader: yamlIn('authors'), schema: authorSchema }),
  reviews: defineCollection({
    loader: glob({ pattern: '*/*.md', base: `${dataRoot}/content/reviews` }),
    schema: reviewSchema,
  }),
  pages: defineCollection({
    loader: glob({ pattern: '*/*.md', base: './src/content/pages' }),
    schema: pageSchema,
  }),
};
