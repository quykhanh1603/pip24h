# Broker review site (rebuild)

Independent reviews of stock brokers, crypto exchanges and forex brokers, for readers in many countries.

This branch, `rebuild`, starts from zero. The old site lives on `master` and is not touched from here.

**Version 0.2 (30 Nov 2026):** the engine only. There is no real broker data yet; a fictional broker in `tests/fixtures` shows how the pages look. The site is in staging mode, so every page is noindex.

## What the engine does

- **Static site on Astro 7**, one folder per language (`/en/` today). A new language is added only after it passes 4 criteria: demand, competition, legal monetisation, a native reviewer.
- **Strict data.** Brokers (each licensed company and the countries it serves), regulators, authors, reviews and trust pages all have schemas in `src/lib/schemas.ts`. The build stops on missing or vague data, such as a licence number written as "Declared".
- **Partner buttons closed by default.** Static HTML never contains a partner link. An edge Worker opens a button only where `src/data/compliance.json` allows that country, market and broker, and a partner URL exists. `/go/` links check the country again.
- **Indexing closed by default.** While `"launched"` is `false` in `site.config.json`, every page is noindex and the sitemap is empty, so a staging or preview build cannot reach a search index.
- **SEO basics from one source:** canonical, hreflang with x-default, a sitemap listing only indexable pages, robots.txt, JSON-LD.
- **Checks:** unit and data tests, a Worker type-check, and a check of every built page (`scripts/check-dist.mjs`). GitHub Actions runs them on every push.

## Commands

```sh
npm install
npm run dev                    # local site
npm test                       # unit and data tests
npm run build                  # real data, then the post-build check
npm run build:demo             # fictional fixtures, to look at the templates
npm run check                  # all of the above
SITE_LAUNCH=1 npm run build    # launch gate: fails while anything is unfinished
```

## How it fits together

```
site.config.json ------------------------------------> brand, domain, launch state (one source)
src/data/**/*.yaml + src/content/**/*.md --schemas--> astro build --> dist/ (static HTML, partner slots closed)
src/data/compliance.json + partner URLs ------------> edge Worker --> opens allowed slots per country, serves /go/
```

## Everyday tasks

- **Add a broker:** see `src/data/brokers/README.md`.
- **Add a review:** see `src/content/reviews/README.md`.
- **Allow partner buttons in a country (owner only):** add an `allowed` rule to `src/data/compliance.json` naming one country, one market and one broker, with the lawyer's memo id in `basis` and an `expiresAt` date. A `blocked` rule always wins.
- **Add a language:** add its code to `LOCALES` and `LANGUAGE_NAMES` in `src/config/site.ts`, create `src/i18n/<lang>.json` with every key of `en.json`, add the trust pages under `src/content/pages/<lang>/`, and give every translated review a `nativeReviewer`.
- **Set the brand and domain:** edit `site.config.json`. Nothing else hard-codes them.

## Working on this project

- `docs/OPERATIONS.md`: how work is chosen, checked and reported, and the hard limits.
- `docs/BACKLOG.md`: the ordered task list.
- `docs/OWNER-TODO.md`: tasks only the owner can do (in Vietnamese).
- `docs/DECISIONS.md`: what was decided and why.
- `docs/LOG.md`: what each work session did.

## Deploy (not done yet)

Cloudflare Workers with static assets: `npm run build`, then `npx wrangler deploy`. Wrangler is not a dependency yet; add it when the Cloudflare account is ready and check `compatibility_date` in `wrangler.toml`.

## Before launch

- Set the brand and domain in `site.config.json`, then set `"launched": true`.
- Set `LEGAL_ENTITY` in `src/config/site.ts`; finish the about, contact and methodology pages.
- `SITE_LAUNCH=1 npm run build` must pass.
