# Project status — 3dseats

Updated: 2026-12-03 (Europe/Minsk).

## Current phase

**Demo-ready club visual + systems polish** on GitHub `main` (Matvey’s machine + worktrees). Suitable for club demos of the **estimate** viewer, dedicated seat-pick route, and DEMO ticketing UX.

Still **not** production: no official arena GLB, no live Ticketpro, no hcdinamo.by cutover, no real checkout.

## What is on `main` now

### App foundation + visual shell

- Next.js 15 App Router + TypeScript strict + Tailwind CSS 4 + ESLint
- next-intl: `ru` (default), `be`, `en`
- Dinamo brand tokens (navy / ice / accent red), Oswald + Manrope, atmospheric body gradients, intentional motion (`fade-up`, stripe, glow / ice sheen) with **reduced-motion** kill-switch
- Zustand viewer store; Apache-2.0 `LICENSE`; `AGENT_WORKFLOW.md`
- Locale-aware metadata + basic Open Graph / Twitter / hreflang (`src/lib/seo/`)
- Node **22** pin (`package.json` `engines`) + Vercel preview notes
- Shell nav: **Arena overview** (`/{locale}`) ↔ **Seat pick** (`/{locale}/seats`)

### Estimate 3D

- Ice **60×26 m**, boards/glass, **three-tier** stands **A–D**, railings, scoreboard stubs
- Denser procedural seats **~432** (≤ **480** instanced budget); full capacity **15,086** documented only
- Camera: eased fly-to, FOV blend, mobile orbit, return-to-seat; **reduced-motion** snap
- Decorative hockey loop; adaptive quality `low` / `medium` / `high` with **manual Quality toggle** (session override) + HUD chrome
- Official asset hooks: `public/models/arena/` + `docs/3d/ARENA_MODEL.md`
- **Gap:** official Minsk Arena GLB / surveyed coordinates still missing

### Seat / booking UI + a11y

- DEMO match calendar + match states
- Dedicated `/{locale}/seats` flow shell (reuses match / seat / booking panels; deeper picker UX can land without breaking nav)
- Section → row → seat panel (panel pick does not force camera fly)
- Booking / selection summary strip (honest DEMO / no-checkout badges)
- Keyboard focus helpers + ARIA live regions for match/seat chrome
- Canvas loading chrome that does not compete with the scene

### Ticketing (DEMO only)

- `TicketingPort`: matches, seat map, availability, DEMO pricing (`isDemo: true`)
- Honest UI states: **loading / empty / error / offline** (+ injectable `NEXT_PUBLIC_TICKETING_DEMO_FAIL`)
- Docs: `docs/integrations/TICKETPRO_INTEGRATION.md`
- **Gap:** closed API — no hold / checkout / payment / live inventory; do not invent endpoints

### Embed

- `/{locale}/embed` and `?embed=1`; CSP `frame-ancestors` from `NEXT_PUBLIC_EMBED_ALLOWED_ORIGINS`
- Embed DEMO badge in chrome; club notes: `docs/integrations/DINAMO_EMBED.md`
- **Gap:** no production HTTPS host on the club site yet

### Tests & CI

- Vitest: seats, ticketing (incl. demo failure), camera, a11y helpers, SEO origin, embed, i18n, quality preference, …
- Playwright Chromium smoke: match → seat → view (`e2e/smoke-seat-flow.spec.ts`) — **panel assertions, not WebGL pixels**
- GitHub Actions: lint → `tsc --noEmit` → test → build (no secrets)
- **Gap:** claim CI green only when Actions succeeds; e2e not a full visual regression suite

### Docs & demo evidence

- README / CONTRIBUTING / CHANGELOG / SECURITY + `docs/**` stubs
- Business RU + research copies under `docs/business/`, `docs/research/`
- **Screenshots (Project Context, not in git):**

| Step | Context path |
| --- | --- |
| Overview + match | `media/demo/01-overview-match.png` |
| Match selected | `media/demo/02-match-selected.png` |
| Seat selected | `media/demo/03-seat-selected.png` |
| View from seat | `media/demo/04-view-from-seat.png` |
| Seat view settled | `media/demo/05-seat-view-settled.png` |

Store folder:  
`C:\Users\DESKTOP\AppData\Local\Cursor\AgentStores\cursor_agent_stores\bc-2d11700b-ef9e-492c-b926-02df324b2041\files\media\demo\`

## Honest limitations (unchanged core)

1. Arena is **estimate** — not the official surveyed model.
2. Ticketpro is **DEMO mock** — closed API; no real purchases.
3. Seat sample ≪ arena capacity (perf budget, not a full bowl map).
4. No club production deploy / iframe CSP cutover yet (Preview docs only).
5. Hockey stub is decorative; Playwright does not assert 3D pixels.
6. No official logos / branded OG artwork in-repo.

## Run locally

```bash
npm install
cp .env.example .env.local
npm run dev
```

- App: http://localhost:3000/ru  
- Seats: http://localhost:3000/ru/seats  
- Embed: http://localhost:3000/ru/embed  

```bash
npm run test
npm run lint
npm run build
npx playwright install chromium
npm run test:e2e
```

## Next useful steps

- Official GLB + surveyed seats when the club provides them
- Real Ticketpro adapter behind the same port when access exists
- Production host + club iframe CSP
- Optional visual / mobile e2e beyond panel smoke
- Keep CI/docs honest as features land
