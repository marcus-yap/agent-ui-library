# CLAUDE.md — ui.md

Read [AGENTS.md](AGENTS.md) first for repository routing, timing defaults, and verification commands.

- **Live Site:** https://uimd.dev/
- **API & Developer Portal:** https://uimd.dev/developers
- **CLI (`uimd`):** https://uimd.dev/cli
- **OpenAPI 3.1.0 Spec:** https://uimd.dev/openapi.json

## Skill Packs

Load only the skill that matches your task:

- **Design Foundations, HIGs (Apple/M3/Fluent), Vercel Guidelines, OKLCH & WCAG 2.2 AA:** [skills/ui-design-foundations/SKILL.md](skills/ui-design-foundations/SKILL.md)
- **Web motion & micro-interactions:** [skills/ui-craft-motion/SKILL.md](skills/ui-craft-motion/SKILL.md)
- **Mobile (iOS/Android) & Desktop (macOS/Windows) craft:** [skills/ui-mobile-desktop/SKILL.md](skills/ui-mobile-desktop/SKILL.md)
- **Product polish & UX engineering:** [skills/ui-product-polish/SKILL.md](skills/ui-product-polish/SKILL.md)
- **Anti-slop audit, `DESIGN.md` gate & ASD-STE100 copy:** [skills/ui-unslop/SKILL.md](skills/ui-unslop/SKILL.md)
- **Frontend & design prompt playbook:** [skills/agent-prompts/SKILL.md](skills/agent-prompts/SKILL.md)

## Machine-Readable Endpoints (served at root on uimd.dev)

- [/llms.txt](https://uimd.dev/llms.txt) · [/llms-full.txt](https://uimd.dev/llms-full.txt) · [/openapi.json](https://uimd.dev/openapi.json) · [/.well-known/api-catalog](https://uimd.dev/.well-known/api-catalog) · [/catalog.json](https://uimd.dev/catalog.json) · [/dictionary.json](https://uimd.dev/dictionary.json) · [/sounds.json](https://uimd.dev/sounds.json) · [/styles.json](https://uimd.dev/styles.json) · [/foundations.json](https://uimd.dev/foundations.json) · [/prompts.json](https://uimd.dev/prompts.json) · [/websites.json](https://uimd.dev/websites.json) · [/ecosystem.json](https://uimd.dev/ecosystem.json) · [/ECOSYSTEM.md](ECOSYSTEM.md) · [/.well-known/agent-skills/index.json](https://uimd.dev/.well-known/agent-skills/index.json)

## Editing Rule

After adding or updating patterns, sounds, styles, fonts, foundations, prompts, websites, or ecosystem entries, run:
`npm run generate:docs && npm run check`
