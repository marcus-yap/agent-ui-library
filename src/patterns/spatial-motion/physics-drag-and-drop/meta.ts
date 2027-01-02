import { CHARLES_UNEMPLOYED_10_INSANE_TRANSITIONS } from '../../sources';
import type { CatalogItem } from '../../../types/catalog';

export const meta: CatalogItem = {
  id: 'physics-drag-and-drop',
  title: 'Physics drag and drop',
  category: 'spatial-motion',
  renderMode: 'css',
  origin: 'tiktok',
  summary: 'A dragged card leans dynamically based on horizontal pointer velocity before snapping into the drop zone.',
  whenToUse: 'Kanban boards, photo uploads, inbox triage, and deck interactions.',
  prompt: 'Add velocity-based tilt to this draggable card: compute pointer vx = dx / dt, map to rotate(clamp(vx * 8, -14, 14)deg), and highlight the drop target on overlap.',
  timingSpec: 'Drag: 0ms lag · Release: 280ms spring settle',
  interactionHint: 'Drag card · compare Flat',
  touchHint: 'Drag the card across, or tap it',
  dos: [
    'Smooth or clamp rotation between -14deg and +14deg.',
    'Always capture the pointer with setPointerCapture for reliable dragging.',
  ],
  donts: [
    'Do not spin cards wildly on fast flicks.',
    'Do not skip keyboard or click-to-move alternatives in real apps.',
  ],
  codeSnippet: `const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const tilt = reduce ? 0 : Math.max(-14, Math.min(14, velocityX * 8));
card.style.transform = \`translate(\${x}px, \${y}px) rotate(\${tilt}deg) scale(\${reduce ? 1 : 1.03})\`;`,
  tags: ['drag', 'physics', 'tilt', 'velocity'],
  source: CHARLES_UNEMPLOYED_10_INSANE_TRANSITIONS,
};
