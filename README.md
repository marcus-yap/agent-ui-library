# ui.md

> Interactive UI craft, Web Audio sound engineering, brand style kits, font pairings, Apple HIG foundations, self-contained AI coding agent prompts, and anti-slop reference — curated by Marcus at **[uimd.dev](https://uimd.dev)**.

- **Live Site:** https://uimd.dev
- **API & Developer Portal:** https://uimd.dev/developers
- **CLI (`uimd`):** https://uimd.dev/cli
- **OpenAPI 3.1.0 Spec:** https://uimd.dev/openapi.json
- **RFC 9727 API Catalog:** https://uimd.dev/.well-known/api-catalog
- **Agent Indexes:** [`/llms.txt`](llms.txt) · [`/llms-full.txt`](llms-full.txt) · [`AGENTS.md`](AGENTS.md) · [`CLAUDE.md`](CLAUDE.md) · [`/.well-known/agent-skills/index.json`](public/.well-known/agent-skills/index.json)

## What's Inside

<!-- AUTO:WHATS_INSIDE:START -->
- **169 live UI patterns** (163 CSS/DOM + 6 `<canvas>` islands) across Web, Mobile (iOS & Android), and Desktop (macOS & Windows), each with timing specs, accessibility notes, Do/Avoid rules, and code snippets.
- **28 interactive UI/UX dictionary terms** translating vague prompts (like *"make it pop"*) into precise visual Bad/Good toggles and copy-ready agent specs.
- **14 procedural Web Audio UI sounds** — micro-clicks, pops, ticks, chimes, and audio anti-patterns synthesized live in the browser with haptic pairing guidance.
- **12 brand style kits** with distinct visual scenes and OKLCH palette ladders, **12 font pairings** (including 4 Apple SF / SwiftUI pairings), and **6 layout blueprints**.
- **11 Guidelines & HIG chapters** covering Apple HIG & Liquid Glass, Material Design 3 Expressive, Microsoft Fluent 2, Vercel Web Interface Guidelines, Emil Kowalski's motion laws, OKLCH dark-mode luminance ladders, typography math, WCAG 2.2 AA, Gestalt principles, and the production CSS baseline.
- **22 self-contained frontend & design prompts** that copy cleanly with zero broken local file paths (ASD-STE100 plain technical English, DESIGN.md brief gate, 3-step unslop workflow, modern CSS audit, and HIG/WCAG/Vercel reviews).
- **23 curated exemplar websites** with structured craft tear-downs, clickable notable pattern tags, and original style prompts.
- **40 ecosystem resources** covering copy-paste component libraries, agent skills, motion guides, platform HIGs, and inspiration archives.
<!-- AUTO:WHATS_INSIDE:END -->
- **Build Your Brand Checkout + Spotlight Search (`⌘K`):** assemble a style kit, font pairing, custom accent, patterns, sounds, guidelines, and prompts into one downloadable `DESIGN.md`, `CLAUDE.md`, `AGENTS.md`, `.cursorrules`, `tokens.css`, or shareable `/api/pack` URL.

## API & CLI Quickstart

All endpoints are public, read-only, CORS-enabled (`*`), and return RFC 9457 `application/problem+json` on errors.

```bash
# Check service health and live totals
curl -sS https://uimd.dev/api/health

# Search patterns, sounds, style kits, fonts, HIGs, prompts, websites, and tools
curl -sS "https://uimd.dev/api/search?q=apple+hig&limit=5&format=md"

# Bundle IDs into a self-contained spec
curl -sS "https://uimd.dev/api/pack?ids=liquid-glass-control-layer,overshoot-toggle&export=design"

# Export CSS / Tailwind v4 / JSON design tokens
curl -sS "https://uimd.dev/api/tokens?preset=apple-hig&format=css"
```

Run the zero-dependency Node.js 18+ CLI (`bin/uimd.mjs`) via `npx uimd-dev` (or install globally with `npm install -g uimd-dev` to get the `uimd` command):

```bash
npx uimd-dev search "sf pro" --limit 3 --json
npx uimd-dev pack liquid-glass-control-layer,overshoot-toggle --export agents > AGENTS.md
npx uimd-dev tokens all --format tailwind > src/tokens.css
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
```

## Contributing & Security

- Contributions are welcome — see [CONTRIBUTING.md](CONTRIBUTING.md).
- Security disclosures and website removal requests — see [SECURITY.md](SECURITY.md) or https://uimd.dev/contact.

## License

MIT — Copyright (c) 2026 Marcus Yap. See [LICENSE](LICENSE).
