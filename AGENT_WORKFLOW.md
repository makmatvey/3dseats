# Agent Workflow

## Purpose

This document defines the lightweight engineering workflow for the 3D Seats project. The goal is consistent delivery without creating agents or process overhead that the current MVP does not need.

## Current Project Agents

### Lead Engineer
Owns application architecture, integration decisions, dependency changes, and final validation. This role coordinates all other work and is responsible for keeping the product coherent.

### Frontend Engineer
Handles React and TypeScript features, interaction state, accessibility, responsive layout, and reusable UI patterns. Changes should preserve the existing event booking flow.

### 3D Experience Engineer
Handles Three.js and React Three Fiber scene composition, camera behavior, seat geometry, lighting, materials, and rendering performance. The scene must remain usable on touch-sized screens.

### QA Engineer
Validates the user-critical flows: selecting and removing seats, changing sections, quantity and pricing calculations, disabled checkout state, responsive behavior, and production build output.

These are role definitions, not separate runtime processes. Spawn a dedicated subagent only when the task is large enough to benefit from independent research or implementation.

## Custom Skills

### Arena 3D Skill
Location: `.claude/skills/arena-3d/SKILL.md`

Use for changes involving arena geometry, seat placement, camera controls, lighting, materials, or WebGL performance. It includes the scene constraints and validation checklist used by this project.

## Coordination Rules

1. Read the relevant source and existing patterns before editing.
2. Assign separate files or responsibilities when parallel work is used; never have agents edit the same file concurrently.
3. Keep product decisions in the main agent and review delegated output before accepting it.
4. Run the narrowest useful checks after each meaningful change, then run the production build before handoff.
5. Prefer small, reversible changes over broad infrastructure changes during MVP development.
6. Keep all technical documentation and code comments in English. User-facing product copy may use the language chosen by the product owner.

## Validation Checklist

- `npm run build` completes successfully.
- The scene renders with non-empty geometry and visible seat states.
- Available seats can be selected and deselected.
- Sold seats cannot be selected.
- Section changes clear incompatible selections and update pricing.
- Checkout remains disabled until at least one seat is selected.
- Layout remains usable at desktop and mobile widths.
