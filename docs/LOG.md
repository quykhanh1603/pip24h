# Work log

Newest first. One entry per work session: date, task, what was verified and how, commits, what is blocked.

## 2026-12-01: interactive session with the owner

- No code change. Synced the owner's task list, the backlog and the decision log with the owner's decisions of 1 December: old scheduled task off, owner operates under their own name for now, hosting on Cloudflare Workers Builds from a new private repository, staging behind Cloudflare Access.
- Backlog: T-013 now targets Workers Builds and Cloudflare Access; added T-022 (one public address at launch).
- The scheduled task for this branch is switched off (since 1 December, before its first run). It is turned on again only when the owner asks.
- Verified with `npm run check`.
- Blocked on the owner: see `docs/OWNER-TODO.md`.

## 2026-11-30: interactive session with the owner

- Started the `rebuild` branch with engine v0.2: Astro 7 static site, strict data schemas, partner buttons closed by default, indexing closed by default, brand and domain in `site.config.json`.
- Verified with `npm run check`: 44 tests, Worker type-check, demo build and real build, post-build check of every page. Also flipped `"launched"` to `true` locally to confirm that the sitemap then lists only indexable pages, and flipped it back.
- Added the operating manual, the backlog and the owner's task list.
- Blocked on the owner: domain registration, legal entity, keyword tool, lawyers, real-account tests (see `docs/OWNER-TODO.md`).
