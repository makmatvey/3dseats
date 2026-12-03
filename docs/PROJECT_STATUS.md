# Project status — 3dseats

Updated: 2026-12-03 (Europe/Minsk).

## Current phase

**Foundation + estimate 3D deepen** on Matvey’s machine. Parallel streams use dedicated git worktrees (docs: `Documents\3dseats-wt-docs` on `feat/repo-docs`).

## Done

### Foundation

- Next.js App Router + TS strict + Tailwind + ESLint
- three / R3F / Drei / Zustand / next-intl (ru/be/en)
- Mock Ticketpro port + `.env.example` (no real bookings)
- Apache-2.0 `LICENSE`, `AGENT_WORKFLOW.md` preserved

### 3D / UX (working tree tip at docs branch base)

- Richer **estimate** arena: ice markings, boards/glass, dual-deck stands, railings, scoreboard stubs
- Instanced seats with section/row filtering + eye-height poses
- Camera fly-to seat, free orbit/look after arrival, return-to-seat, overview
- Lightweight looping hockey stub; adaptive quality (`low` / `medium` / `high`)
- Selection panel without forcing 3D navigation

### Docs (this stream)

- README / CONTRIBUTING / CHANGELOG / SECURITY
- `docs/` index + architecture / data / 3d / development / deployment stubs
- Commercial RU copies under `docs/business/`
- Optional GitHub PR + issue templates
- No fake “CI green” claims (Actions not wired yet)

## Blockers / gaps

1. **Official arena GLB / seat map** — still missing; everything is estimate.
2. **Ticketpro** — closed API; mock only.
3. Deeper seat UX (hold/checkout) blocked on real ticketing access.
4. Play stub is decorative, not a physics sim.
5. No production hosting / embed package yet.

## Run locally

```bash
cd C:\Users\DESKTOP\Documents\3dseats   # or a feature worktree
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
- Ticketpro contract when access exists (keep port stable)
- Embed entry for Dinamo site
- Playwright critical-path tests
- Optional GitHub Actions once the team wants automated gates
