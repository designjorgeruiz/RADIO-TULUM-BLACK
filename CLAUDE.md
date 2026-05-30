# CLAUDE.md — Radio Tulum

Astro site for Radio Tulum, a not-for-profit community radio and production house in Tulum, Mexico.
Staging instance on Athaleo VPS; production repo is `git@github.com:JnL-Studio/RT.Backup.git`.

See `docs/ROADMAP.md` for the platform vision and next phases.

## Quick reference

| What | Where |
|---|---|
| Staging URL | https://radio-tulum.athaleo.dev |
| Production URL | https://www.radiotulum.com |
| Repo path (staging) | `/srv/stacks/sites/astro/radio-tulum` |
| Built output | `/srv/www/astro/radio-tulum` |
| Caddy config | `/etc/caddy/sites/radio-tulum.athaleo.dev.caddy` |
| Deploy | Merged PR into `main` → GitHub Actions (`deploy.yml`) |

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

- **Astro 5** + `@astrojs/react` (React 18 for CardStack and Framer Motion components)
- **No CSS framework** — single global stylesheet at `src/styles/global.css`
- **No CMS** — all content lives in `src/data/site.ts` as typed arrays/objects
- **Output**: fully static, deployed to `/srv/www/astro/radio-tulum/`
- `framer-motion` and `lucide-react` are available as dependencies

## Planned stack (Phase 2 — hybrid + commerce)

- **Astro hybrid mode** (`output: 'hybrid'`, `@astrojs/node` adapter) — SSR for catalog/checkout pages
- **PocketBase** — catalog (vinyls, books), stock management, reservations (vinyl room)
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
    GlobalPlayer.astro      ← persistent audio bar (transition:persist)
    SiteFooter.astro
    ContactModal.astro      ← global contact modal, included in BaseLayout
    CardStack.tsx           ← React component (radio shows carousel)
  pages/                    ← one .astro file per route
  styles/global.css         ← all styles (no modules except CardStack.module.css)
```

### Key patterns

- **All site-wide copy, nav, socials, content cards** → add to `src/data/site.ts`, not inline in pages
- **BaseLayout props**: `title`, `description`, `footerVariant` ("default" | "home"), `image`, `robots`
- **InfoCard pattern**: used everywhere — title + body + optional href/cta, rendered via `.info-grid`
- **Astro View Transitions** are active (`<ClientRouter />`); `GlobalPlayer` uses `transition:persist`
- **Contact links** → never use `href="/contact"`; use `<button data-open-modal="contact">` instead
- **Home page** includes the full About content (founder, investigations, vortex, vision) — don't re-add a separate `/about` route

### Unicorn Studio hero

The homepage hero uses Unicorn Studio (interactive WebGL). Project ID: `AmN0HmvbFCddlYcxY540`.
- Runtime script loaded lazily from jsDelivr CDN (`unicornStudio.umd.js @v2.1.12`)
- Falls back to static image `/assets/rt-banner-hero.webp` while JS loads
- The init/resize logic lives in `BaseLayout.astro` — don't duplicate it
- `.hero-unicorn` div gets `[data-us-project="..."]` attribute to trigger init

### GlobalPlayer

Persistent audio bar across all pages.
- Stream URL: `https://streaming.radio.co/s510dd57df/listen`
- Station ID for now-playing API: `s510dd57df`
- Now-playing polls `https://public.radio.co/stations/{stationId}/status` every 60s
- Uses `[data-live-cta]` attribute to wire homepage CTA button to the player
- Player controls exported to `window.__radioTulumPlayerControls`
- Streaming may migrate to Live365 in the future — isolate any Radio.co-specific logic in an adapter

### ContactModal

Global contact form modal, available on every page via `BaseLayout`.
- Trigger: any element with `data-open-modal="contact"` attribute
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
--jungle: #2f5d3a       /* accent green */
--terracotta: #b6553a   /* accent warm red, hover states, eyebrows */
--line: rgba(28,26,23,0.12)
--max: 1180px           /* content max-width */
```

**Fonts**: `Montserrat` (body, UI) + `Cormorant Garamond` (headings, hero, blockquotes)

## Navigation (current)

`Radio Shows` / `Books` / `Vinyls` / `Archives` / `Engage` / `Contact (modal)`

- `NavItem` type supports `modal?: string` — renders as `<button data-open-modal>` instead of `<a>`
- `href` is optional on `NavItem` when `modal` is set
- Production exists as hidden route `/production` (not in nav — accessible by direct URL)

## Current pages

`/` `/library` `/radio-shows` `/vinyls` `/archive` `/production` `/engage` `/privacy-policy`

Plus generated: `/robots.txt` `/sitemap.xml`

**Merged/removed:** about → home, sponsor → engage, contact → modal. hotel, spaces, beach, store, reviews deleted entirely.

## Content in `src/data/site.ts`

The file exports: `site` (metadata, nav, socials, URLs), `homeHighlights`, `broadcastFormats`,
`productionServices`, `spaceHighlights`, `hotelHighlights`, `engageOptions`, `storeNotes`,
`investigationTopics`, `sponsorLevels`, `libraryBooks`, `radioShows`, `productionClients`.

Radio shows use images from `/public/assets/source-site/uploads/8/1/1/6/81161752/`.
In Phase 2, `libraryBooks` and a new `vinyls` collection migrate to PocketBase.

## Architectural decisions (don't undo without reason)

- **Stay on Astro** — WordPress/WooCommerce migration would destroy the custom design; Astro handles everything needed in hybrid mode
- **PocketBase for catalog and reservations** — self-hosted on client VPS, admin UI for the RT team, REST API for Astro
- **Stripe for payments** — hosted checkout handles security and compliance; Stripe Customer Portal handles user accounts
- **n8n as automation layer** — Stripe webhook → n8n → PocketBase stock update + email notification
- **Adapter pattern for radio backend** — all Radio.co calls go through a local API route so Live365 migration only touches the adapter
- **Radio.co stays for Phase 1** — streaming + now-playing remain on Radio.co; self-hosted AzuraCast is the likely Phase 3 direction
- **Single CSS file** — no Tailwind, no CSS modules (except CardStack); keep styles in `global.css`
- **Content in `site.ts` until PocketBase is live** — don't add new hardcoded arrays; wait for the DB

## Known gaps (Phase 2+ work, not current features)

- No archive / podcast system (page exists but shows static content)
- No living program schedule or show detail pages
- `/vinyls` is a placeholder — catalog not yet live (Phase 2)
- No commerce — no checkout flow yet
- No vinyl room reservations (space not ready, ~1 month out)
- Content still hardcoded in `site.ts`
- Astro still in static mode (needs hybrid + node adapter for Phase 2)

## Gotchas

- **`public/` files go into `dist/` verbatim** — never put page HTML in `public/`; old Weebly `.html` files there caused an "old navbar" bug where Caddy served legacy pages instead of Astro routes
- **Deployed folder mirrors `dist/` exactly** — `build-site.sh` uses `rsync --delete`; any file in `public/` always reappears unless removed from git
- **Agent workspace files** (`.openclaw/`, `AGENTS.md`, `HEARTBEAT.md`, `IDENTITY.md`, `SOUL.md`, `TOOLS.md`, `USER.md`, `site-info.txt`) are gitignored — never commit them
- **GitHub Actions deploy only fires on PR merge** — direct pushes to `main` do not trigger deploy; use `build-site.sh` for hotfixes

## Assets

- `/public/assets/logo.png` — circular Radio Tulum logo (used in header + favicon)
- `/public/assets/hero.jpg` — inner-page hero background
- `/public/assets/rt-banner-hero.webp` — homepage hero fallback image
- `/public/assets/source-site/` — images migrated from original Weebly site (radio show covers, etc.)
- `/public/assets/About Section Photos/` — founder and about section photos
- `/public/assets/archive/boheme-2017/` — Bohème 2017 photo archive (62 images + GIFs)
