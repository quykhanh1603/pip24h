# Reviews

One Markdown file per broker and language: `<lang>/<broker-id>.md`, e.g. `en/example-markets.md`.
The file name must be the broker id. The front matter schema is `reviewSchema` in `src/lib/schemas.ts`.

- `author` and `reviewer` must be different people.
- A language other than English needs `nativeReviewer`.
- `testLog` holds the dated steps of the real-account test. The page shows "tested" only from this log,
  so the site cannot claim a test that did not happen.

See `tests/fixtures/content/reviews/en/example-markets.md` for a complete (fictional) example.
