# Brokers

One file per broker: `<broker-id>.yaml` (lowercase letters, digits and hyphens).
The schema is `brokerSchema` in `src/lib/schemas.ts`; the build stops on any missing field.

Rules:

- Every licence needs the real licence number, a link to that entry on the regulator's own
  register, the countries that entity serves, and the date and person who checked it.
- "Declared", "N/A" or an empty licence number is refused.
- `sources` lists the pages you read, with the date you read them.
- Licence checks older than `MAX_DATA_AGE_DAYS` (src/config/site.ts) fail the tests.

See `tests/fixtures/data/brokers/example-markets.yaml` for a complete (fictional) example.
