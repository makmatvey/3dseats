# Project status — 3dseats

Updated: 2026-12-03 (Europe/Minsk).

## Current phase

**Scaffold / foundation** on Matvey’s machine (`C:\Users\DESKTOP\Documents\3dseats`). Local git initialized; **no push** until approved.

## Done in this scaffold

- Next.js App Router + TS strict + Tailwind + ESLint
- Dependencies: three, R3F, Drei, Zustand, next-intl, Vitest
- Folder split: UI, scene, seats, camera, matches, ticketing port, i18n
- Mock Ticketpro adapter + `.env.example`
- Minimal UI: match select, 3D canvas (estimate), seat pick, camera stub, RU/BE/EN
- Docs: README, this status file, system architecture brief
- Vitest smoke for availability + selection
- Apache-2.0 `LICENSE` restored from remote blob
- `AGENT_WORKFLOW.md` preserved

## Blockers / gaps

1. **Official arena GLB / seat map** — not available; estimate placeholder only.
2. **Ticketpro** — closed API; mock only. No invented endpoints.
3. **GitHub sync** — remote `origin` configured locally; push deferred by policy.
4. Confirm CI Node version matches local (≥22; local was Node 24.22.3 at scaffold time).

## Next useful steps

- Replace estimate mesh with official model pipeline
- Agree Ticketpro contract when access exists; keep port stable
- Camera path polish + mobile orbit UX
- Embed entry for Dinamo site
- Playwright critical-path tests
