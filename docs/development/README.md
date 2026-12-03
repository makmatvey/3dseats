# Development (stub)

Updated: 2026-12-03 (Europe/Minsk).

## Requirements

- **Node.js 22+** (scaffold developed on Node 24)
- npm (lockfile present)

## First run

```bash
npm install
cp .env.example .env.local
npm run dev
```

App: http://localhost:3000/ru (middleware redirects `/` to default locale `ru`).

## Scripts

| Script | Purpose |
| --- | --- |
| `npm run dev` | Next.js dev server (Turbopack) |
| `npm run build` | Production compile |
| `npm run start` | Serve production build |
| `npm run lint` | ESLint |
| `npm run test` | Vitest once |
| `npm run test:watch` | Vitest watch |

## Env

See `.env.example`. Only `NEXT_PUBLIC_TICKETING_MODE=mock` is supported. Leave Ticketpro URL/key placeholders unset.

## Parallel worktrees

This repo is often developed with multiple agents. Prefer a dedicated worktree per stream (example: `Documents\3dseats-wt-docs` on `feat/repo-docs`) so branch switches do not clobber a shared checkout.

## Authorship

Commits: `Matvey Makushenko <matvey.myown@gmail.com>`. See `CONTRIBUTING.md`.
