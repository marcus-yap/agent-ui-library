# ui.md

> Interactive UI craft, a UI/UX dictionary, Web Audio sound engineering, brand style kits, font pairings, Apple HIG foundations, self-contained AI coding agent prompts, industry website templates, and anti-slop reference — curated by Marcus at **[uimd.dev](https://uimd.dev)**.

- **Live Site:** https://uimd.dev
- **API & Developer Portal:** https://uimd.dev/developers
- **CLI (`uimd`):** https://uimd.dev/cli
- **OpenAPI 3.1.0 Spec:** https://uimd.dev/openapi.json
- **RFC 9727 API Catalog:** https://uimd.dev/.well-known/api-catalog
- **Agent Indexes:** [`/llms.txt`](public/llms.txt) · [`/llms-full.txt`](public/llms-full.txt) · [`AGENTS.md`](AGENTS.md) · [`CLAUDE.md`](CLAUDE.md) · [`/.well-known/agent-skills/index.json`](public/.well-known/agent-skills/index.json)

## What's Inside

<!-- AUTO:WHATS_INSIDE:START -->
- **196 live UI patterns** (189 CSS/DOM + 7 `<canvas>` islands) across Web, Mobile (iOS & Android), and Desktop (macOS & Windows), each with timing specs, accessibility notes, Do/Avoid rules, and code snippets.
- **52 interactive UI/UX dictionary terms** translating vague prompts (like *"make it pop"*) into precise visual Bad/Good toggles and copy-ready agent specs.
- **14 procedural Web Audio UI sounds** — micro-clicks, pops, ticks, chimes, and audio anti-patterns synthesized live in the browser with haptic pairing guidance.
- **19 brand style kits** with distinct visual scenes and OKLCH palette ladders, **12 font pairings** (including 4 Apple SF / SwiftUI pairings), and **6 layout blueprints**.
- **17 Guidelines & HIG chapters** covering Apple HIG & Liquid Glass, Material Design 3 Expressive, Microsoft Fluent 2, Vercel Web Interface Guidelines, Emil Kowalski's motion laws, OKLCH dark-mode luminance ladders, typography math, WCAG 2.2 AA, keyboard and touch, Gestalt principles, responsive layout, forms, tables, AI interfaces, and the production CSS baseline.
- **28 self-contained frontend & design prompts** that copy cleanly with zero broken local file paths (ASD-STE100 plain technical English, DESIGN.md brief gate, 3-step unslop workflow, modern CSS audit, and HIG/WCAG/Vercel reviews).
- **64 curated exemplar websites** with structured craft tear-downs, clickable notable pattern tags, and original style prompts.
- **36 industry templates** (food, beauty and health, hotels and travel, stores, professionals, trades, products, tech, and education), each with a live preview in three to six looks (such as Minimalist, Vintage, or Sleek premium), plus colors, fonts, sample copy, page sections, and what that business needs.
- **45 ecosystem resources** covering copy-paste component libraries, agent skills, motion guides, platform HIGs, and inspiration archives.
<!-- AUTO:WHATS_INSIDE:END -->
- **Build Your Brand Checkout + Spotlight Search (`⌘K`):** assemble an industry template, style kit, font pairing, custom accent, patterns, sounds, guidelines, and prompts into one downloadable `DESIGN.md`, `CLAUDE.md`, `AGENTS.md`, Cursor rule file, `tokens.css`, or shareable `/api/v1/pack` URL.

## API & CLI Quickstart

Start in 10 seconds with the zero-dependency Node.js 18+ CLI ([`packages/cli`](packages/cli)) — see **[CLI docs](https://uimd.dev/cli)** for all commands and flags:

```bash
# Bundle patterns straight into CLAUDE.md / AGENTS.md / DESIGN.md
npx uimd-dev pack liquid-glass-control-layer,overshoot-toggle --export claude
npx uimd-dev pack liquid-glass-control-layer,overshoot-toggle --export agents > AGENTS.md

# Start from an industry template, in the look that you pick
npx uimd-dev pack restaurant-bistro --look vintage --export design > DESIGN.md

# Search patterns, dictionary terms, sounds, kits, fonts, HIGs, prompts, templates, websites, and tools
npx uimd-dev search "sf pro" --limit 3 --json

# Export Tailwind v4 / CSS / JSON design tokens
npx uimd-dev tokens all --format tailwind > src/tokens.css
```

Install globally with `npm install -g uimd-dev` to use the short `uimd` command directly.

Add the six agent skills in [`skills/`](skills) to Claude Code, Cursor, Codex, and other agents that read `SKILL.md` files:

```bash
npx skills add marcus-yap/agent-ui-library
```

Or call the public, zero-auth, read-only **`/api/v1/*`** REST API directly (CORS `*`, backward-compatible `/api/*` aliases, `X-API-Version: v1`, 180-day `Deprecation`/`Sunset` policy, dynamic per-IP IETF `RateLimit` headers at `120 req/min`, and RFC 9457 `application/problem+json` errors). See the **[API & Developer Portal](https://uimd.dev/developers)** for OpenAPI 3.1.0, quickstarts, and the live sandbox:

```bash
# Check service health, API version, rate limits, and live totals
curl -sS https://uimd.dev/api/v1/health

# Search across all collections (JSON or Markdown)
curl -sS "https://uimd.dev/api/v1/search?q=apple+hig&limit=5&format=md"

# Bundle IDs into a self-contained spec
curl -sS "https://uimd.dev/api/v1/pack?ids=liquid-glass-control-layer,overshoot-toggle&export=design"

# Export CSS / Tailwind v4 / JSON design tokens
curl -sS "https://uimd.dev/api/v1/tokens?preset=apple-hig&format=css"
```

## Local Development

```bash
npm install
npm run generate:docs
npm run dev
```

Verify catalog integrity, OpenAPI/agentic endpoints, search ranking, TypeScript types (including `api/` and `proxy.ts`), and the production bundle:

```bash
npm run check
npm run test:e2e
```

## Contributing & Security

- Contributions are welcome — see [CONTRIBUTING.md](CONTRIBUTING.md).
- Security disclosures and website removal requests — see [SECURITY.md](SECURITY.md) or https://uimd.dev/contact.

## License

MIT — Copyright (c) 2026 Marcus Yap. See [LICENSE](LICENSE).
