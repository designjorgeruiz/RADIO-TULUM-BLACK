# Radio Tulum / RT.Backup - Codex Handoff

Last updated: 2026-05-30

## Purpose

This document is the practical handoff for continuing the Radio Tulum / RT.Backup work later with Codex in VSCode.

## Current repository state

- This repo is an Astro-based Radio Tulum site rebuild with a shared layout, shared data file, and static route generation.
- On 2026-05-27, local `main` was checked against `origin/main` after `git fetch origin main` and was fully synced at commit `77309b6` (`0 0` ahead/behind).
- No tracked local changes were present during that verification. The only local dirt was untracked workspace/session files such as `AGENTS.md`, `.openclaw/`, `.claude/`, and other operator-local notes.
- `npm run build` passed on 2026-05-27, generating 13 static pages plus `robots.txt` and `sitemap.xml`.
- On 2026-05-30, a real vinyl-catalog source was received locally under `/home/athaleo/.openclaw/clients/radio-tulum/data/vinyl-catalog-2026-05-30/` and summarized in `/home/athaleo/.openclaw/clients/radio-tulum/output/radio-tulum-vinyl-catalog-crosswalk-2026-05-30.md`. This is planning input only; no collection feature is implemented in this repo yet.

## What is already in the repo

- [MIGRATION_AUDIT.md](../MIGRATION_AUDIT.md) documents the migration rationale, risks, and phase-1 direction.
- [.github/workflows/deploy.yml](../.github/workflows/deploy.yml) deploys when a pull request into `main` is merged.
- Astro app structure is in `src/` with shared layout and reusable components.
- Legacy compatibility/static artifacts still exist under `public/`.
- [docs/repo-state-audit-2026-05-27.md](./repo-state-audit-2026-05-27.md) is the current source-of-truth audit for what is actually implemented versus deferred.

## Architecture snapshot

- Shared site metadata and reusable content live in `src/data/site.ts`.
- Base SEO and page shell behavior live in `src/layouts/BaseLayout.astro`.
- Core pages are Astro routes under `src/pages/`.
- `src/pages/robots.txt.ts` and `src/pages/sitemap.xml.ts` generate technical SEO outputs.
- `astro.config.mjs` sets the site URL from `SITE_URL` or `PUBLIC_SITE_URL`, with a fallback to `https://radio-tulum.athaleo.dev`.

## Important decisions already made

- Astro is the chosen foundation for the migration.
- Shared layout/components are preferred over page-by-page duplication.
- Radio.co embed remains acceptable for phase 1. The repo audit notes self-hosted streaming through AzuraCast as a likely later direction.
- The safe staging pass already introduced a more deployable baseline and should be treated as merged work, not an open branch to keep extending blindly.

## SEO standard to preserve

Future site changes should preserve the JnL technical SEO baseline. At minimum, do not regress:

- unique page titles and meta descriptions
- canonical URLs
- robots handling across staging vs production
- Open Graph and Twitter card tags
- sitemap coverage
- image alt text and sensible social share imagery
- structured data if introduced later
- general performance discipline

Current implementation details worth protecting:

- `BaseLayout.astro` already sets title, description, canonical, robots, OG, and Twitter tags.
- `robots.txt.ts` intentionally blocks indexing when the hostname ends with `athaleo.dev`.
- `sitemap.xml.ts` uses an explicit route list that must be updated when pages are added, removed, or renamed.

## Operational notes

- Deploy is tied to merged PRs into `main` through GitHub Actions.
- `npm run build` is the quickest meaningful validation step for this repo.
- `astro.config.mjs` binds the dev server host to `100.120.25.61`.
- There are both Astro routes in `src/pages/` and older static HTML artifacts in `public/`; treat this as migration residue, not a finished content model.

## Vinyl collection planning context - 2026-05-30

- The new source collection is real, not hypothetical: `PUBLIC_CANONICAL_CATALOG` contains 1,182 canonical rows plus one blank export row, and `CLASSICAL_ARCHIVAL_DEDUPED` contains 159 real rows plus one blank export row.
- Additional planning inputs now exist for cover lookup, duplicate handling, Prince QA sanity checks, and summary metrics inside the same local export set.
- The working Drive sheet remains `Radio Tulum - Tabla Viva de Implementación` under `JNL_Studio / Clients / radio-tulum`.
- Strategy should remain curatorial, not inventory-first: visible collection, The Listening Room at Radio Tulum, editorial drops, curated shop later, app features after web validation.
- The Astro site should be the first implementation surface for this collection work.
- Do not reuse `/library` for records. In this repo `/library` already means the books/library concept, so collection work should be documented and later implemented as a separate section such as `Vinyl Collection` or `The Listening Room`.
- Treat `The Listening Room` as the new working name for what older notes called `The Vinyl Room`; do not assume yet that it must share the `/vinyls` page.
- The first editorial drop currently recommended is `Latin America / Brazil / Global`, anchored by artists already called out in planning: Charly Garcia, Invisible, Luis Alberto Spinetta, Seru Giran, Fito Paez, Mercedes Sosa, Gustavo Cerati, Pescado Rabioso, and Soda Stereo.

## Known gaps and cautions

- Content is still largely embedded in `src/data/site.ts` and page templates rather than a durable content model or CMS.
- The current radio experience is live-stream-first. There is no real archive, no podcast system, no schedule/program grid, and no episode detail model in code yet.
- Editorial presence is minimal: there is one `reviews` page and no broader editorial system.
- Commerce is still a small outbound merch layer; there is no curated shop system, cart, inventory, or collection model in the Astro codebase.
- A real catalog source now exists for collection planning, but collection/vinyl library, The Listening Room, editorial drops, and curated shop are still not implemented in this repo and must continue to be treated as roadmap items rather than current features.
- Legacy redirects remain in `public/` for old `.html` paths. They are intentional compatibility residue, but should be cleaned up carefully once deployment behavior is confirmed.
- `public/_redirects` currently maps `/hotel.html` to `/spaces`, even though `/hotel` now exists as its own Astro route. Verify whether that redirect is still intentional before changing it.

## Recommended next steps

1. Review `MIGRATION_AUDIT.md` and `docs/repo-state-audit-2026-05-27.md` before making structural changes.
2. Treat collection as the current web-first candidate slice, but keep the scope explicit: separate `Vinyl Collection` or `The Listening Room` from the existing books-oriented `Library`.
3. Use the 2026-05-30 catalog export and the Drive implementation sheet to define the first publishable curatorial subset instead of trying to expose all records at once.
4. Move programming, editorial, products, and future collection items out of hardcoded arrays/templates into a typed content model.
5. Define whether legacy redirect-only routes such as `listen`, `listen-and-watch`, and `interviews` should stay as aliases or become proper destination pages again.
6. Revisit `public/_redirects`, especially the `/hotel.html -> /spaces` rule, so routing reflects the current IA.
7. If new routes or content sections are added, update metadata, canonical behavior, sitemap entries, robots expectations, and social previews as part of the same change.
8. If the streaming stack changes later, isolate the player integration cleanly instead of spreading provider-specific logic across pages.

## Practical VSCode / Codex handoff checklist

When resuming work later:

1. Start from updated `main`.
2. Read `MIGRATION_AUDIT.md` and this file first.
3. Inspect `src/data/site.ts`, `src/layouts/BaseLayout.astro`, `src/pages/robots.txt.ts`, and `src/pages/sitemap.xml.ts` before changing site structure or SEO.
4. Create a fresh feature branch for the next logical change.
5. Keep future work scoped: one feature or fix per branch/PR.
6. Run `npm run build` before opening or merging a PR.
7. If a change affects URLs, metadata, images, or page structure, review technical SEO explicitly before considering the work done.

## Short status summary

The repo has a working Astro foundation and builds cleanly, but it is still a focused marketing/live-stream site rather than a complete media platform. The current implementation covers core brand, stream, support, hospitality, production, and contact pages; the richer layers now under discussion still need real product and content modeling work.
