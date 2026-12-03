---
name: i18n-ru-be-en
description: >-
  next-intl RU/BE/EN workflow for 3dseats. Use when adding UI copy, locales,
  message keys, routing, or fixing missing translations.
---

# i18n RU · BE · EN

## Locales

- Locales: `ru` (default), `be`, `en` — `src/i18n/routing.ts`, `localePrefix: "always"`.
- Messages: `src/i18n/messages/{ru,be,en}.json` — keep keys identical across all three.
- Product UI languages: Russian default, Belarusian, English.
- Chat with Matvey: Russian. Code / comments / agent notes: English. Commercial Dinamo materials: Russian.

## When adding copy

1. Add the key to **ru.json**, **be.json**, and **en.json** in the same change.
2. Use `useTranslations` / `getTranslations` namespaces already in the tree (`meta`, `ticketing`, `camera`, `locale`, …).
3. Do not hardcode user-visible strings in components.
4. Mock Ticketpro disclaimers must exist in every locale.
5. Estimate/placeholder arena wording must not claim “official model” in any locale.

## Quality bar

- BE is Belarusian (Taraškievica not required — match existing file tone).
- EN is concise product English, not literal calques.
- RU is the source of truth for meaning when unsure; align BE/EN to it.
- Avoid mixing locales in one string; use ICU/next-intl patterns for plurals if needed.

## Routing

- App routes live under `src/app/[locale]/…`.
- Do not introduce a locale-less marketing page that bypasses `routing.locales` without an explicit decision.
