# Radio Tulum Repo State Audit

Date: 2026-05-27
Last updated: 2026-05-30
Branch checked: `main`
HEAD checked: `77309b6`

## Git status and sync result

- `git fetch origin main` completed successfully.
- `git rev-list --left-right --count main...origin/main` returned `0 0`.
- No tracked local modifications were present.
- Local untracked files exist, but they are workspace/session artifacts rather than app source changes.

## Build verification

- `npm run build` passed successfully on 2026-05-27.
- The current Astro build generates 13 HTML pages plus `robots.txt` and `sitemap.xml`.

## What exists in the Astro app right now

### Shared architecture

- `src/layouts/BaseLayout.astro` handles title, description, canonical URL, robots, Open Graph, and Twitter metadata.
- `src/components/SiteHeader.astro` and `src/components/SiteFooter.astro` provide shared navigation and footer structure.
- `src/components/GlobalPlayer.astro` provides a persistent live player using the Radio.co stream and a Radio.co status endpoint for now-playing text.
- `src/data/site.ts` is the main structured content source for nav, links, descriptive copy blocks, sponsor levels, services, and basic merch items.

### Implemented Astro routes

- `/`
- `/about`
- `/hotel`
- `/beach`
- `/radio-shows`
- `/store`
- `/production`
- `/sponsor`
- `/engage`
- `/reviews`
- `/contact`
- `/privacy-policy`
- `/spaces`

### What those routes actually do

- Home: brand landing page, hero, live-listening CTA, support CTA.
- Radio Shows: category-level programming overview, not an actual show archive or schedule.
- About: brand/platform framing plus a hardcoded list of investigation themes.
- Production: services overview plus selected clients.
- Spaces / Hotel / Beach: hospitality and place-based positioning pages.
- Sponsor: PayPal-driven support page.
- Store: outbound merch links to a small set of legacy product pages.
- Reviews: one summarized review item, not a broader editorial archive.
- Contact: direct contact details and outbound app/social links.

## What exists only as legacy compatibility residue

- `public/*.html` files mostly act as redirect shims toward Astro routes.
- `public/_redirects` preserves old page aliases such as `/listen.html`, `/listen-and-watch.html`, and `/interviews.html`.
- `public/assets/source-site/` is a mirrored import of source-site images, not a curated production-ready asset library.

## Gaps confirmed from code

### Not implemented yet

- No audio archive.
- No podcast system.
- No episode pages.
- No real programming/schedule grid.
- No host/DJ roster or show detail data model.
- No collection or vinyl library feature.
- No vinyl room page or dedicated space layer for it.
- No editorial system beyond the current single reviews page.
- No curated shop system beyond static outbound merch links.
- No CMS or durable content model for programming/editorial/catalog data.

### Present, but still thin or provisional

- Live radio is real, but provider-coupled to Radio.co.
- Store is real only as external-link forwarding.
- Reviews/editorial exists only as a single summarized article page.
- Navigation and route coverage are better than the old static export, but content depth is still shallow.

## Routing notes

- `public/_redirects` maps `/shop.html` to `/store`, `/interviews.html` to `/radio-shows`, and both `/listen.html` and `/listen-and-watch.html` to `/`.
- `public/_redirects` also maps `/hotel.html` to `/spaces` even though `/hotel` now exists as an Astro route. This is the main routing inconsistency worth revisiting.

## Addendum - collection planning context from 2026-05-30

- A real collection source is now available locally at `/home/athaleo/.openclaw/clients/radio-tulum/data/vinyl-catalog-2026-05-30/`.
- The planning summary is documented in `/home/athaleo/.openclaw/clients/radio-tulum/output/radio-tulum-vinyl-catalog-crosswalk-2026-05-30.md`.
- Catalog scale confirmed from the export: `PUBLIC_CANONICAL_CATALOG` has 1,182 canonical rows plus one blank export row, and `CLASSICAL_ARCHIVAL_DEDUPED` has 159 real rows plus one blank export row.
- This new source changes product readiness, not current implementation: the Astro repo still has no collection model, no record detail pages, no vinyl room route, no image pipeline for covers, and no curated shop flow in code.
- Information architecture guidance is now clearer: keep books/library separate from records, and treat any future record experience as a dedicated `Vinyl Collection` or `Record Room` surface instead of extending `/library`.
- Strategic sequencing should stay web-first, curatorial-first, and phased: visible collection, vinyl room by appointment, editorial drops, curated commerce later, app features after web validation.
- The first recommended editorial drop in planning is `Latin America / Brazil / Global`, with artists such as Charly Garcia, Invisible, Luis Alberto Spinetta, Seru Giran, Fito Paez, Mercedes Sosa, Gustavo Cerati, Pescado Rabioso, and Soda Stereo.

## Recommended priorities from the current state

1. Define the next content model instead of adding more hardcoded page copy.
2. Decide whether the next highest-value product layer is:
   archive and podcasts,
   more living programming and schedule data,
   editorial expansion,
   curated shop,
   or collection/vinyl library and vinyl room.
3. If collection moves forward, separate current live-stream marketing pages from future books/library and record-room layers so IA stays coherent.
4. Audit and simplify redirect residue once production routing expectations are confirmed.
5. Curate a smaller approved asset set out of `public/assets/source-site/` before deeper visual work.

## Working interpretation

This repo is currently a clean, buildable Astro marketing/broadcast shell for Radio Tulum. It is not yet the fuller media ecosystem implied by the brand vision or the newer product ideas.
