# AGENTS.md — Agent UI Library

Use this repository as a compact, practical frontend reference for any AI coding agent (Claude Code, Cursor, Codex, Antigravity, GitHub Copilot).

## Quick Routing

| Task | Load first |
|---|---|
| Buttons, toggles, hover states, transitions, drag physics, modals | `skills/ui-craft-motion/SKILL.md` |
| Loading states, SWR, optimistic UI, ⌘K menus, hit slop, forms, typography | `skills/ui-product-polish/SKILL.md` |
| Visual review, cleaning up generic AI-generated layouts, UI copy | `skills/ui-unslop/SKILL.md` |
| Search exact pattern IDs, prompt phrases, and CSS/JS snippets | `catalog.json` or `llms.txt` |
| Complete single-file prompt + snippet dump | `llms-full.txt` |

## Default Rendering Strategy

1. **Live HTML/CSS + minimal JS (~95% of UI):** Default choice. Accessible, sharp at any DPI, and directly reusable.
2. **Targeted `<canvas>` islands (~4%):** Use only for pixel/particle effects that DOM handles poorly (`gravity-dissolve`, `dot-field-reveal`, `blurhash-placeholders`, `slop-dithering`).
3. **Avoid video/GIF assets for UI specs:** Keep references interactive and code-readable.

## Core Frontend Defaults

- Default to `ease-out` (`cubic-bezier(0.16, 1, 0.3, 1)`) for entrances and state changes.
- Make exits ~40% faster than entrances (`ease-in`, 120–150ms).
- Reserve `linear` timing for spinners, timers, progress bars, and continuous hue cycles.
- Animate `transform` and `opacity` only; avoid animating `top`, `left`, or `max-height: 9999px`.
- Respect `@media (prefers-reduced-motion: reduce)` on every spatial transition.
- Apply `font-variant-numeric: tabular-nums` to dynamic counters, prices, and timers.
- Apply `text-wrap: balance` on short headings and `text-wrap: pretty` on body paragraphs.
- Keep UI instructions in **ASD-STE100 Simplified Technical English**: short, direct, active sentences.

## Working in This Repo

- `npm run verify:catalog` — confirms 1-to-1 match between `src/data/items/*.ts` and `DEMO_REGISTRY`.
- `npm run generate:docs` — regenerates `catalog.json`, `llms.txt`, and `llms-full.txt` from TypeScript data.
- `npm run check` — runs catalog verification, TypeScript typecheck, and Vite production build.
