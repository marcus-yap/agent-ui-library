import { SOFTGIRLNOCODE_ASD_STE100_AI_WRITING } from '../../sources';
import type { CatalogItem } from '../../../types/catalog';

export const meta: CatalogItem = {
  id: 'slop-generic-ai-buzzwords',
  title: 'Buzzwords, filler & choppy titles',
  category: 'anti-patterns',
  renderMode: 'css',
  origin: 'tiktok',
  summary: 'Hollow slogans ("Supercharge your workflow"), redundant subtitles, and punch-period titles ("Fast. Smart. Easy.") say zero concrete facts.',
  whenToUse: 'Apply ASD-STE100 Simplified Technical English: one direct sentence adding one concrete fact.',
  prompt: 'Rewrite hollow buzzwords ("supercharge", "unlock", "effortless"), redundant filler subtitles, em-dash slogan chains, and choppy period titles into plain ASD-STE100 English naming the exact input, action, and output.',
  timingSpec: 'Anti-pattern · toggle Slop / Crafted',
  interactionHint: 'Toggle Slop vs Crafted',
  dos: ['Name the exact input, action, and output in 15 words or fewer.'],
  donts: ['Do not write "Easily export CSV", "Fast. Smart. Effortless.", or "Less work, more control."'],
  codeSnippet: `/* Slop:    "Less work, more control. Supercharge your inbox." */
/* Crafted: "Sort emails into receipts, failed payments, and drafts." */`,
  tags: ['anti-pattern', 'slop', 'copy', 'brevity', 'headings', 'ste100'],
  source: SOFTGIRLNOCODE_ASD_STE100_AI_WRITING,
};
