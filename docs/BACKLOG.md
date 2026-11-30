# Backlog

How to use this list: take the first task with status `todo` whose dependencies are `done`. Work on one task at a time. When you stop, update its status and leave a note for the next session. Rules for all work are in `docs/OPERATIONS.md`.

Status values: `todo`, `doing`, `done`, `blocked` (say what unblocks it).

---

## T-001 Say honestly who checked each licence

- Status: todo
- Depends on: none
- Why: licence checks made by an unattended session must never look like a person made them.
- Do: in `src/lib/schemas.ts`, give each licensed entity a `verifiedMethod` of `automated` or `human`. Require `verifiedBy` (an author id) only when the method is `human`. Show the method on the review page next to the check date. Update fixtures, tests, `src/data/brokers/README.md` and the editorial policy page.
- Done when: `npm run check` passes and the demo review page shows the method for each licence.

## T-002 Regulator directory, first 25

- Status: todo
- Depends on: none
- Why: every licence on the site links to a regulator. Reviews cannot be built without this directory.
- Do: add a `checkedAt` date to `regulatorSchema`. Create one YAML file per regulator in `src/data/regulators/`, only after opening the regulator's official website and its public register search page in this session. Start with the regulators that license the most retail brokers and exchanges in Europe, North America, Asia-Pacific, the Middle East, Africa and Latin America, plus the common offshore ones. List skipped regulators and the reason in `docs/data-notes/regulators.md`.
- Done when: at least 25 regulator files pass the schema and tests, each with URLs opened in the session.

## T-003 Legal desk research, batch 1: Japan, United Kingdom, United States, Australia, France

- Status: todo
- Depends on: none
- Why: partner buttons stay closed in every country until the owner's lawyer says otherwise. The lawyer needs a precise brief, and the site needs `blocked` rules where the law is explicit.
- Do: one file per country, `docs/legal/<CC>.md`, covering the rules for a website that reviews and refers readers to (a) forex and CFD brokers, (b) crypto exchanges, (c) stock brokers. For each: what the regulator or the law says, penalties, any action taken against review or affiliate sites, the primary sources with URL and date opened, and numbered questions for a local lawyer. Start from `docs/legal/seed-sources.md`, and open every source again. Add `blocked` rules to `src/data/compliance.json` only where a primary source is explicit. Never add `allowed` rules.
- Done when: five country files exist, each with primary sources and lawyer questions, and `npm run check` passes.

## T-004 Methodology v1 with tiers

- Status: todo
- Depends on: none
- Why: readers and search engines must be able to see how every score is produced. Tiers give readers one clear answer per broker and country.
- Do: write `docs/methodology.md`. For each pillar and market, list the measurable metrics, the data source, how each is measured and how it maps to 0 to 100. Define how a total score maps to a tier (for example S, A, B, C, D), and how a broker's tier in a country depends on whether a licensed entity serves that country. Define objective, sourced criteria for the strength of a regulator. Do not copy any competitor's scale. Implement the maths as pure functions in `src/lib/scoring.ts` with tests, update `src/config/scoring.ts` and bump `METHODOLOGY_VERSION`, and update the methodology page.
- Done when: the document, the code and the tests exist, and the demo build shows a tier computed from fixture data.

## T-005 Review framework and real-account test protocol

- Status: todo
- Depends on: T-004
- Why: the owner's testers need exact steps, and every review must follow one structure.
- Do: write `docs/review-framework.md` (sections of a review, the evidence each section needs, what may never be claimed) and `docs/test-protocol.md` (steps for a human tester: opening an account, identity check, deposit, trade, withdrawal; what to record; how to keep evidence; how to remove personal data from screenshots). Add a test-log template that matches `reviewSchema`.
- Done when: both documents and the template exist and the template passes the schema.

## T-006 Coverage plan: the first 30 brokers and exchanges

- Status: todo
- Depends on: T-002
- Why: reviewing the right 30 first matters more than reviewing 300.
- Do: read the owner's list with `git show origin/master:automation/broker-queue.csv` (fetch `master` with `--depth=1` first; never check it out). Combine it with public signals opened in the session. Propose 10 per market with reasons and sources in `docs/coverage-plan.md`. Mark search-volume validation as waiting for the owner's keyword tool.
- Done when: the plan lists 30 names, each with a reason and at least one source.

## T-007 Design system v1

- Status: todo
- Depends on: T-004
- Why: one look and one set of components for every page type and language.
- Do: design tokens for colour, type and spacing in light and dark; components for broker card, tier badge, licence table, test log, partner-button slot (open, closed), country notice and comparison table; a style guide page at `/en/styleguide/` that is always noindex. Meet WCAG AA contrast. No web fonts, no JavaScript on content pages unless a feature needs it. The design must not depend on the brand name or a logo.
- Done when: the demo review page uses the components and `npm run check` passes, including a new check that content pages ship no script other than JSON-LD.

## T-008 Legal desk research, batch 2: European Union rules, Germany, Spain, Italy, Netherlands, Poland, Cyprus

- Status: todo
- Depends on: T-003
- Do and done when: as T-003. Cover the EU-wide rules first (ESMA measures on CFDs, MiCA for crypto, marketing rules), then each country.

## T-009 Broker data: first 10

- Status: todo
- Depends on: T-001, T-002, T-006
- Why: real data is the base of every page type.
- Do: for each of the first 10 names in the coverage plan, find the legal entities and licences on the regulators' own registers, opened in this session. Write `src/data/brokers/<id>.yaml` with `verifiedMethod: automated`. Leave out anything you cannot confirm. Record conflicts in `docs/data-notes/<id>.md`. Do not write reviews.
- Done when: 10 broker files pass the schema and every licence links to its register entry.

## T-010 Legal desk research, batch 3: Vietnam, Indonesia, Malaysia, Thailand, Philippines, Singapore, Hong Kong, South Korea, India

- Status: todo
- Depends on: T-003
- Do and done when: as T-003.

## T-011 Competitor study: BrokerChooser

- Status: todo
- Depends on: none
- Do: study its site structure, tools, language strategy, evidence shown on reviews, and how it earns money. Write `docs/competitors/brokerchooser.md` with what to learn and what to avoid, and add any resulting tasks to this backlog.
- Done when: the document exists with sources opened in the session.

## T-012 Keep partner links out of the repository

- Status: todo
- Depends on: none
- Why: the owner does not want real partner links in the code, and the repository is public.
- Do: make the Worker read partner URLs from a Cloudflare KV namespace or secret binding. Keep `worker/partners.json` as an empty example for tests. Update the tests and the README.
- Done when: `npm run check` passes and no code path needs a partner URL in the repository.

## T-013 Staging guide for the owner

- Status: todo
- Depends on: T-012
- Why: the owner decided on 2026-12-01 to host on Cloudflare Workers Builds from the site's own private repository, with staging locked by Cloudflare Access (ADR-010).
- Do: write `docs/deploy.md` in Vietnamese for staging on Workers Builds: the Worker name, which must match `name` in `wrangler.toml`; the build command (`npm run build`); the deploy command (`npx wrangler deploy`); how the owner locks every address of the Worker with Cloudflare Access before launch; and how to check that staging is both locked and noindex. Open Cloudflare's current documentation in the session and name the screen and the button for every step. The owner's runbook (tab "Cẩm nang từ số 0" of the project plan, section D) already lists the owner's clicks: keep the two consistent and put only repository-specific values here.
- Done when: the guide exists, every step names the screen and the button, and `docs/OWNER-TODO.md` points to it.

## T-014 Legal desk research, batch 4: United Arab Emirates, Saudi Arabia, Türkiye, South Africa, Nigeria, Kenya, Egypt

- Status: todo
- Depends on: T-003
- Do and done when: as T-003.

## T-015 Country pages built from data

- Status: todo
- Depends on: T-009
- Why: "which brokers may serve my country" is the question only verified licence data can answer.
- Do: design and build a page type that lists, for one market and one country, the brokers with a licensed entity serving that country. Generate a page only when at least 3 brokers qualify, so no thin page is built.
- Done when: the demo build shows one such page from fixture data, with tests for the minimum-of-3 rule.

## T-016 Legal desk research, batch 5: Brazil, Mexico, Colombia, Argentina, Chile, Peru, Canada

- Status: todo
- Depends on: T-003
- Do and done when: as T-003.

## T-017 Regulator warning lists: sources and terms

- Status: todo
- Depends on: T-002
- Why: a searchable, cross-country list of official warnings is original, useful data that earns links.
- Do: for 10 regulators and for IOSCO's alerts portal, find the official warning list, read its terms of use and robots.txt, and say whether reuse is allowed and how often it updates. Propose a data model and an update method in `docs/warnings-feed.md`. Build nothing yet.
- Done when: the document exists with one row per source.

## T-018 Vietnamese version: gate assessment

- Status: todo
- Depends on: T-010
- Do: assess Vietnamese against the 4 criteria. Say what is needed to open it and what stays closed for readers in Vietnam. Write `docs/languages/vi.md`.
- Done when: the document gives a clear open or wait answer with reasons.

## T-019 People pack

- Status: todo
- Depends on: T-005
- Do: write `docs/people.md`: the roles the site needs (analyst, fact-checker, native reviewers, testers), what each does, how to judge candidates, and contributor guidelines.
- Done when: the document exists and `docs/OWNER-TODO.md` points to it.

## T-020 Keyword map

- Status: blocked (needs the owner's keyword tool, see `docs/OWNER-TODO.md`)
- Depends on: T-006

## T-021 Leads from the old site

- Status: todo
- Depends on: T-009
- Do: read the old broker profiles on `master` with `git show`, as leads only. List entity and licence claims worth checking under the new schema in `docs/data-notes/old-site-leads.md`. Never copy text from the old site.
- Done when: the list exists.

## T-022 Launch readiness: one public address

- Status: todo
- Depends on: T-012
- Why: from launch day the site must answer on exactly one public host. A second public copy (the `www` host, or the production `workers.dev` address) splits ranking signals and confuses readers.
- Do: in the Worker, when `"launched"` is `true`, answer a request on any other custom host (for example the `www` host) with a 301 to the same path on the host of `url` in `site.config.json`. Leave `*.workers.dev` hosts alone: they are preview addresses behind Cloudflare Access. Add tests for both cases and for `"launched": false` (no redirect). From Cloudflare's current documentation, opened in the session, work out how `workers_dev` and `preview_urls` in `wrangler.toml` must be set on launch day so that the production `workers.dev` address is off while preview URLs keep working, and write that launch-day change into `docs/deploy.md`. Do not change `"launched"`, `brand` or `url`.
- Done when: `npm run check` passes with the new tests and `docs/deploy.md` lists the launch-day configuration change.
