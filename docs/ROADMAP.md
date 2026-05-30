# Radio Tulum — Platform Roadmap

Last updated: 2026-05-30 (session 2)

## Vision

Radio Tulum is becoming a full media + culture platform: live radio, curated book and vinyl catalog with commerce, a physical vinyl room with reservations, and a show archive. The site stays on Astro — the custom design and existing integrations are worth preserving.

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
- available_in_room (bool) — for vinyl room reservation feature
- stripe_price_id (text)

**books**
- title, author, year, category, isbn
- price (number), stock (number)
- cover (file), stripe_price_id (text)

**reservations** ← Phase 3 (vinyl room not ready yet)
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
| Radio Shows | /radio-shows | filterable grid |
| Books | /library | static for now, → PocketBase in Phase 2 |
| Vinyls | /vinyls | placeholder — Phase 2 |
| Archives | /archive | Bohème + show artwork gallery |
| Engage | /engage | absorbs Sponsor content |
| Contact | modal | global overlay, no dedicated page |

Hidden routes (accessible by URL, not in nav): `/production`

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
- [x] /radio-shows uses filterable category grid
- [x] /vinyls placeholder page live

### Phase 2 — Commerce (next)
- [ ] Provision Hetzner CX32 + Coolify
- [ ] Deploy PocketBase on client VPS
- [ ] Seed vinyl catalog and book catalog in PocketBase
- [ ] Switch Astro to hybrid mode + `@astrojs/node` adapter
- [ ] `/vinyls` page — catalog from PocketBase, filter by genre/condition
- [ ] `/books` page — replaces `/library`, catalog from PocketBase
- [ ] Stripe integration: checkout flow, order success/cancel pages
- [ ] n8n workflow: Stripe webhook → stock update + email
- [ ] Move production deploy to Coolify (retire GitHub Actions static deploy)

### Phase 3 — Vinyl Room reservations (~1 month out)
- [ ] Physical vinyl room space ready at Radio Tulum Hotel
- [ ] Add `reservations` collection to PocketBase
- [ ] Reservation form on `/vinyls` — pick date/time, select vinyls
- [ ] n8n workflow: reservation created → confirmation email → calendar entry

### Phase 4 — Archives + Radio
- [ ] Adapter layer for radio shows: `/api/shows`, `/api/now-playing` (Radio.co or Live365, swappable)
- [ ] `/archives` — show episode archive, embeds or hosted audio
- [ ] Show detail pages with episode history
- [ ] Possible migration from Radio.co to Live365 or self-hosted AzuraCast

### Phase 5 — Editorial (future)
- [ ] Astro Content Collections for editorial content (articles, interviews)
- [ ] `/editorial` or integrated into Archives
- [ ] Expand beyond the current reviews page

---

## What is NOT being done

- **WordPress migration** — not worth it; would destroy the custom design
- **Bluehost** — can't run the required stack
- **Astro Content Collections for catalog** — catalog is transactional, belongs in PocketBase not markdown files
- **Custom auth** — Stripe Customer Portal handles user accounts; no need to build login from scratch
