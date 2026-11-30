// Post-build checks on dist/. Fails the build when a page could hurt SEO or break a promise:
// - every page: exactly one canonical (its own URL), hreflang including itself and x-default
// - no partner link in static HTML (only the Worker may add one, country by country)
// - every internal link points to a built page
// - sitemap.xml lists exactly the indexable pages
// - before launch (site.config.json "launched": false): every page is noindex
// - SITE_LAUNCH=1 (launch gate): "launched" is true and no draft markers are left
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { join, relative, sep } from 'node:path';

const readJson = (path) => JSON.parse(readFileSync(new URL(path, import.meta.url), 'utf8'));

const DIST = new URL('../dist/', import.meta.url).pathname;
const site = readJson('../site.config.json');
const launchGate = process.env.SITE_LAUNCH === '1';
const partnerUrls = Object.values(readJson('../worker/partners.json')).flatMap((byMarket) => Object.values(byMarket));

const errors = [];
const warnings = [];

function htmlFiles(dir) {
  return readdirSync(dir, { withFileTypes: true }).flatMap((e) => {
    const path = join(dir, e.name);
    if (e.isDirectory()) return htmlFiles(path);
    return e.name.endsWith('.html') ? [path] : [];
  });
}

function pageExists(pathname) {
  const clean = pathname.split(/[?#]/)[0];
  if (clean === '/robots.txt' || clean === '/sitemap.xml') return true;
  return existsSync(join(DIST, clean, 'index.html')) || existsSync(join(DIST, clean));
}

const pages = new Map();
for (const file of htmlFiles(DIST)) {
  const rel = relative(DIST, file).split(sep).join('/');
  if (rel === '404.html') continue;
  const url = `${site.url}/${rel.replace(/index\.html$/, '')}`;
  const html = readFileSync(file, 'utf8');

  const canonicals = [...html.matchAll(/<link rel="canonical" href="([^"]+)"/g)].map((m) => m[1]);
  if (canonicals.length !== 1 || canonicals[0] !== url) {
    errors.push(`${rel}: canonical must be ${url}, found ${canonicals.join(', ') || 'none'}`);
  }

  const hreflangs = [...html.matchAll(/<link rel="alternate" hreflang="([^"]+)" href="([^"]+)"/g)].map((m) => ({
    lang: m[1],
    href: m[2],
  }));
  if (!hreflangs.some((h) => h.href === url && h.lang !== 'x-default') && rel !== 'index.html') {
    errors.push(`${rel}: hreflang must list the page itself`);
  }
  if (!hreflangs.some((h) => h.lang === 'x-default')) errors.push(`${rel}: missing hreflang x-default`);

  if (/rel="[^"]*sponsored/.test(html) || /href="\/go\//.test(html) || html.includes('data-cta-state="open"')) {
    errors.push(`${rel}: partner links may only be added by the Worker, never in static HTML`);
  }
  for (const partnerUrl of partnerUrls) {
    if (html.includes(partnerUrl)) errors.push(`${rel}: contains the partner URL ${partnerUrl}`);
  }

  for (const [, href] of html.matchAll(/<a [^>]*href="(\/[^"]*)"/g)) {
    if (!pageExists(href)) errors.push(`${rel}: broken internal link ${href}`);
  }

  if (html.includes('data-draft')) (launchGate ? errors : warnings).push(`${rel}: has draft content`);

  const noindex = /<meta name="robots" content="noindex/.test(html);
  if (!site.launched && !noindex) errors.push(`${rel}: must be noindex before launch`);
  pages.set(url, { noindex });
}

const sitemapPath = join(DIST, 'sitemap.xml');
if (!existsSync(sitemapPath)) {
  errors.push('sitemap.xml was not built');
} else {
  const listed = new Set([...readFileSync(sitemapPath, 'utf8').matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]));
  for (const url of listed) {
    const page = pages.get(url);
    if (!page) errors.push(`sitemap.xml lists ${url}, but no such page was built`);
    else if (page.noindex) errors.push(`sitemap.xml lists ${url}, but that page is noindex`);
  }
  for (const [url, page] of pages) {
    if (!page.noindex && !listed.has(url)) errors.push(`${url} is indexable but missing from sitemap.xml`);
  }
}

if (launchGate && !site.launched) errors.push('site.config.json: "launched" must be true to pass the launch gate');

if (warnings.length) console.warn(`check-dist: ${warnings.length} page(s) with draft content, allowed before launch`);
if (errors.length) {
  console.error(`check-dist: ${errors.length} problem(s)\n- ${errors.join('\n- ')}`);
  process.exit(1);
}
const mode = launchGate ? 'launch gate' : site.launched ? 'launched' : 'staging, all noindex';
console.log(`check-dist: ${pages.size} pages OK (${mode})`);
