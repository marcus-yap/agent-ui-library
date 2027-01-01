import { MURPHMAXXING_20_UI_TIPS_FOR_CLAUDE } from '../../sources';
import type { CatalogItem } from '../../../types/catalog';

export const meta: CatalogItem = {
  id: 'hit-slop',
  title: 'Hit slop',
  category: 'navigation-ergonomics',
  renderMode: 'css',
  origin: 'tiktok',
  summary: 'Expands the clickable target of small 16px icons to 44x44px invisibly so taps never miss.',
  whenToUse: 'Close buttons, mini chevrons, inline clear icons, and mobile controls.',
  prompt: 'Preserve a crisp small icon visually while expanding its interactive hit area to at least 44x44px using an invisible ::after pseudo-element (inset: -12px).',
  timingSpec: 'Minimum 44×44px target (WCAG 2.5.8 / HIG)',
  interactionHint: 'Toggle hit-area overlay',
  dos: [
    'Ensure hit slop areas of adjacent buttons never overlap.',
    'Keep hit targets >= 44px on touch viewports.',
  ],
  donts: [
    'Do not force users to snipe a 12x12px SVG close button.',
    'Do not bloat the visual icon size just to hit 44px.',
  ],
  codeSnippet: `.icon-btn { position: relative; width: 20px; height: 20px; }
.icon-btn::after { content: ''; position: absolute; inset: -12px; }`,
  tags: ['touch', 'target', 'accessibility', 'mobile'],
  source: MURPHMAXXING_20_UI_TIPS_FOR_CLAUDE,
};
