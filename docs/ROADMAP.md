# Radio Tulum — Platform Roadmap

Last updated: 2026-06-06 (session 3)

## Vision

Radio Tulum is becoming a full media + culture platform: live radio, a curated book and vinyl catalog with commerce, The Listening Room at Radio Tulum, and a show archive. The site stays on Astro — the custom design and existing integrations are worth preserving.

Documentation note: `The Listening Room` is the new working name for the concept previously referred to as `The Vinyl Room`. Whether it will ultimately live inside `/vinyls` or on a separate route/page is still undecided.

---

## Infrastructure decision

**Dedicated client VPS with Coolify** — Radio Tulum moves off the Athaleo agency VPS onto its own server.

| What | Spec |
|---|---|
| Provider | Hetzner |
| Plan | **CX32** — 4 vCPU, 8 GB RAM, 80 GB SSD |
| Location | Ashburn, US East (best latency for Mexico/Latin America) |
| Price | ~€6.50/month |
| Manager | **Coolify** (self-hosted PaaS, Docker-based, UI for deployments) |

Why Hetzner CX32: enough headroom for Coolify itself (~2 GB), Astro SSR, PocketBase, and future services. Can host Radio Tulum plus 2-3 other client projects comfortably.

Why not Bluehost: shared hosting can't run Docker containers, Node.js SSR, or PocketBase. Non-starter for this stack.

---

## Backend stack (Phase 2)

```
Astro SSR (Node.js, @astrojs/node adapter)
    ↕ REST API
PocketBase                    ← catalog, stock, reservations, admin UI
    ↕ webhooks (via n8n)
Stripe                        ← payments, hosted checkout, customer portal
    ↕ webhooks
n8n                           ← stock decrement, order emails, automation
```

### PocketBase collections

**vinyls**
- title, artist, genre, year (number)
- price (number), stock (number)
- cover (file), condition (select: Mint / Very Good / Good)
- available_in_room (bool) — for The Listening Room feature
- stripe_price_id (text)

**books**
- title, author, year, category, isbn
- price (number), stock (number)
- cover (file), stripe_price_id (text)

**reservations** ← Phase 3 (The Listening Room not ready yet)
- date, time_slot, guest_name, guest_email
- vinyl_ids (relation), status (pending / confirmed / cancelled)

### Order flow

```
User views catalog (Astro SSR → PocketBase)
  → clicks Buy
  → Astro SSR endpoint creates Stripe Checkout Session
  → redirect to Stripe hosted checkout
  → payment confirmed
  → Stripe fires webhook
  → n8n: decrement stock in PocketBase + send confirmation email
  → user lands on /order/success
```

---

## Navigation (current — done)

| Nav item | Route | Notes |
|---|---|---|
| Radio Shows | /radio-shows | filterable grid, 28 shows |
| The Listening Room | /listening-room | placeholder → CTA to thelisteningroom.radiotulum.com |
| Magazine | /archive | Bohème 2017 + show artwork gallery (WebP) |
| Contact | modal | global overlay, no dedicated page |

Hidden from nav/footer but still live: `/library` (BooksGrid), `/vinyls` (placeholder), `/engage` (collaboration + sponsorship)

Hidden routes (accessible by URL, not in nav or footer): `/production`

Deleted entirely: `/about` (merged into home), `/hotel`, `/sponsor`, `/contact`, `/reviews`, `/beach`, `/spaces`, `/store`

---

## Phases

### Phase 1 — Current (static Astro)
- [x] Astro migration from static HTML complete
- [x] Shared layout, components, design system
- [x] GlobalPlayer with Radio.co live stream + now-playing
- [x] All core pages built
- [x] Nav simplified to 6 items (Radio Shows, Books, Vinyls, Archives, Engage, Contact)
- [x] Contact converted to global modal (ContactModal.astro in BaseLayout)
- [x] Home page includes About content (founder, investigations, vision)
- [x] Sponsor content merged into /engage
- [x] Legacy Weebly HTML files removed from public/ and repo
- [x] /radio-shows uses filterable category grid (28 shows)
- [x] /vinyls placeholder page live
- [x] /library — BooksGrid React component (24 books, 7 categories, filter + modal)
- [x] /archive — Bohème 2017 + show artwork gallery with filter tabs and lightbox
- [x] Performance: all show/archive images converted to WebP; lucide-react removed
- [x] UI polish round: GlobalPlayer simplified (no duplicate logo/name), footer socials (FB + IG), footer Production link removed, home hero dual CTAs, listen section app store badges, contact modal unified across all CTAs
- [x] Archive filter + lightbox scripts fixed for Astro view transitions (astro:page-load handler)
- [x] window.openContactModal() exposed for React components (BooksGrid "Suggest a book")
- [x] /engage — "Send a proposal" + "Ask about sponsorship" both open contact modal
- [x] Nav restructured to 4 items: Radio Shows, The Listening Room, Magazine, Contact (Books/Vinyls/Engage removed from nav, still accessible by URL)
- [x] /listening-room placeholder page with CTA to thelisteningroom.radiotulum.com
- [x] /archive renamed to "Magazine" (title + h1; URL unchanged)
- [x] Deploy migrated to Coolify API (GitHub Actions triggers Coolify redeploy on PR merge)

#### Known issues (Phase 1, unresolved)
- [ ] **Unicorn Studio hero** — project `AmN0HmvbFCddlYcxY540` returns 404 from Unicorn Studio CDN; WebGL scene inactive. Fallback image shows. Jorge managing the account — needs to republish or provide new project ID.
- [ ] **Radio Shows filter script** — currently top-level `<script>` block (not wrapped in `astro:page-load`). Works on first load but may fail after view transitions. Migrate to the same pattern as archive.astro when fixing other radio-shows items.

### Phase 2 — Commerce (next)
**Prerequisites**: Client VPS provisioned, PocketBase deployed, vinyl catalog CSV imported.
> Vinyl catalog CSV is ready and waiting.

- [ ] Provision Hetzner CX32 + Coolify
- [ ] Deploy PocketBase on client VPS
- [ ] Seed vinyl catalog (from CSV) and book catalog in PocketBase
- [ ] Switch Astro to hybrid mode + `@astrojs/node` adapter
- [ ] `/vinyls` page — catalog from PocketBase, filter by genre/condition/price
- [ ] `/library` page — catalog from PocketBase (replaces hardcoded `libraryBooks` in site.ts)
- [ ] Stripe integration: checkout flow, order success/cancel pages
- [ ] n8n workflow: Stripe webhook → stock update + confirmation email
- [ ] Move production deploy to Coolify (retire GitHub Actions static deploy)

### Phase 3 — The Listening Room at Radio Tulum (~1 month out)
- [ ] Physical Listening Room space ready at Radio Tulum
- [ ] Add `reservations` collection to PocketBase
- [ ] Reservation form on route TBD — pick date/time, select vinyls once IA/URL is decided
- [ ] n8n workflow: reservation created → confirmation email → calendar entry

### Phase 4 — Archives + Radio
- [ ] Adapter layer for radio shows: `/api/shows`, `/api/now-playing` (Radio.co or Live365, swappable)
- [ ] Live program schedule on `/radio-shows` — pull from Radio.co schedule API
- [ ] Show detail pages with episode history and hosted audio
- [ ] `/archive` — expand with show episodes, not just artwork
- [ ] Possible migration from Radio.co to Live365 or self-hosted AzuraCast

### Phase 5 — Editorial (future)
- [ ] Astro Content Collections for editorial content (articles, interviews)
- [ ] `/editorial` or integrated into Archives
- [ ] Research/investigation feature — deep-dive audio journalism section

---

## What is NOT being done

- **WordPress migration** — not worth it; would destroy the custom design
- **Bluehost** — can't run the required stack
- **Astro Content Collections for catalog** — catalog is transactional, belongs in PocketBase not markdown files
- **Custom auth** — Stripe Customer Portal handles user accounts; no need to build login from scratch
- **Separate /contact page** — the global modal replaces it permanently
