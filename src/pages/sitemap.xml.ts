import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { LOCALES, VERTICALS } from '../config/site';
import { hubBrokers } from '../lib/catalog';
import { absoluteUrl, localePath } from '../lib/seo';
import { canIndex, hubIsIndexable, pageIsIndexable, splitId } from '../lib/rules';

// Lists only indexable pages, using the same rules the pages use for their robots tag,
// so before launch the sitemap is empty. hreflang lives in each page's <head> only.
export const GET: APIRoute = async () => {
  const [reviews, pages] = await Promise.all([getCollection('reviews'), getCollection('pages')]);
  const urls: string[] = [];
  const add = (indexable: boolean, path: string) => {
    if (indexable) urls.push(absoluteUrl(path));
  };

  add(canIndex(), '');
  for (const lang of LOCALES) {
    add(canIndex(), localePath(lang, ''));
    for (const vertical of VERTICALS) {
      add(hubIsIndexable((await hubBrokers(lang, vertical)).length), localePath(lang, `${vertical}/`));
    }
    for (const r of reviews) {
      const { lang: l, slug } = splitId(r.id);
      if (l === lang) add(canIndex(), localePath(lang, `reviews/${slug}/`));
    }
    for (const p of pages) {
      const { lang: l, slug } = splitId(p.id);
      if (l === lang) add(pageIsIndexable(p.data.draft), localePath(lang, `${slug}/`));
    }
  }

  const body = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls
    .map((u) => `  <url><loc>${u}</loc></url>`)
    .join('\n')}\n</urlset>\n`;
  return new Response(body, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
