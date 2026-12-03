# Project status — 3dseats

Updated: 2026-12-03 (Europe/Minsk).

## Current phase

**3D arena + camera deepen** on Matvey’s machine (`C:\Users\DESKTOP\Documents\3dseats`). Local git only; **no push** until approved.

## Done

### Foundation
- Next.js App Router + TS strict + Tailwind + ESLint
- three / R3F / Drei / Zustand / next-intl (ru/be/en)
- Mock Ticketpro port + `.env.example` (no real bookings)
- Apache-2.0 `LICENSE`, `AGENT_WORKFLOW.md` preserved

### 3D experience (this round)
- Richer **estimate** arena: ice markings, boards/glass, dual-deck stands, railings, scoreboard stubs
- Instanced seats with section/row filtering + eye-height poses
- Camera fly-to seat, free orbit/look after arrival, return-to-seat, overview
- Lightweight looping hockey stub (skaters + puck), quality-scaled
- Adaptive quality hints (`low` / `medium` / `high`)
- Selection panel: section → row → seat without forcing 3D navigation
- Docs: `docs/architecture/ARENA_3D.md`

## Blockers / gaps

1. **Official arena GLB / seat map** — still missing; everything is estimate.
2. **Ticketpro** — closed API; mock only.
3. **GitHub push** — deferred by policy.
4. Deeper seat UX (hold/checkout) blocked on real ticketing access.
5. Play stub is decorative, not a physics sim.

## Run locally

```bash
cd C:\Users\DESKTOP\Documents\3dseats
npm run dev
```

Open http://localhost:3000/ru

```bash
npm run test
npm run build
```

## Next useful steps

- Official model pipeline + real seat coordinates
- Ticketpro contract when access exists
- Embed entry for Dinamo site
- Playwright critical-path tests
