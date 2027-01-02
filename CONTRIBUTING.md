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

Requires **Node.js 22+** (the published CLI in `packages/cli` supports Node.js 18+).

## Adding Content

- **UI patterns:** Add a folder at `src/patterns/<category>/<id>/` with `meta.ts` (the catalog entry) and `Demo.tsx` (the live demo, exported as `Demo`). The site finds it automatically; add its ID to `ORDER` in the category's `index.ts` to choose its position. Default to HTML/CSS + minimal JS; use `<canvas>` only for pixel/particle effects.
- **Homepage picks:** `src/data/featured.ts` lists the patterns to try in the homepage hero and the first cards in the gallery.
- **UI sounds:** Add procedural Web Audio recipes under `src/data/sounds.ts`.
- **Brand style kits & layout blueprints:** Add under `src/data/styles.ts`.
- **Dictionary terms:** Add under `src/data/dictionary.ts`, with a vague request, the exact term, and a Bad and a Good example.
- **Font pairings:** Add under `src/data/fonts.ts`.
- **Guidelines & HIG chapters:** Add under `src/data/foundations.ts`.
- **Agent prompts:** Add under `src/data/prompts.ts`. Every prompt must be **100% self-contained** — do not reference local `skills/*.md` file paths inside copyable prompt text.
- **Industry templates:** Add the words and three to six `styles` to a file in `src/data/templates/`. Add colors to `src/data/industryLooks.ts`, three choices to `src/industries/looks/content.ts`, and a scene to `scripts/renders/scenes.mjs` for the light and the dark photo. A drawing in `src/industries/` is optional: register it in `IndustryPreview.tsx` and list `illustrated` in `styles`. The brand checkout, `/industries/<id>`, and the API use the same entry.
- **Exemplar websites:** Add under `src/data/websites.ts` using valid pattern IDs in `notablePatterns` and 6-digit hex palette colors. Open the site in a browser and read the colors from the screen.
- **Ecosystem tools:** Add libraries, skills, and guides under `src/data/ecosystem.ts`. A real product or studio site belongs in `websites.ts`. Do not put the same site in both.

## Pages

Astro builds the site from `src/pages/`. Pattern, dictionary, guideline, and industry pages come from `src/patterns/` and `src/data/` automatically. All pages share `src/styles/tokens.css` and the layouts in `src/layouts/`. The production CSP blocks inline scripts, so put page scripts in a file and import it from a `<script>` tag.

## Before Opening a Pull Request

Regenerate derived docs and run the full verification suite. Generated files are in `public/`, and a few are in `src/data/`, `api/`, `README.md`, `AGENTS.md`, and `skills/`. Commit them with your change, because CI fails when they are stale:

```bash
npm run generate:docs
npm run check
npm run test:e2e
```

## API and Content Schemas

- **Content fields:** Edit `src/schemas/content.ts`. TypeScript types, validation, and the OpenAPI components follow it.
- **Query parameters, limits, and error codes:** Edit `api/_contract.ts`. The proxy, the handlers, and the OpenAPI spec all read it.
- **Response bodies:** Edit `src/schemas/api.ts`. `npm run verify:agentic` checks real responses against it.
- **Errors:** Return RFC 9457 `application/problem+json` through `api/_errors.ts`.
