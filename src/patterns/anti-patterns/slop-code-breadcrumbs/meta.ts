import { CHARLES_UNEMPLOYED_20_AI_DESIGN_SLOP_INDICATORS } from '../../sources';
import type { CatalogItem } from '../../../types/catalog';

export const meta: CatalogItem = {
  id: 'slop-code-breadcrumbs',
  title: 'Decorative code breadcrumbs',
  category: 'anti-patterns',
  renderMode: 'css',
  origin: 'tiktok',
  summary: 'Pasting fake file paths like "src / core / engine.ts" on non-code cards mimics AI dev templates.',
  whenToUse: 'Show file paths only inside real editors, code diffs, or file explorers.',
  prompt: 'Remove decorative fake file-path breadcrumbs (such as "src / core / auth.ts") from marketing cards and non-code UI. Show real human headings and navigation breadcrumbs only where route hierarchy matters.',
  timingSpec: 'Anti-pattern · toggle Slop / Crafted',
  interactionHint: 'Toggle Slop vs Crafted',
  dos: ['Use real human titles and navigation breadcrumbs when hierarchy matters.'],
  donts: ['Do not add mock "~/app/workflow.yaml" headers to ordinary feature boxes.'],
  codeSnippet: `/* Use a real section title instead of fake path chrome */
<h3 className="text-sm font-semibold">Team sync</h3>`,
  tags: ['anti-pattern', 'slop', 'chrome', 'breadcrumbs'],
  source: CHARLES_UNEMPLOYED_20_AI_DESIGN_SLOP_INDICATORS,
};
