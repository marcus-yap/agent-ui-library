# AGENTS.md — ui.md (`uimd.dev`)

Use this repository and live site as a compact, cross-platform frontend reference for any AI coding agent (Claude Code, Cursor, Codex, Antigravity, GitHub Copilot).

This is the only agent guide in the repository. `CLAUDE.md` imports it. Edit this file, not a copy.

- **Live Site:** https://uimd.dev/
- **API & Developer Portal:** https://uimd.dev/developers
- **CLI (`uimd`):** https://uimd.dev/cli (`node packages/cli/bin/uimd.mjs`)
- **OpenAPI 3.1.0 Spec:** https://uimd.dev/openapi.json
- **RFC 9727 API Catalog:** https://uimd.dev/.well-known/api-catalog
- **HTTP Discovery Endpoints:** `/llms.txt` · `/llms-full.txt` · `/api/v1/health` · `/api/v1/search` · `/api/v1/pack` · `/api/v1/tokens` · `/catalog.json` · `/dictionary.json` · `/sounds.json` · `/styles.json` · `/foundations.json` · `/prompts.json` · `/websites.json` · `/industries.json` · `/ecosystem.json` · `/.well-known/agent-skills/index.json` · `/skills/*/SKILL.md`

## Quick Routing

| Task | Load first |
|---|---|
| Apple HIG / Liquid Glass, Material 3, Fluent 2, Vercel Guidelines, OKLCH dark mode, accent polarity, motion vocab, WCAG 2.2 AA, Gestalt, forms, tables, responsive layout, AI interfaces | `skills/ui-design-foundations/SKILL.md` |
| Web controls, hover states, transitions, drag physics, modals | `skills/ui-craft-motion/SKILL.md` |
| iOS, Android, macOS, Windows native-feel patterns & ergonomics | `skills/ui-mobile-desktop/SKILL.md` |
| Loading states, SWR, optimistic UI, ⌘K menus, hit slop, forms, typography | `skills/ui-product-polish/SKILL.md` |
| Visual review, removing AI-generated slop, `DESIGN.md` gate, UI copy | `skills/ui-unslop/SKILL.md` |
| Copy-ready prompts (ASD-STE100, DESIGN.md gate, 3-step unslop, modern CSS audit, HIG/WCAG/Vercel reviews) | `skills/agent-prompts/SKILL.md` |
| UI/UX dictionary terms (`"make it pop"` → exact term) | `public/dictionary.json` |
| Procedural Web Audio sounds, style kits, font pairings, blueprints, websites | `public/sounds.json`, `public/styles.json`, `public/websites.json` |
| Websites for a kind of business (restaurant, clinic, trades, and more) | `public/industries.json`, or `https://uimd.dev/industries/<id>.md`. For one look: `GET https://uimd.dev/api/v1/pack?ids=<id>&look=<look>&export=design` |
| Libraries, skills, platform HIGs & inspiration archives | `ECOSYSTEM.md` or `public/ecosystem.json` |
| Targeted low-token retrieval | `GET https://uimd.dev/api/v1/search?q=<topic>&format=md` |
| Complete verbose reference (single file) | `public/llms-full.txt` |

Do not edit generated files. `npm run generate:docs` writes the feeds, indexes, and copies in `public/`, which the site serves at its root (`public/catalog.json` → `https://uimd.dev/catalog.json`), and also `src/data/counts.ts`, `src/data/pageDates.json`, `api/_entryIds.ts`, `api/_version.ts`, and the text between `AUTO` comments in `README.md`, `AGENTS.md`, and `skills/`. Edit `src/patterns/<category>/<id>/` (one folder per pattern) or `src/data/` (every other collection), not `public/`.

## Default Rendering Strategy

1. **Live HTML/CSS + minimal JS (~97% of UI):** Default choice. Accessible, crisp at any DPI, and directly reusable.
<!-- AUTO:CANVAS_ISLANDS:START -->
2. **Targeted `<canvas>` islands (7 demos):** Only for pixel/particle/mesh/curve effects DOM handles poorly (`gravity-dissolve`, `pixel-dissolve-swap`, `spring-vs-easing-curves`, `stripe-animated-mesh-canvas`, `dot-field-reveal`, `blurhash-placeholders`, `slop-dithering`).
<!-- AUTO:CANVAS_ISLANDS:END -->
3. **Avoid video/GIF specs:** Keep UI references interactive and code-readable.

## Core Defaults

- Default to `ease-out` (`cubic-bezier(0.16, 1, 0.3, 1)`) for entrances; exits ~40% faster (`ease-in`, 120–150ms). Never scale entrances from `0` (start at `0.93–0.95`).
- Reserve `linear` timing for spinners, timers, progress bars, and continuous color cycles.
- Animate `transform`, `opacity`, and `clip-path` only; never write `transition: all`; honor `@media (prefers-reduced-motion: reduce)`.
- Dark mode: Higher = Lighter (`#18181B → #202024 → #2C2C2E`), translucent white hairlines (`9–10%`), `#ECECF0` primary ink.
- Use `font-variant-numeric: tabular-nums`, `text-wrap: balance` (headings), `text-wrap: pretty` (body), `100dvh`, `overscroll-behavior: contain`, and `scrollbar-gutter: stable`.
- Write UI instructions in **ASD-STE100 Simplified Technical English**.

## Routing

- `src/collections.ts` lists the sections and their URLs: `/patterns`, `/dictionary`, `/sound`, `/styles`, `/hig` (Guidelines), `/prompts`, `/explore`. To add one, also add its content to `src/pages/[section].astro`.
- `/` is the hero with Patterns below it. Each section URL opens the same React app on that section, with no hero. Both use `src/layouts/AppLayout.astro`; the HTML inside `#root` is the version without JavaScript, and the app replaces it.
- `src/hooks/useRoute.ts` owns the address bar in the app. A section change adds a history entry. Sub-views (`?sub=`) and pattern filters (`?cat=`, `?q=`) replace the current one.
- Old `/?tab=<section>` links are rewritten in the browser by `upgradeLegacyUrl` in `src/app/routing.ts`. Do not write new ones.
- In `src/collections.ts`, `title` is the page heading and `searchTitle` is the title in the browser tab and in search results. Write `searchTitle` with the words people search for, at most 60 characters with ` — ui.md`.
- To add a page that is not a library entry, add it to `sitemapPages` in `scripts/generate/discovery.mjs`.
- `src/data/pageDates.json` is generated. It holds the date each page last changed, for `sitemap.xml` and JSON-LD.
- Link to sections with `<a href>` and mark the open one with `aria-current="page"`.

## Site Design Rules

- The header shows only `ui.md`. The footer shows `ui.md · Curated by Marcus` and links to About, Developers, CLI, Contact, Accessibility, Privacy, and GitHub.
- Do not link to machine files (`/llms.txt`, `/openapi.json`, the JSON feeds) from the app. Agents find them through `Link` headers, `<link rel="alternate">`, JSON-LD, `robots.txt`, and `sitemap.xml`.
- Do not show source or creator credits in the app. Keep them in the data. This includes the `example` sites of the looks.
- Navigation has two levels at most: the floating bar (768px and wider) or the bottom dock (phones), then one row of filters.
- Use the tokens in `src/styles/tokens.css`. Use rem breakpoints (`sm`, `lg`, `3xl`) in Tailwind classes. It cannot sort a px breakpoint among them, so the px one loses.
- To change section, scroll or fade. Do not leave a `transform` or `will-change` on the page wrapper, because it breaks the sticky Patterns sidebar.
- Search (`⌘K`) keeps the last query and goes to the card. It does not open the detail drawer.
- Use `ClearableSearchInput`, `CopyButton`, `BrandToggleButton`, and `useDialog`. Do not write new versions of them.
- Every gesture is a shortcut. Give it a button or a key that does the same, and set `touch-action` (`touch-pan-y` for sideways swipes). Use `useDragAway` for sheets and toasts, and `releaseTouch` in demos that react to hover.
- Do not block or change the page scroll. The one exception is the edge between the homepage hero and Patterns (`src/app/heroBoundary.ts`). Marcus wants the resistance there, so do not remove it. Keep its limits: one flick or a second wheel step gets through, keys always pass, and reduced motion turns it off. Do not put the scroll position in React state, because that renders the whole app on each frame.
- Follow the rules the site teaches: no `transition: all`, `100dvh` and not `100vh`, touch areas of at least 28px on each control (`src/styles/touch.css`) and about 44px on main controls (`.hit-slop-touch` adds 8px on each side), focus returned on close, sound off by default, and a reduced-motion version of each animation.

## Content Rules

[CONTRIBUTING.md](CONTRIBUTING.md) says which file holds each type of content. `src/schemas/content.ts` defines the fields.

- Each prompt and rule must work when copied alone. Do not refer to `skills/*/SKILL.md` or other local files in it. `prompt` and `codeSnippet` need at least 110 characters.
- Keep prompts about frontend and design. Do not add general coding workflows.
- Build demos from local HTML, CSS, and SVG. The CSP blocks images from other sites. Use `useId()` for SVG `<clipPath>` IDs, because a card and its drawer can show the same demo.
- Before you add a pattern, search for a similar one. Keep different states as separate entries (`optimistic-updates` and `optimistic-error-rollback`). Put one-line CSS defaults in the `production-css-baseline` guideline.
- Websites are real products and studios. Tools are libraries, skills, and guides. A site belongs in one of them only.
- Each demo must work with a finger. If `interactionHint` names a mouse or a key, add a `touchHint`. `e2e/touch.spec.ts` checks the size of each control.
- Industry templates are in `src/data/industries.ts` and `src/data/templates/`. They share 18 looks with plain names (Minimalist, Vintage, Sleek premium): recipes and colors in `src/data/industryLooks.ts`, layouts and content in `src/industries/looks/`, and photos in `src/assets/renders/` (made with `scripts/renders/render.mjs`, never stock). Each look is a different layout, not a new set of colors. Do not name a look after a company.
- Each template lists three to six looks in `styles`, the ones that real businesses in its trade use, each with a real site as `example` if someone looked at it. List `illustrated` only if the template has its own drawing in `src/industries/`. The old IDs `minimal`, `modern`, and `apple` must keep working. Build the page around one idea that only that business has. Do not recolor another template. Use invented names, and put real needs of the trade in `mustHave`.
- SwiftUI snippets must compile. `npm run verify:swift` checks them on a Mac, and CI runs it.

## API and Security Rules

- `/api/v1/*` is the main path. `/api/*` stays as an alias. Breaking changes need a new version and 180 days of notice.
- Edit parameters, limits, and error codes in `api/_contract.ts`. Return errors through `api/_errors.ts` (RFC 9457).
- `proxy.ts` sets the live rate limit headers. Do not add them to `vercel.json`, or responses carry them twice.
- `proxy.ts` and `api/` run on Vercel. Give relative imports there a `.js` extension.
- The CSP is `script-src 'self'`. Do not write inline scripts.
- In `vercel.json`, keep the `/.well-known/api-catalog` rule after `/.well-known/:path*`. The last match wins.
- Keep `/api/*` and `/llms.txt` open to bots and agents.
- Do not commit personal email addresses, platform IDs, or keys. The 32-character `.txt` file in `public/` is the IndexNow key, which must be public. `.github/workflows/indexnow.yml` uses it to send changed pages to Bing after a deploy.

## Versioning

- The site, the API spec, the JSON feeds, and the npm package `uimd-dev` share one version number. Set it in the root `package.json`, `package-lock.json`, and `packages/cli/package.json`, then run `npm run generate:docs`.
- Raise the version only in a pull request that prepares an npm release. Content, site, and docs changes do not raise it.
- Default to a patch (`1.1.0` → `1.1.1`). Use a minor (`1.1.0` → `1.2.0`) only when the CLI gets a new command or option.
- Use a major (`1.x` → `2.0.0`) only when a command, option, or output that people use stops working. Ask the maintainer first.
- Go up one step from the version on npm (`npm view uimd-dev version`). Do not skip numbers. Many changes in one release are still one step.

## Repo Commands

After you change content, docs, or the API, run `npm run generate:docs`, then `npm run check`, and commit the changes in `public/`. CI fails when they are out of date.


- `npm run generate:docs` — regenerates `public/` from `src/patterns/`, `src/data/`, and `scripts/generate/`: all JSON feeds, `openapi.json`, `.well-known/api-catalog`, `llms.txt`, `llms-full.txt`, `robots.txt`, `sitemap.xml`, and `.well-known/agent-skills/index.json`.
<!-- AUTO:VERIFY_TOTALS:START -->
- `npm run verify:catalog` — verifies 1-to-1 match for all 196 patterns, 52 dictionary terms, 14 sounds, 19 style kits, 12 fonts, 6 blueprints, 17 guidelines, 28 self-contained prompts, 64 websites, 36 industry templates, and 45 ecosystem resources.
<!-- AUTO:VERIFY_TOTALS:END -->
- `npm run verify:agentic` — validates the build in `dist/`, OpenAPI 3.1.0, RFC 9727 `api-catalog`, RFC 9457 JSON errors, `proxy.ts`, API handlers, static pages, and CLI.
- `npm run verify:search` — validates smart search ranking and slug matching.
- `npm run verify:brand` — builds every brand checkout file and checks color contrast, Markdown, and the `/api/pack` links.
- `npm run verify:swift` — compiles `Theme.swift` and the SwiftUI snippets. Needs macOS with Xcode.
- `npm run build` — builds every HTML page with Astro: the app (see Routing), site pages, and one page per pattern (`/patterns/<id>`), dictionary term (`/dictionary/<id>`), guideline (`/hig/<id>`), and industry template (`/industries/<id>`).
- `npm run check` — runs the production build, all verification scripts except `verify:swift`, and the TypeScript check.
- `npm run test:e2e` — builds the site, then runs the Playwright and axe browser tests in `e2e/` (every section, every demo, light and dark).
