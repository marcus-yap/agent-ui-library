import { CHARLES_UNEMPLOYED_20_AI_DESIGN_SLOP_INDICATORS } from '../../sources';
import type { CatalogItem } from '../../../types/catalog';

export const meta: CatalogItem = {
  id: 'slop-excessive-mono-fonts',
  title: 'Excessive mono fonts',
  category: 'anti-patterns',
  renderMode: 'css',
  origin: 'tiktok',
  summary: 'Setting labels, navigation, and paragraphs in monospace hurts readability and mimics generic dev-tool templates.',
  whenToUse: 'Reserve monospace strictly for code snippets, shortcuts, hashes, and CLI flags.',
  prompt: 'Switch body copy, headings, and UI labels back to the sans-serif UI font. Keep monospace strictly for code, shortcuts, and tokens.',
  timingSpec: 'Anti-pattern · toggle Slop / Crafted',
  interactionHint: 'Toggle Slop vs Crafted',
  dos: ['Use tabular-nums on sans-serif figures instead of switching to mono.'],
  donts: ['Do not render entire marketing pages in JetBrains Mono.'],
  codeSnippet: `body { font-family: 'Inter', system-ui, sans-serif; }
code, pre, kbd { font-family: 'JetBrains Mono', monospace; }`,
  tags: ['anti-pattern', 'slop', 'typography', 'monospace'],
  source: CHARLES_UNEMPLOYED_20_AI_DESIGN_SLOP_INDICATORS,
};
