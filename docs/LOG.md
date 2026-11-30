# Work log

Newest first. One entry per work session: date, task, what was verified and how, commits, what is blocked.

## 2026-11-30: interactive session with the owner

- Started the `rebuild` branch with engine v0.2: Astro 7 static site, strict data schemas, partner buttons closed by default, indexing closed by default, brand and domain in `site.config.json`.
- Verified with `npm run check`: 44 tests, Worker type-check, demo build and real build, post-build check of every page. Also flipped `"launched"` to `true` locally to confirm that the sitemap then lists only indexable pages, and flipped it back.
- Added the operating manual, the backlog and the owner's task list.
- Blocked on the owner: domain registration, legal entity, keyword tool, lawyers, real-account tests (see `docs/OWNER-TODO.md`).
