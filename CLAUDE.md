# CLAUDE.md

Read [AGENTS.md](AGENTS.md) first for repository routing, timing defaults, and commands.

## Skill Files

Load only the skill that matches your task:

- **Motion & micro-interactions:** [skills/ui-craft-motion/SKILL.md](skills/ui-craft-motion/SKILL.md)
- **Product polish & UX engineering:** [skills/ui-product-polish/SKILL.md](skills/ui-product-polish/SKILL.md)
- **Anti-slop audit & ASD-STE100 copy:** [skills/ui-unslop/SKILL.md](skills/ui-unslop/SKILL.md)

## Machine-Readable Indexes

- Compact index: [llms.txt](llms.txt)
- Full prompts + snippets: [llms-full.txt](llms-full.txt)
- Structured JSON: [catalog.json](catalog.json)

## Rules When Editing This Repo

- Source of truth for pattern metadata lives in `src/data/items/*.ts`.
- Live demos live in `src/demos/*.tsx` (plus 4 `<canvas>` islands under `src/demos/canvas/`).
- After adding or modifying any pattern, run `npm run generate:docs && npm run check`.
