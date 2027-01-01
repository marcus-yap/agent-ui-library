import { CHARLES_UNEMPLOYED_10_PREMIUM_UI_ANIMATIONS } from '../../sources';
import type { CatalogItem } from '../../../types/catalog';

export const meta: CatalogItem = {
  id: 'magnetic-slider',
  title: 'Magnetic slider',
  category: 'micro-interactions',
  renderMode: 'css',
  origin: 'tiktok',
  summary: 'Drag freely across the track; releasing snaps the thumb smoothly to the closest discrete stop.',
  whenToUse: 'Step controls such as playback speed, quality tiers, or reminder intervals.',
  prompt: 'Build a magnetic discrete slider with stops 1-5: allow smooth continuous dragging, then snap the thumb to the nearest stop with a spring curve on pointerup.',
  timingSpec: 'Snap: 260ms · cubic-bezier(0.34, 1.4, 0.64, 1)',
  interactionHint: 'Drag track or click stop',
  dos: [
    'Disable transition while dragging so the thumb tracks the pointer at 0ms.',
    'Enable the snap transition only on release or keyboard step change.',
  ],
  donts: [
    'Do not trap keyboard users; support Left/Right arrow keys.',
    'Do not snap silently without showing the numeric label.',
  ],
  codeSnippet: `const snap = Math.round(rawRatio * (steps - 1)) / (steps - 1);
thumb.style.transition = dragging ? 'none' : 'left 260ms cubic-bezier(0.34, 1.4, 0.64, 1)';
thumb.style.left = \`\${snap * 100}%\`;`,
  tags: ['slider', 'snap', 'drag', 'discrete'],
  source: CHARLES_UNEMPLOYED_10_PREMIUM_UI_ANIMATIONS,
};
