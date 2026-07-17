# CLAUDE.md — Radio Tulum

Astro site for Radio Tulum, a not-for-profit community radio and production house in Tulum, Mexico.
Staging instance on Athaleo VPS; production repo is `git@github.com:JnL-Studio/RT.Backup.git`.

See `docs/ROADMAP.md` for the platform vision and next phases.

## Quick reference

| What | Where |
|---|---|
| Staging URL | https://web.staging.radiotulum.com |
| Production URL | https://www.radiotulum.com |
| Deploy | Merged PR into `main` → GitHub Actions (`deploy.yml`) → Coolify API |

## Dev workflow

```bash
cd /srv/stacks/sites/astro/radio-tulum
npm run dev -- --host    # hot reload on :4321 via Tailscale
npm run build            # validate before any PR
```

Build must pass before opening or merging a PR.

## Deploy workflow

**Always use branch → PR → merge**, never push directly to main.
GitHub Actions (`deploy.yml`) only fires on `pull_request` type `closed` with `merged == true`.

For urgent hotfixes on the VPS without a PR merge:
```bash
bash /srv/stacks/factories/astro/tools/build-site.sh radio-tulum
```

## Current stack (Phase 1 — static)

- **Astro 5** + `@astrojs/react` (React 18 for BooksGrid and CardStack)
- **No CSS framework** — single global stylesheet at `src/styles/global.css`
- **No CMS** — all content lives in `src/data/site.ts` as typed arrays/objects
- **Output**: fully static, deployed to `/srv/www/astro/radio-tulum/`
- `framer-motion` is an active dependency; `lucide-react` was removed (icon inlined in code)

## Planned stack (Phase 2 — hybrid + commerce)

- **Astro hybrid mode** (`output: 'hybrid'`, `@astrojs/node` adapter) — SSR for catalog/checkout pages
- **PocketBase** — catalog (vinyls, books), stock management, reservations (The Listening Room)
- **Stripe** — payment processing, hosted checkout, customer portal
- **n8n** (already running on Athaleo VPS) — Stripe webhooks → stock update → email notifications
- Hosting: dedicated client VPS on **Hetzner CX32** (Ashburn, US East) with **Coolify**

Do not start Phase 2 work until PocketBase and the client VPS are provisioned.

## Architecture

```
src/
  data/site.ts              ← single source of truth for static content
  layouts/BaseLayout.astro  ← SEO, OG, header, footer, Unicorn Studio init, ContactModal
  components/
    SiteHeader.astro        ← sticky nav + GlobalPlayer
    GlobalPlayer.astro      ← persistent audio bar (transition:persist), no logo/name
    SiteFooter.astro        ← 4-col footer, Facebook+Instagram always visible
    ContactModal.astro      ← global contact modal, included in BaseLayout
    BooksGrid.tsx           ← React component (books catalog, filter, modal)
    CardStack.tsx           ← React component (radio shows carousel — currently unused)
  pages/                    ← one .astro file per route
  styles/global.css         ← all styles (no modules except CardStack.module.css)
```

### Key patterns

- **All site-wide copy, nav, socials, content cards** → add to `src/data/site.ts`, not inline in pages
- **BaseLayout props**: `title`, `description`, `footerVariant` ("default" | "home"), `image`, `robots`
- **InfoCard pattern**: used everywhere — title + body + optional href/cta, rendered via `.info-grid`
- **Astro View Transitions** are active (`<ClientRouter />`); `GlobalPlayer` uses `transition:persist`
- **Contact links** → never use `href="/contact"`; use `<button data-open-modal="contact">` instead
- **Contact modal from React** → call `(window as any).openContactModal?.()` — exposed by `ContactModal.astro`
- **Home page** includes the full About content (founder, investigations, vortex, vision) — don't re-add a separate `/about` route
- **Scripts in page `<script>` blocks** that touch the DOM must wrap their logic in `astro:page-load` handler to work correctly with view transitions (see `magazine.astro` for the pattern)

### Unicorn Studio hero

The homepage hero uses Unicorn Studio (interactive WebGL). Project ID: `AmN0HmvbFCddlYcxY540`.
- Runtime script loaded lazily from jsDelivr CDN (`unicornStudio.umd.js @v2.1.12`)
- Falls back to static image `/assets/rt-banner-hero.webp` while JS loads (or if scene fails)
- The init/resize logic lives in `BaseLayout.astro` — don't duplicate it
- `.hero-unicorn` div gets `[data-us-project="..."]` attribute to trigger init
- **⚠️ Known issue**: the project `AmN0HmvbFCddlYcxY540` currently returns 404 from Unicorn Studio's CDN — the scene data is inaccessible. Jorge is managing the Unicorn Studio account and needs to republish or provide a new project ID. The fallback image shows correctly in the meantime.

### GlobalPlayer

Persistent audio bar across all pages. Shows "On air" pill + status text (no logo or station name — those are in the header).
- Stream URL: `https://streaming.radio.co/s510dd57df/listen`
- Station ID for now-playing API: `s510dd57df`
- Now-playing polls `https://public.radio.co/stations/{stationId}/status` every 60s
- Uses `[data-live-cta]` attribute to wire homepage CTA button to the player
- Player controls exported to `window.__radioTulumPlayerControls`
- Streaming may migrate to Live365 in the future — isolate any Radio.co-specific logic in an adapter

### ContactModal

Global contact form modal, available on every page via `BaseLayout`.
- Trigger: any element with `data-open-modal="contact"` attribute
- Trigger from React/JS: call `(window as any).openContactModal?.()` — exposed globally by the modal's `is:inline` script
- Close: `data-contact-close` attribute or Escape key
- Form submits via `mailto:` (no backend yet — wire to n8n in Phase 2)
- Do not create a `/contact` page — the modal replaces it

### SEO invariants — never regress these

- Unique `<title>` and `<meta description>` per page
- Canonical URLs (handled by BaseLayout)
- `robots.txt.ts` auto-blocks indexing on `*.athaleo.dev` — don't override this
- `sitemap.xml.ts` has an **explicit route list** — update it when adding/removing pages
- OG and Twitter card tags on every page
- `BaseLayout` sets `noindex,nofollow` on staging automatically

## Design tokens

```css
--ink: #1c1a17          /* primary text */
--ink-soft: #44403a     /* secondary text */
--sand: #f4ede2         /* page background */
--sand-deep: #e6dac3    /* alternate section bg */
--jungle: #2f5d3a       /* accent green (unused) */
--terracotta: #b6553a   /* accent warm red, hover states, eyebrows */
--line: rgba(28,26,23,0.12)
--max: 1180px           /* content max-width */
```

**Fonts**: `Montserrat` (body, UI) + `Cormorant Garamond` (headings, hero, blockquotes)

## Navigation (current)

`Radio Shows` / `The Space` / `The Listening Room` / `Magazine` / `Contact (modal)`

- `NavItem` type supports `modal?: string` — renders as `<button data-open-modal>` instead of `<a>`
- `href` is optional on `NavItem` when `modal` is set
- `/production` exists as a hidden route (accessible by direct URL, not in nav or footer)
- `/library`, `/vinyls`, `/engage` still exist as routes but are **hidden from nav and footer** (removed in July 2026 nav restructure)

## Current pages

`/` `/radio-shows` `/the-space` `/listening-room` `/magazine` `/production` `/privacy-policy`

Plus generated: `/robots.txt` `/sitemap.xml`

Hidden from nav/footer but still live: `/library` `/vinyls` `/engage`

**Merged/removed:** about → home, sponsor → engage, contact → modal. hotel, spaces, beach, store, reviews deleted entirely. Books, Vinyls, Engage removed from nav (July 2026).

## Page-by-page notes

### `/` (Home)

- Hero: Unicorn Studio WebGL scene (⚠️ currently showing fallback image — see Known Issues)
- Hero intro: two CTAs side by side — "Tune in live" (triggers GlobalPlayer) + "Radio Shows" link
- Listen section (#listen): centered layout with Google Play + App Store badges
- "What we do" section: 3 InfoCards (Live radio → /radio-shows, Production house — no link, Community → /engage — note: /engage still exists but is not in the main nav)
- Full About content: founder portrait, essence, investigations, vortex, Why Tulum, vision

### `/radio-shows`

- 6-column grid of 36 show tiles (WebP images) — **no category filters** (removed July 2026)
- Clicking a tile opens a "liner notes" modal: description, live schedule chip, genre, artists, date (date row hidden when unknown), prev/next with wrap-around, ←/→/Escape keys, and touch swipe left/right
- Modal is a fixed-size module: art column is always a perfect square (`aspect-ratio: 1` + `object-fit: cover`), panel height constant, so flipping between shows never resizes
- Show data (`description`, `schedule`, optional `artists`/`date`) lives on `RadioShow` in `site.ts`; unknown artists fall back to "Radio Tulum residents" in the page frontmatter
- ⚠️ `schedule` values are **placeholders** (fake times added July 2026) — replace with the real programming grid when available
- Modal script is `is:inline`, wrapped for `astro:page-load`, guarded by `data-modal-bound`
- "Programming — Editorial formats" section at the bottom
- No live player embed (removed); GlobalPlayer in the header handles live listening

### `/the-space`

- Creative-campus / boutique-hotel page (added July 2026): hotel rooms, artist residency, recording studio (Coming soon), restaurant & bar, coworking, pool, boutique, private events, add-on services
- Content lives in `site.ts`: `spaceExperiences`, `spaceEventTypes`, `spaceEquipment`, `spaceProServices`
- Hero: full-bleed collage `/assets/the-space-hero.webp` ("Venue for Everything") with an overlapping sand title card — no text scrim over the artwork; also used as the page's OG image
- Booking CTAs link to `site.hotelUrl` (external); all other CTAs open the contact modal
- Scroll reveals use a `.sr` IntersectionObserver wired to `astro:page-load` (same pattern as home); verb marquee + hero sequence are CSS-only, `prefers-reduced-motion` safe
- In nav and footer "Explore" column; listed in `sitemap.xml.ts`

### `/listening-room`

- Placeholder page — "Nueva experiencia" eyebrow, intro copy in Spanish
- CTA button links to `https://thelisteningroom.radiotulum.com` (external, opens in new tab)
- `robots: noindex,nofollow` while the external URL is not yet live
- In Phase 3, this becomes the reservation page for the physical Listening Room space

### `/magazine`

- Renamed from `/archive` in July 2026 (file is `magazine.astro`)
- Masonry gallery: Bohème 2017 (62 photos/GIFs) + Show artwork (37 WebP images)
- Filter tabs (All / Bohème 2017 / Shows) — script wrapped in `astro:page-load` for view transitions
- Lightbox viewer with keyboard navigation
- All show artwork images are `.webp` (converted from `.jpg` in June 2026)

### `/library` (hidden from nav)

- Removed from nav in July 2026 — page still accessible by direct URL
- BooksGrid React component (client:idle) — 24 books, 7 categories, filterable, modal detail
- Book covers fetched from OpenLibrary via ISBN (some ISBNs have no cover → fallback design shown)
- "Suggest a book" button calls `window.openContactModal()`
- "Join the community" links to `/engage`

### `/vinyls` (hidden from nav)

- Removed from nav in July 2026 — page still accessible by direct URL
- Placeholder page only. Full catalog pending PocketBase (Phase 2)
- User has a CSV with the full vinyl catalog ready to import

### `/engage` (hidden from nav)

- Removed from nav in July 2026 — page still accessible by direct URL
- 3 engagement options (broadcast, events, research)
- "Send a proposal" → opens contact modal (not mailto)
- Support/sponsorship section with 6 levels
- "Support via PayPal" → external PayPal link; "Ask about sponsorship" → contact modal
- Still linked from home "Community platform" InfoCard (`homeHighlights` in site.ts)

### `/production` (hidden)

- Not in nav or footer. Accessible by direct URL only.
- Full production services + client list (Google, VW, MIT, Art Basel, etc.)

## Content in `src/data/site.ts`

The file exports: `site` (metadata, nav, socials, URLs, app links), `homeHighlights`, `broadcastFormats`,
`productionServices`, `spaceHighlights`, `hotelHighlights`, `engageOptions`, `storeNotes`,
`investigationTopics`, `sponsorLevels`, `libraryBooks`, `radioShows`, `productionClients`.

Radio shows use WebP images from `/public/assets/source-site/uploads/8/1/1/6/81161752/`.
`site.socials` has Facebook, Instagram, YouTube URLs.
`site.apps` has Android (Google Play) and iOS (App Store) URLs.

In Phase 2, `libraryBooks` and a new `vinyls` collection migrate to PocketBase.

## Architectural decisions (don't undo without reason)

- **Stay on Astro** — WordPress/WooCommerce migration would destroy the custom design; Astro handles everything needed in hybrid mode
- **PocketBase for catalog and reservations** — self-hosted on client VPS, admin UI for the RT team, REST API for Astro
- **Stripe for payments** — hosted checkout handles security and compliance; Stripe Customer Portal handles user accounts
- **n8n as automation layer** — Stripe webhook → n8n → PocketBase stock update + email notification
- **Adapter pattern for radio backend** — all Radio.co calls go through a local API route so Live365 migration only touches the adapter
- **Radio.co stays for Phase 1** — streaming + now-playing remain on Radio.co; self-hosted AzuraCast is the likely Phase 3 direction
- **Single CSS file** — no Tailwind, no CSS modules (except CardStack); keep styles in `global.css`
- **Content in `site.ts` until PocketBase is live** — don't add new hardcoded arrays for catalog content; wait for the DB
- **Modal-first contact** — no `/contact` page; all contact CTAs use `data-open-modal="contact"` or `window.openContactModal()`

## Known gaps (Phase 2+ work, not current features)

- **Unicorn Studio hero broken** — project 404 on Unicorn Studio's CDN; Jorge managing the account
- **No program schedule** — `/radio-shows` shows a static grid of show tiles; no live schedule from Radio.co API yet
- **No show detail pages** — each show tile has no dedicated page or episode history
- **The Listening Room** — `/listening-room` is a placeholder with external CTA; reservations and full experience pending Phase 3
- **Vinyls catalog** — `/vinyls` exists but is hidden from nav; CSV with full catalog is ready, waiting for PocketBase (Phase 2)
- **No commerce** — no checkout flow yet (Phase 2)
- **Library images** — some books have no OpenLibrary cover (expected; fallback design shown)
- **Astro in static mode** — needs hybrid + node adapter for Phase 2 SSR

## Gotchas

- **`public/` files go into `dist/` verbatim** — never put page HTML in `public/`; old Weebly `.html` files there caused an "old navbar" bug where Caddy served legacy pages instead of Astro routes
- **Deployed folder mirrors `dist/` exactly** — `build-site.sh` uses `rsync --delete`; any file in `public/` always reappears unless removed from git
- **Archive show images are `.webp`** — the `magazine.astro` `showArtwork` array references `.webp` files; the original `.jpg` source files were deleted after conversion in June 2026. Don't revert to `.jpg`.
- **`<script>` blocks and view transitions** — Astro module scripts run once per module identity; DOM queries at top level become stale after a view transition. Always wrap DOM initialization in a function called from `astro:page-load` (see `magazine.astro` for the pattern).
- **`window.openContactModal()`** — exposed by `ContactModal.astro`'s `is:inline` script. Use this from React components instead of `data-open-modal` (which only works on static elements scanned by the modal init).
- **Agent workspace files** (`.openclaw/`, `AGENTS.md`, `HEARTBEAT.md`, `IDENTITY.md`, `SOUL.md`, `TOOLS.md`, `USER.md`, `site-info.txt`) are gitignored — never commit them
- **GitHub Actions deploy only fires on PR merge** — direct pushes to `main` do not trigger deploy; use `build-site.sh` for hotfixes

## Assets

- `/public/assets/logo.png` — circular Radio Tulum logo (used in header + favicon)
- `/public/assets/hero.jpg` — inner-page hero background (default `.page-hero` background)
- `/public/assets/rt-banner-hero.webp` — homepage hero fallback image (shows when Unicorn Studio fails)
- `/public/assets/the-space-hero.webp` — "Venue for Everything" collage, hero + OG image for `/the-space`
- `/public/assets/source-site/` — images migrated from original Weebly site (radio show covers, all `.webp`)
- `/public/assets/About Section Photos/` — founder and about section photos (`.webp`)
- `/public/assets/archive/boheme-2017/` — Bohème 2017 photo archive (62 images: `.jpg` + `.gif`)
- `/public/assets/library-banner.webp` — library page hero banner
- `/public/assets/RadioShow Banner.webp` — radio shows page hero banner
