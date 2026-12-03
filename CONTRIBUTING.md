# Contributing

Author / maintainer: **Matvey Makushenko**. Technical docs and code comments stay in **English**. Product UI copy: Russian (default), Belarusian, English. Chat with Matvey in Russian. Commercial stakeholder docs under `docs/business/` are Russian.

## Ground rules

1. Prefer small, reversible PRs. One concern per PR when practical.
2. Do **not** invent Ticketpro URLs, purchase flows, or “live booking” claims. Keep the `TicketingPort` replaceable; mock only until official access exists.
3. Label arena / seat geometry as **estimate** until an official Minsk Arena model and surveyed coordinates land.
4. Do not overwrite `docs/integrations/` without coordinating with the ticketing stream.
5. Leave `LICENSE` as Apache-2.0 unless Matvey changes it.
6. No force-push to shared branches. No rewritten history on `main` without explicit approval.
7. Do not claim CI is green unless workflows exist and the run actually passed.
8. Parallel streams: prefer a dedicated git worktree per stream so shared checkouts are not clobbered by branch switches.

## Branching

- Default integration branch on the remote is `main` (`origin/main`). Local work often starts from `master` tracking that tip.
- Feature branches: short names such as `feat/…`, `fix/…`, `docs/…`.
- Open a PR against `main` when the change is ready for review.

## Local loop

```bash
npm install
cp .env.example .env.local   # if missing
npm run dev
npm run test
npm run lint
npm run build
```

Manual checks that still matter (from `AGENT_WORKFLOW.md`):

- Scene renders with visible estimate geometry and seat states.
- Available seats select / deselect; sold seats do not select.
- Section / row filters behave sanely with the panel.
- Layout usable at desktop and mobile widths.

## Code layout (where to put things)

| Area | Path |
| --- | --- |
| App routes / locale shell | `src/app`, `src/middleware.ts` |
| UI chrome | `src/components/ui` |
| WebGL scene | `src/components/scene` |
| Seat types / procedural map | `src/lib/seats` |
| Camera poses | `src/lib/camera` |
| Quality heuristics | `src/lib/graphics` |
| Matches | `src/lib/matches` |
| Ticketing port + mock | `src/lib/ticketing` |
| Client store | `src/lib/store` |
| i18n | `src/i18n` |
| Tests | `tests/` |

## Docs

Update the matching stub under `docs/` when behavior or status changes. Keep `docs/PROJECT_STATUS.md` honest. Index: `docs/README.md`. Do not rewrite Russian commercial copy in `docs/business/` without Matvey’s ask.

## Commits / authorship

Git commits for this project must be authored as:

```text
Matvey Makushenko <matvey.myown@gmail.com>
```

Write clear commit messages that say why the change exists.
