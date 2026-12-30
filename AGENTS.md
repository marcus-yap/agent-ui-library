# AGENTS.md — Agent UI Library (v2)

Use this repository as a compact, cross-platform frontend reference for any AI coding agent (Claude Code, Cursor, Codex, Antigravity, GitHub Copilot).

## Quick Routing

| Task | Load first |
|---|---|
| Web controls, hover states, transitions, drag physics, modals | `skills/ui-craft-motion/SKILL.md` |
| iOS, Android, macOS, Windows native-feel patterns & ergonomics | `skills/ui-mobile-desktop/SKILL.md` |
| Loading states, SWR, optimistic UI, ⌘K menus, hit slop, forms, typography | `skills/ui-product-polish/SKILL.md` |
| Visual review, removing AI-generated slop, `DESIGN.md` gate, UI copy | `skills/ui-unslop/SKILL.md` |
| Copy-ready prompts (ASD-STE100, root-bug-first, Boris Cherny rewrite, audits) | `skills/agent-prompts/SKILL.md` |
| Libraries, skills, platform HIGs & inspiration archives | `ECOSYSTEM.md` or `ecosystem.json` |
| Machine-readable pattern & prompt indexes | `catalog.json`, `prompts.json`, `llms.txt` |
| Complete verbose reference (single file) | `llms-full.txt` |

## Default Rendering Strategy

1. **Live HTML/CSS + minimal JS (~97% of UI):** Default choice. Accessible, crisp at any DPI, and directly reusable.
2. **Targeted `<canvas>` islands (4 demos):** Only for pixel/particle effects DOM handles poorly (`gravity-dissolve`, `dot-field-reveal`, `blurhash-placeholders`, `slop-dithering`).
3. **Avoid video/GIF specs:** Keep UI references interactive and code-readable.

## Core Defaults

- Default to `ease-out` (`cubic-bezier(0.16, 1, 0.3, 1)`) for entrances; exits ~40% faster (`ease-in`, 120–150ms).
- Reserve `linear` timing for spinners, timers, progress bars, and continuous color cycles.
- Animate `transform`, `opacity`, and `clip-path` only; honor `@media (prefers-reduced-motion: reduce)`.
- Use `font-variant-numeric: tabular-nums`, `text-wrap: balance` (headings), `text-wrap: pretty` (body), and `scrollbar-gutter: stable`.
- Write UI instructions in **ASD-STE100 Simplified Technical English**.
- Before heavy optimization, benchmark baseline and check for a 2-line root bug first.

## Repo Commands

- `npm run generate:docs` — regenerates `catalog.json`, `prompts.json`, `ecosystem.json`, `llms.txt`, and `llms-full.txt`.
- `npm run verify:catalog` — verifies 1-to-1 match for all 141 patterns, 21 prompts, and 28 ecosystem resources.
- `npm run check` — verify + TypeScript check + production build.
