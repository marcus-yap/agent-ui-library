# CLAUDE.md

Read [AGENTS.md](AGENTS.md) first for repository routing, timing defaults, and verification commands.

## Skill Packs

Load only the skill that matches your task:

- **Web motion & micro-interactions:** [skills/ui-craft-motion/SKILL.md](skills/ui-craft-motion/SKILL.md)
- **Mobile (iOS/Android) & Desktop (macOS/Windows) craft:** [skills/ui-mobile-desktop/SKILL.md](skills/ui-mobile-desktop/SKILL.md)
- **Product polish & UX engineering:** [skills/ui-product-polish/SKILL.md](skills/ui-product-polish/SKILL.md)
- **Anti-slop audit, `DESIGN.md` gate & ASD-STE100 copy:** [skills/ui-unslop/SKILL.md](skills/ui-unslop/SKILL.md)
- **Agent prompt playbook & prompt anti-patterns:** [skills/agent-prompts/SKILL.md](skills/agent-prompts/SKILL.md)

## Machine-Readable Files

- [llms.txt](llms.txt) · [llms-full.txt](llms-full.txt) · [catalog.json](catalog.json) · [prompts.json](prompts.json) · [ecosystem.json](ecosystem.json) · [ECOSYSTEM.md](ECOSYSTEM.md)

## Editing Rule

After adding or updating patterns, prompts, or ecosystem entries, run:
`npm run generate:docs && npm run check`
