import type { CategoryMeta } from '../types/catalog';

export const CATEGORIES: CategoryMeta[] = [
  {
    id: 'micro-interactions',
    title: 'Micro-Interactions & Tactile Controls',
    shortTitle: 'Controls',
    description: 'Toggles, buttons, checkboxes, sliders, and icons that give clear physical feedback.',
    skillPath: 'skills/ui-craft-motion/SKILL.md',
  },
  {
    id: 'spatial-motion',
    title: 'Spatial Motion, Transitions & Physics',
    shortTitle: 'Motion',
    description: 'Arc trajectories, drag tilt, reorder gaps, modals, view transitions, and easing guides.',
    skillPath: 'skills/ui-craft-motion/SKILL.md',
  },
  {
    id: 'loading-feedback',
    title: 'Loading, Perceived Performance & Feedback',
    shortTitle: 'Loading',
    description: 'Skeletons, BlurHash, optimistic updates, SWR, prefetching, and undo flows that keep apps fast.',
    skillPath: 'skills/ui-product-polish/SKILL.md',
  },
  {
    id: 'navigation-ergonomics',
    title: 'Navigation, Menus & Ergonomics',
    shortTitle: 'Navigation',
    description: 'Command menus, safe triangles, hit slop, roving tabindex, and layout-shift-free scroll rules.',
    skillPath: 'skills/ui-product-polish/SKILL.md',
  },
  {
    id: 'typography-forms',
    title: 'Typography, Forms & Surface Details',
    shortTitle: 'Type & Forms',
    description: 'Tabular numerals, balanced headlines, concentric radii, OTP autofill, idempotency, and STE copy.',
    skillPath: 'skills/ui-product-polish/SKILL.md',
  },
  {
    id: 'anti-patterns',
    title: 'AI Design Slop Anti-Patterns',
    shortTitle: 'Anti-Patterns',
    description: 'Side-by-side Slop vs. Crafted comparisons for the most common AI-generated frontend clichés.',
    skillPath: 'skills/ui-unslop/SKILL.md',
  },
];

export const CATEGORY_MAP = Object.fromEntries(
  CATEGORIES.map((category) => [category.id, category]),
) as Record<(typeof CATEGORIES)[number]['id'], CategoryMeta>;
