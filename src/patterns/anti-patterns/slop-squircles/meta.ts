import { CHARLES_UNEMPLOYED_20_AI_DESIGN_SLOP_INDICATORS } from '../../sources';
import type { CatalogItem } from '../../../types/catalog';

export const meta: CatalogItem = {
  id: 'slop-squircles',
  title: 'Overused squircles',
  category: 'anti-patterns',
  renderMode: 'css',
  origin: 'tiktok',
  summary: 'Wrapping every tiny icon, stat, and badge in chunky oversized rounded squares creates repetitive clutter.',
  whenToUse: 'Use clean unboxed icons in text rows and reserve rounded frames for main controls.',
  prompt: 'Remove redundant chunky squircle containers wrapped around small icons. Render icons cleanly alongside their label.',
  timingSpec: 'Anti-pattern · toggle Slop / Crafted',
  interactionHint: 'Toggle Slop vs Crafted',
  dos: ['Keep border-radius proportional to element size.'],
  donts: ['Do not box every 14px Lucide icon inside a 44px tinted squircle.'],
  codeSnippet: `/* Clean inline icon + label */
<div className="flex items-center gap-2"><Zap className="w-4 h-4" /><span>Fast sync</span></div>`,
  tags: ['anti-pattern', 'slop', 'icons', 'radius'],
  source: CHARLES_UNEMPLOYED_20_AI_DESIGN_SLOP_INDICATORS,
};
