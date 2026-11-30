import type { APIRoute } from 'astro';
import { absoluteUrl } from '../lib/seo';

// /go/ links are partner redirects: keep crawlers out of them.
// The policy for AI crawlers is an open decision (see docs/DECISIONS.md).
export const GET: APIRoute = () =>
  new Response(`User-agent: *\nDisallow: /go/\n\nSitemap: ${absoluteUrl('sitemap.xml')}\n`, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
