# AGENTS.md — Agent UI Library

Use this repository and live site as a compact, cross-platform frontend reference for any AI coding agent (Claude Code, Cursor, Codex, Antigravity, GitHub Copilot).

- **Live Showcase (Vercel):** https://agent-ui-library-three.vercel.app/
- **GitHub Pages Mirror:** https://marcus-yap.github.io/agent-ui-library/
- **HTTP Discovery Endpoints:** `/llms.txt` · `/llms-full.txt` · `/catalog.json` · `/foundations.json` · `/prompts.json` · `/ecosystem.json` · `/.well-known/agent-skills/index.json` · `/skills/*/SKILL.md`

## Quick Routing

| Task | Load first |
|---|---|
| Apple HIG / Liquid Glass, Material 3, Fluent 2, Vercel Guidelines, OKLCH dark mode, accent polarity, motion vocab, WCAG 2.2 AA, Gestalt | `skills/ui-design-foundations/SKILL.md` |
| Web controls, hover states, transitions, drag physics, modals | `skills/ui-craft-motion/SKILL.md` |
| iOS, Android, macOS, Windows native-feel patterns & ergonomics | `skills/ui-mobile-desktop/SKILL.md` |
| Loading states, SWR, optimistic UI, ⌘K menus, hit slop, forms, typography | `skills/ui-product-polish/SKILL.md` |
| Visual review, removing AI-generated slop, `DESIGN.md` gate, UI copy | `skills/ui-unslop/SKILL.md` |
| Copy-ready prompts (ASD-STE100, ISO 24495-1, implicit state machines, root-bug-first, modern CSS audit, security audit) | `skills/agent-prompts/SKILL.md` |
| Libraries, skills, platform HIGs & inspiration archives | `ECOSYSTEM.md` or `ecosystem.json` |
| Machine-readable indexes | `catalog.json`, `foundations.json`, `prompts.json`, `llms.txt`, `.well-known/agent-skills/index.json` |
| Complete verbose reference (single file) | `llms-full.txt` |

## Default Rendering Strategy

1. **Live HTML/CSS + minimal JS (~97% of UI):** Default choice. Accessible, crisp at any DPI, and directly reusable.
2. **Targeted `<canvas>` islands (4 demos):** Only for pixel/particle effects DOM handles poorly (`gravity-dissolve`, `dot-field-reveal`, `blurhash-placeholders`, `slop-dithering`).
3. **Avoid video/GIF specs:** Keep UI references interactive and code-readable.

## Core Defaults

- Default to `ease-out` (`cubic-bezier(0.16, 1, 0.3, 1)`) for entrances; exits ~40% faster (`ease-in`, 120–150ms). Never scale entrances from `0` (start at `0.93–0.95`).
- Reserve `linear` timing for spinners, timers, progress bars, and continuous color cycles.
- Animate `transform`, `opacity`, and `clip-path` only; never write `transition: all`; honor `@media (prefers-reduced-motion: reduce)`.
- Dark mode: Higher = Lighter (`#161617 → #1D1D1F → #2C2C2E`), translucent white hairlines (`10%`), `#F5F5F7` primary ink.
- Use `font-variant-numeric: tabular-nums`, `text-wrap: balance` (headings), `text-wrap: pretty` (body), `100dvh`, `overscroll-behavior: contain`, and `scrollbar-gutter: stable`.
- Write UI instructions in **ASD-STE100 Simplified Technical English** (or **ISO 24495-1:2023 plain language**).
- Before heavy optimization, benchmark baseline and check for a 2-line root bug first.

## Repo Commands

- `npm run generate:docs` — regenerates `catalog.json`, `foundations.json`, `prompts.json`, `ecosystem.json`, `llms.txt`, `llms-full.txt`, and mirrors all agent docs, `robots.txt`, `sitemap.xml`, and `.well-known/agent-skills/index.json` into `public/`.
- `npm run verify:catalog` — verifies 1-to-1 match for all 180 patterns, 10 foundation chapters, 36 prompts, and 44 ecosystem resources.
- `npm run check` — verify + TypeScript check + production build.
