import rulesFile from '../src/data/compliance.json';
import partnersFile from './partners.json';
import type { ComplianceRule } from '../src/lib/compliance';
import { fillSlot, resolveGo, type Partners } from './cta';

/**
 * Edge Worker in front of the static site.
 * 1. /go/<lang>/<market>/<broker>/ -> partner, only if allowed for the reader's country.
 * 2. HTML pages -> fill partner-button slots ([data-cta]) that the rules allow; all others stay closed.
 * Everything else is served unchanged from the static assets.
 */

interface Env {
  ASSETS: Fetcher;
}

const rules = rulesFile.rules as ComplianceRule[];
const partners = partnersFile as Partners;

export default {
  async fetch(request, env): Promise<Response> {
    const url = new URL(request.url);
    const country = request.cf?.country ?? null;
    const now = new Date();

    if (url.pathname.startsWith('/go/')) {
      const location = resolveGo(url.pathname, country, now, rules, partners);
      if (!location) return new Response('Not found', { status: 404 });
      return new Response(null, {
        status: 302,
        headers: { Location: location, 'Cache-Control': 'private, no-store', 'X-Robots-Tag': 'noindex, nofollow' },
      });
    }

    const response = await env.ASSETS.fetch(request);
    if (!response.headers.get('content-type')?.includes('text/html')) return response;

    const rewritten = new HTMLRewriter()
      .on('[data-cta]', { element: (el) => void fillSlot(el, country, now, rules, partners) })
      .transform(response);
    const headers = new Headers(rewritten.headers);
    // The page now depends on the reader's country: no shared cache may hand it to someone else.
    headers.set('Cache-Control', 'private, max-age=0, must-revalidate');
    return new Response(rewritten.body, { status: rewritten.status, statusText: rewritten.statusText, headers });
  },
} satisfies ExportedHandler<Env>;
