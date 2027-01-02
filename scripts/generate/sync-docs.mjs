import {
  items,
  foundations,
  prompts,
  ecosystem,
  dictionary,
  websites,
  industries,
  sounds,
  styleKits,
  layoutBlueprints,
  fontPairings,
  canvasItems,
  cssCount,
  categories,
  SKILLS,
} from './data.mjs';
import { syncMarkedBlock } from './io.mjs';
import { SITE_URL } from './config.mjs';

/** The index at the end of each skill, so that every pattern, chapter, and prompt can be found from one. */
function skillIndex({ name, path }) {
  if (name === 'agent-prompts') return prompts.map((p) => `- \`${p.id}\`: ${p.title}. ${p.summary}`).join('\n');
  if (name === 'ui-design-foundations') return foundations.map((f) => `- [${f.title}](${SITE_URL}/hig/${f.id}.md)`).join('\n');
  return categories
    .filter((category) => category.skillPath === path)
    .map(({ id, title }) => `- **${title}:** ${items.filter((item) => item.category === id).map((item) => `\`${item.id}\``).join(', ')}`)
    .join('\n');
}

/** Sync the counts in README.md and AGENTS.md, and the indexes in skills/, from the live source datasets. */
export function syncDocs() {
  for (const skill of SKILLS) syncMarkedBlock(skill.path, 'INDEX', skillIndex(skill));

  syncMarkedBlock(
    'README.md',
    'WHATS_INSIDE',
    [
      `- **${items.length} live UI patterns** (${cssCount} CSS/DOM + ${canvasItems.length} \`<canvas>\` islands) across Web, Mobile (iOS & Android), and Desktop (macOS & Windows), each with timing specs, accessibility notes, Do/Avoid rules, and code snippets.`,
      `- **${dictionary.length} interactive UI/UX dictionary terms** translating vague prompts (like *"make it pop"*) into precise visual Bad/Good toggles and copy-ready agent specs.`,
      `- **${sounds.length} procedural Web Audio UI sounds** — micro-clicks, pops, ticks, chimes, and audio anti-patterns synthesized live in the browser with haptic pairing guidance.`,
      `- **${styleKits.length} brand style kits** with distinct visual scenes and OKLCH palette ladders, **${fontPairings.length} font pairings** (including 4 Apple SF / SwiftUI pairings), and **${layoutBlueprints.length} layout blueprints**.`,
      `- **${foundations.length} Guidelines & HIG chapters** covering Apple HIG & Liquid Glass, Material Design 3 Expressive, Microsoft Fluent 2, Vercel Web Interface Guidelines, Emil Kowalski's motion laws, OKLCH dark-mode luminance ladders, typography math, WCAG 2.2 AA, keyboard and touch, Gestalt principles, responsive layout, forms, tables, AI interfaces, and the production CSS baseline.`,
      `- **${prompts.length} self-contained frontend & design prompts** that copy cleanly with zero broken local file paths (ASD-STE100 plain technical English, DESIGN.md brief gate, 3-step unslop workflow, modern CSS audit, and HIG/WCAG/Vercel reviews).`,
      `- **${websites.length} curated exemplar websites** with structured craft tear-downs, clickable notable pattern tags, and original style prompts.`,
      `- **${industries.length} industry templates** (food, beauty and health, hotels and travel, stores, professionals, trades, products, tech, and education), each with a live preview in three to six looks (such as Minimalist, Vintage, or Sleek premium), plus colors, fonts, sample copy, page sections, and what that business needs.`,
      `- **${ecosystem.length} ecosystem resources** covering copy-paste component libraries, agent skills, motion guides, platform HIGs, and inspiration archives.`,
    ].join('\n'),
  );

  syncMarkedBlock(
    'AGENTS.md',
    'CANVAS_ISLANDS',
    `2. **Targeted \`<canvas>\` islands (${canvasItems.length} demos):** Only for pixel/particle/mesh/curve effects DOM handles poorly (${canvasItems.map((i) => `\`${i.id}\``).join(', ')}).`,
  );

  syncMarkedBlock(
    'AGENTS.md',
    'VERIFY_TOTALS',
    `- \`npm run verify:catalog\` — verifies 1-to-1 match for all ${items.length} patterns, ${dictionary.length} dictionary terms, ${sounds.length} sounds, ${styleKits.length} style kits, ${fontPairings.length} fonts, ${layoutBlueprints.length} blueprints, ${foundations.length} guidelines, ${prompts.length} self-contained prompts, ${websites.length} websites, ${industries.length} industry templates, and ${ecosystem.length} ecosystem resources.`,
  );
}
