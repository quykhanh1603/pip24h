# Broker review site: `rebuild` branch

This branch is a from-scratch rebuild. The old site lives on `master`. Nothing here applies to `master`, and nothing here may change it.

Owner's instruction of 30 Nov 2026: on this branch Claude works on its own, inside the limits in `docs/OPERATIONS.md`. Read that file before doing any work.

Quick facts:

- Stack: Astro 7 static site plus a Cloudflare Worker (`worker/`).
- Brand, domain and launch state live in one file: `site.config.json`.
- `npm run check` must pass before every push.
- Work comes from `docs/BACKLOG.md`. Tasks only the owner can do go to `docs/OWNER-TODO.md`.
- The repository is public. Never commit secrets, personal data, legal opinions, contracts, real partner links, or a domain name that is not registered yet.
