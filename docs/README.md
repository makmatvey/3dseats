# Documentation index

Technical docs are **English**. Product UI strings live under `src/i18n/messages/` (RU default, BE, EN). Commercial / stakeholder materials are Russian under [`business/`](./business/).

## Status

| Doc | Purpose |
| --- | --- |
| [`PROJECT_STATUS.md`](./PROJECT_STATUS.md) | Honest phase, demo screenshots (Context), gaps |

## Architecture & product surfaces

| Doc | Purpose |
| --- | --- |
| [`architecture/SYSTEM_ARCHITECTURE.md`](./architecture/SYSTEM_ARCHITECTURE.md) | Runtime shape and module map |
| [`architecture/ARENA_3D.md`](./architecture/ARENA_3D.md) | Estimate arena / camera / quality notes |
| [`data/README.md`](./data/README.md) | Seat, match, ticketing data shapes |
| [`3d/README.md`](./3d/README.md) | 3D scene entry points |
| [`development/README.md`](./development/README.md) | Local development |
| [`deployment/README.md`](./deployment/README.md) | Vercel preview, Node 22, env + embed notes |
| [`integrations/`](./integrations/) | External adapters (Ticketpro stream owns this folder) |
| [`business/`](./business/) | Commercial RU: overview, proposal, roadmap, pitch |
| [`research/RESEARCH.md`](./research/RESEARCH.md) | Product / market research notes |

If `docs/integrations/` is empty or incomplete locally, do not invent Ticketpro API docs here — that folder belongs to the ticketing stream.

## Root companion docs

- [`../README.md`](../README.md) — project overview
- [`../CONTRIBUTING.md`](../CONTRIBUTING.md) — contribution rules
- [`../CHANGELOG.md`](../CHANGELOG.md) — changes
- [`../SECURITY.md`](../SECURITY.md) — vulnerability reporting
- [`../AGENT_WORKFLOW.md`](../AGENT_WORKFLOW.md) — agent roles / validation checklist
- [`../LICENSE`](../LICENSE) — Apache-2.0
