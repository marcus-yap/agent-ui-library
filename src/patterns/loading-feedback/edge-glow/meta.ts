import { CHARLES_UNEMPLOYED_10_HIGH_CRAFT_TRANSITIONS } from '../../sources';
import type { CatalogItem } from '../../../types/catalog';

export const meta: CatalogItem = {
  id: 'edge-glow',
  title: 'Edge glow',
  category: 'loading-feedback',
  renderMode: 'css',
  origin: 'tiktok',
  summary: 'A rotating luminous aura hugs the perimeter of a frame while AI processing or voice capture is active.',
  whenToUse: 'AI generation panes, active dictation, and focused async processing states.',
  prompt: 'Add a subtle rotating edge-glow aura around this container while processing: mask a conic-gradient inside a 2px border with a soft inner fade.',
  timingSpec: '3.6s linear infinite while active',
  interactionHint: 'Toggle active state',
  dos: [
    'Show edge glow only while active work is running, then fade out cleanly.',
    'Keep the inner content surface calm and solid.',
  ],
  donts: [
    'Do not leave glowing frames active on idle cards.',
    'Do not reduce inner text contrast with wide bright bloom.',
  ],
  codeSnippet: `.edge-frame { position: relative; border-radius: 16px; padding: 2px; overflow: hidden; }
.edge-aura {
  position: absolute; inset: -60%;
  background: conic-gradient(from 0deg, transparent 50%, #f59e0b 70%, #2563eb 88%, transparent);
  animation: spin 3.6s linear infinite;
}
@media (prefers-reduced-motion: reduce) {
  .edge-aura { animation: none; opacity: 0.55; }
}`,
  tags: ['ai', 'glow', 'loading', 'status'],
  source: CHARLES_UNEMPLOYED_10_HIGH_CRAFT_TRANSITIONS,
};
