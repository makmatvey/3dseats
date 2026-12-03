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

### Estimate 3D + official asset hooks

- R3F canvas: ice **60×26 m**, boards/glass, **three-tier** stands **A–D**, railings, scoreboard/cube stubs
- Denser procedural seats (~432, sections A1–D3, stands A–D) within ≤480 instanced budget; capacity 15,086 documented only
- Camera: overview orbit, fly-to seat, seat look, return-to-seat
- Decorative hockey play stub; adaptive quality `low` / `medium` / `high`
- Pipeline docs + `public/models/arena/` drop-in; runtime GLB/`seats.json` probe (`docs/3d/ARENA_MODEL.md`)
- **Gap:** official Minsk Arena GLB / surveyed seat map still missing (hooks ready)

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
- GitHub Actions CI (`.github/workflows/ci.yml`): `npm ci` → lint → `tsc --noEmit` → test → build on push/PR to `main` (no secrets)
- **Gap:** no Playwright e2e; do not claim a run is green until Actions reports success

### Docs

- README / CONTRIBUTING / CHANGELOG / SECURITY (honest status)
- `docs/` index, architecture, data, 3d, development, deployment stubs
- `docs/business/` (RU commercial), `docs/research/RESEARCH.md`
- Embed docs + local sample: `docs/integrations/DINAMO_EMBED.md`
- Optional `.github` PR + issue templates

### Embed (local / club iframe path)

- `/{locale}/embed` and `?embed=1` chrome-stripped shell (`NEXT_PUBLIC_EMBED_*` in `.env.example`)
- **Gap:** no production HTTPS host for the club site yet

## Blockers / gaps (unchanged core)

1. **Official arena GLB / surveyed seat coordinates** — estimate 3D only.
2. **Ticketpro closed API** — DEMO mock only; no invented live endpoints.
3. No real holds, checkout, payments, or order lifecycle.
4. No club production host yet — Vercel preview path documented in `docs/deployment/` (still not hcdinamo.by cutover).
5. Play stub is decorative, not a physics sim.

## Run locally

Requires **Node.js 22+** (see `docs/development/README.md`).

```bash
npm install
cp .env.example .env.local
npm run dev
```

- App: http://localhost:3000/ru
- Embed shell: http://localhost:3000/ru/embed (or `/ru?embed=1`)
- Env: ticketing stays `NEXT_PUBLIC_TICKETING_MODE=mock`; arena/embed knobs are documented in `.env.example`

```bash
npm run test
npm run lint
npm run build
```

## Next useful steps

- Official model pipeline + real seat coordinates
- Ticketpro contract when access exists (keep port stable; keep DEMO mock)
- Production host + club iframe CSP for hcdinamo.by
- Playwright critical-path tests
- Watch CI on `main` and keep the workflow honest (no secret-dependent steps)
