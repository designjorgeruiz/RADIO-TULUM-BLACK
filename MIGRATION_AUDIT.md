# Radio Tulum Migration Audit

Date: 2026-05-09
Branch: `feature/astro-foundation`

## What the current repo is

- Static HTML/CSS export, not an Astro repo and not a Google Apps Script repo.
- The current site is largely hardcoded page by page.
- There is a large set of inherited third-party files under `RadioTulum_files/`, including Weebly/EditMySite and Radio.co artifacts.

## Main risks found

1. Layout duplication
Header, footer, navigation, and recurring sections are duplicated across nearly every page.

2. Fake interactions
`contact.html` uses `onsubmit="event.preventDefault(); alert(...)"` and `store.html` uses `onclick="alert(...)"` for purchases.

3. External platform lock-in
The current audio player depends on Radio.co embeds and streaming endpoints, so the frontend is not yet decoupled from the provider.
Temporary decision confirmed: keep Radio.co in phase 1.
Likely future direction: self-hosted streaming through AzuraCast.

4. Weak content model
Programming, products, sponsorship tiers, and page copy are embedded directly in templates instead of structured data.

5. Legacy asset noise
`RadioTulum_files/` contains heavy vendor baggage that should not define the future architecture.

## Recommended direction

Migrate to Astro.

Why:

- Shared layouts/components remove duplication immediately.
- Content can move into typed data files before adding a CMS.
- Static-first output fits a media/brand site with a few embedded dynamic services.
- The player, forms, shop, and schedule can be isolated as replaceable integrations.

## First implementation started

- Astro scaffold added.
- Shared layout, header, footer, hero, and player components added.
- All public pages are moving into reusable Astro structure.
- Existing assets copied into `public/assets/` for migration compatibility.
