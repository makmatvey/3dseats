# Project status — 3dseats

Updated: 2026-12-03 (Europe/Minsk).

## Current phase

**Integrated local foundation** on Matvey’s machine / GitHub `main`. Parallel feature streams land via worktrees; docs stream uses `Documents\3dseats-wt-docs` (`feat/repo-docs`).

Not a finished product: arena remains **estimate**, Ticketpro remains **DEMO mock** (closed API), no production host or embed package.

## What is on `main` now

### App foundation

- Next.js 15 App Router + TypeScript strict + Tailwind CSS 4 + ESLint
- next-intl locales: `ru` (default), `be`, `en`
- Zustand viewer store; Apache-2.0 `LICENSE`; `AGENT_WORKFLOW.md`

### Estimate 3D (no official GLB)

- R3F canvas: ice markings, boards/glass, stands, railings, scoreboard stubs
- Procedural instanced seats + eye-height poses (`generatePlaceholderSeats`)
- Camera: overview orbit, fly-to seat, seat look, return-to-seat
- Decorative hockey play stub; adaptive quality `low` / `medium` / `high`
- **Gap:** official Minsk Arena GLB / surveyed seat map still missing

### Seat / booking UI

- Match select with DEMO match states
- Section → row → seat panel (panel pick does not force camera fly)
- Booking / selection summary strip (`components/booking`)
- Canvas loading chrome that does not compete with the scene

### Ticketing (DEMO only)

- Replaceable `TicketingPort`: matches, seat map, availability, DEMO pricing
- Mock adapter + `src/data/ticketpro-mock/catalog.json`; `isDemo: true` labeling
- Only `NEXT_PUBLIC_TICKETING_MODE=mock` — see `docs/integrations/TICKETPRO_INTEGRATION.md`
- **Gap:** real Ticketpro API closed; no hold / checkout / payment / live inventory

### Tests & agent tooling

- Vitest: seats availability, ticketing port/adapter, seat selection, i18n routing
- Cursor rules/skills for language, mock discipline, authorship, arena/camera
- **Gap:** no Playwright e2e; no GitHub Actions CI wired (do not claim CI green)

### Docs

- README / CONTRIBUTING / CHANGELOG / SECURITY (honest status)
- `docs/` index, architecture, data, 3d, development, deployment stubs
- `docs/business/` (RU commercial), `docs/research/RESEARCH.md`
- Optional `.github` PR + issue templates

## Blockers / gaps (unchanged core)

1. **Official arena GLB / surveyed seat coordinates** — estimate 3D only.
2. **Ticketpro closed API** — DEMO mock only; no invented live endpoints.
3. No real holds, checkout, payments, or order lifecycle.
4. No production deployment / hcdinamo.by embed package.
5. Play stub is decorative, not a physics sim.

## Run locally

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open http://localhost:3000/ru

```bash
npm run test
npm run lint
npm run build
```

## Next useful steps

- Official model pipeline + real seat coordinates
- Ticketpro contract when access exists (keep port stable; keep DEMO mock)
- Embed entry for Dinamo site
- Playwright critical-path tests
- Optional GitHub Actions once the team wants automated gates
