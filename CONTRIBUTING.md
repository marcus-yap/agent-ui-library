# Contributing to ui.md

Thank you for helping improve **ui.md** (`https://uimd.dev`). Keep contributions focused, self-contained, and written in clear plain English (ASD-STE100 style).

## Local Setup

```bash
git clone https://github.com/marcus-yap/agent-ui-library.git
cd agent-ui-library
npm install
npm run generate:docs
npm run dev
```

Requires **Node.js 18+** (CI runs Node 22).

## Adding Content

- **UI patterns:** Add catalog metadata under `src/data/items/` and a matching live interactive demo under `src/demos/` (default to HTML/CSS + minimal JS; use `<canvas>` only for pixel/particle effects).
- **UI sounds:** Add procedural Web Audio recipes under `src/data/sounds.ts`.
- **Brand style kits & layout blueprints:** Add under `src/data/styles.ts`.
- **Font pairings:** Add under `src/data/fonts.ts`.
- **Guidelines & HIG chapters:** Add under `src/data/foundations.ts`.
- **Agent prompts:** Add under `src/data/prompts.ts`. Every prompt must be **100% self-contained** — do not reference local `skills/*.md` file paths inside copyable prompt text.
- **Exemplar websites:** Add under `src/data/websites.ts` using valid pattern IDs in `notablePatterns` and 6-digit hex palette colors.

## Before Opening a Pull Request

Regenerate derived docs and run the full verification suite:

```bash
npm run generate:docs
npm run check
npm run test:e2e
```

Keep API changes aligned with `openapi.json` and return RFC 9457 `application/problem+json` via `api/_errors.ts` on all error responses.
