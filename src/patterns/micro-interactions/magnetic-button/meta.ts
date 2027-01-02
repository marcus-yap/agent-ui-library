import { SARAEVUPLOADS_10_WEB_ANIMATIONS } from '../../sources';
import type { CatalogItem } from '../../../types/catalog';

export const meta: CatalogItem = {
  id: 'magnetic-button',
  title: 'Magnetic button',
  category: 'micro-interactions',
  renderMode: 'css',
  origin: 'tiktok',
  summary: 'The button shifts slightly toward the pointer on hover and springs back to center on leave.',
  whenToUse: 'Single high-value hero CTAs or floating action buttons on pointer devices.',
  prompt: 'Make this CTA a magnetic button: track pointer offset from center on pointermove, translate by 25% of that delta (clamped to 10px), and spring back on pointerleave.',
  timingSpec: 'Follow: 120ms · Release: 360ms cubic-bezier(0.34, 1.56, 0.64, 1)',
  interactionHint: 'Hover button · toggle Field',
  touchHint: 'Drag around the button',
  dos: [
    'Clamp maximum travel to 8-12px so the button stays easy to click.',
    'Disable magnetic tracking on coarse/touch pointers.',
  ],
  donts: [
    'Do not make every link or form button chase the cursor.',
    'Do not shift text faster than the container background.',
  ],
  codeSnippet: `const dx = (e.clientX - (rect.left + rect.width / 2)) * 0.25;
const dy = (e.clientY - (rect.top + rect.height / 2)) * 0.25;
el.style.transform = \`translate(\${clamp(dx, -10, 10)}px, \${clamp(dy, -10, 10)}px)\`;`,
  tags: ['button', 'pointer', 'magnet', 'cta'],
  source: SARAEVUPLOADS_10_WEB_ANIMATIONS,
};
