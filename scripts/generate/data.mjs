import { data } from '../_loadData.mjs';
import { loadTs } from '../_loadTs.mjs';

export const {
  items,
  categories,
  promptCategories,
  ecosystemCategories,
  websiteCategories,
  soundCategories,
  dictionary,
  dictionaryCategories,
  ecosystem,
  fontPairings,
  foundations,
  prompts,
  sounds,
  soundPrinciples,
  styleKits,
  layoutBlueprints,
  websites,
  industries,
  industrySectors,
} = data;

/** One self-contained prompt for each industry, built from its fields. */
export const { INDUSTRY_LOOKS: industryLooks } = await loadTs('src/data/industryLooks.ts');
export const { industryPrompt } = await loadTs('src/brand/industry.ts');

export const antiPatternCount = items.filter((i) => i.category === 'anti-patterns').length;
export const canvasItems = items.filter((i) => i.renderMode === 'canvas');
export const cssCount = items.length - canvasItems.length;

export const SKILLS = [
  {
    name: 'ui-design-foundations',
    path: 'skills/ui-design-foundations/SKILL.md',
    description: 'Apple HIG & Liquid Glass, Material 3 Expressive, Fluent 2, Vercel Guidelines, Emil Kowalski laws, OKLCH dark mode, accent polarity, motion vocab, typography math, WCAG 2.2 AA, keyboard and touch, Gestalt, responsive layout, forms, tables, and AI interfaces.',
  },
  {
    name: 'ui-craft-motion',
    path: 'skills/ui-craft-motion/SKILL.md',
    description: 'Web micro-interactions, easing curves, springs, and spatial motion patterns.',
  },
  {
    name: 'ui-mobile-desktop',
    path: 'skills/ui-mobile-desktop/SKILL.md',
    description: 'iOS, Android, macOS, and Windows native-feel patterns and ergonomics.',
  },
  {
    name: 'ui-product-polish',
    path: 'skills/ui-product-polish/SKILL.md',
    description: 'Perceived performance, SWR, optimistic UI, keyboard ergonomics, hit slop, typography, and forms.',
  },
  {
    name: 'ui-unslop',
    path: 'skills/ui-unslop/SKILL.md',
    description: `${antiPatternCount} AI design slop anti-patterns, DESIGN.md gate, 3-step unslop workflow, and ASD-STE100 copy.`,
  },
  {
    name: 'agent-prompts',
    path: 'skills/agent-prompts/SKILL.md',
    description: `${prompts.length} self-contained frontend & design prompts including ASD-STE100, DESIGN.md gate, 3-step unslop, modern CSS audit, and HIG/WCAG/Vercel audits.`,
  },
];
