# Radio Tulum / RT.Backup - Codex Handoff

Last updated: 2026-05-15

## Purpose

This document is the practical handoff for continuing the Radio Tulum / RT.Backup work later with Codex in VSCode.

## Current repository state

- This repo is now an Astro foundation for the Radio Tulum site clone.
- The earlier safe staging work was merged into `main`.
- At the time of this note, local `main` was synced to `origin/main` at commit `72237bf`.
- The previously active local branch observed before sync was `feature/radio-tulum-v1-staging-safe` at `b1f6cdc`; its work is already represented in `origin/main` via the merge commit above, so future work should branch from updated `main`.

## What is already in the repo

- [MIGRATION_AUDIT.md](../MIGRATION_AUDIT.md) documents the migration rationale, risks, and phase-1 direction.
- [.github/workflows/deploy.yml](../.github/workflows/deploy.yml) deploys when a pull request into `main` is merged.
- Astro app structure is in `src/` with shared layout and reusable components.
- Legacy compatibility/static artifacts still exist under `public/`.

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

## Known gaps and cautions

- Session-specific discussion context outside the repository was not available while writing this note. Only repo-visible facts and the explicitly supplied branch/merge context were used here.
- Some legacy pages and placeholders still suggest migration-in-progress rather than a fully normalized Astro codebase.
- The contact/store experience was identified in the audit as historically fake or placeholder-driven and should be revisited before claiming production completeness.
- Content is still largely embedded in code/data files rather than a more formal content model or CMS.

## Recommended next steps

1. Review `MIGRATION_AUDIT.md` and this handoff before making structural changes.
2. Decide whether the next phase is content cleanup, component refinement, real integrations, or data modeling.
3. Audit the remaining legacy/static files in `public/` and reduce duplication where they are no longer needed.
4. Revisit contact/store behavior and define what is real, deferred, or intentionally informational.
5. If new routes or content sections are added, update metadata, canonical behavior, sitemap entries, robots expectations, and social previews as part of the same change.
6. If the streaming stack changes later, isolate the player integration cleanly instead of spreading provider-specific logic across pages.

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

The repo is no longer just a raw static export. It has an Astro foundation, reusable structure, a deploy workflow, and a merged safe-staging baseline on `main`. The next contributor should treat this as a migration-in-progress with enough structure to move carefully, not as a greenfield build and not as a finished production system.
