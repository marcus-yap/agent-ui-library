import { CHARLES_UNEMPLOYED_10_INSANE_TRANSITIONS } from '../../sources';
import type { CatalogItem } from '../../../types/catalog';

export const meta: CatalogItem = {
  id: 'dot-field-reveal',
  title: 'Dot field reveal',
  category: 'loading-feedback',
  renderMode: 'canvas',
  origin: 'tiktok',
  summary: 'A canvas grid of asynchronously blinking dots acts as a calm placeholder before dissolving into the photo.',
  whenToUse: 'AI image generation slots and high-resolution media previews.',
  prompt: 'Render a canvas dot-field reveal placeholder: twinkle a grid of subtle dots asynchronously using sine waves, then crossfade cleanly into the loaded image.',
  timingSpec: 'rAF dot twinkling · 420ms reveal fade',
  interactionHint: 'Click Reveal / Replay',
  dos: [
    'Give each dot a random phase offset so the field feels organic.',
    'Keep dot contrast restrained (neutral muted tones).',
  ],
  donts: [
    'Do not spawn hundreds of DOM divs instead of one canvas element.',
    'Do not block clicking or scrolling while dots animate.',
  ],
  codeSnippet: `const alpha = 0.14 + 0.7 * (0.5 + 0.5 * Math.sin(t * dot.speed + dot.phase));
ctx.fillStyle = \`rgba(161, 161, 170, \${alpha})\`;`,
  tags: ['canvas', 'dots', 'placeholder', 'media'],
  source: CHARLES_UNEMPLOYED_10_INSANE_TRANSITIONS,
};
