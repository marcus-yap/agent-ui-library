import { CHARLES_UNEMPLOYED_10_PREMIUM_UI_ANIMATIONS } from '../../sources';
import type { CatalogItem } from '../../../types/catalog';

export const meta: CatalogItem = {
  id: 'gravity-dissolve',
  title: 'Gravity dissolve',
  category: 'spatial-motion',
  renderMode: 'canvas',
  origin: 'tiktok',
  summary: 'Deleting a photo samples its canvas pixels into particles that fall away under gravity.',
  whenToUse: 'Playful delete actions, creative media apps, and signature product moments.',
  prompt: 'Build a canvas gravity-dissolve effect: sample the rendered image into a grid of colored particles and integrate downward velocity + gravity (vy += g * dt) with alpha fade.',
  timingSpec: 'rAF canvas loop · ~900ms fall + Restore button',
  interactionHint: 'Click Delete (×)',
  dos: [
    'Use coarse pixel blocks (4-6px) so particle count stays fast at 60fps.',
    'Provide an immediate Undo or Restore path.',
  ],
  donts: [
    'Do not run particle physics over critical financial delete flows.',
    'Do not leak requestAnimationFrame loops after unmount.',
  ],
  codeSnippet: `for (const p of particles) {
  p.vy += 0.42;        // gravity acceleration
  p.x += p.vx;
  p.y += p.vy;
  p.alpha -= 0.018;
}`,
  tags: ['canvas', 'particles', 'gravity', 'delete'],
  source: CHARLES_UNEMPLOYED_10_PREMIUM_UI_ANIMATIONS,
  platforms: ['web', 'mobile'],
  useCases: ['mobile-app', 'ai-app'],
  whyItWorks:
    'Sampling the rendered pixels into particles turns a destructive delete into a memorable signature moment. Because it runs in a single `<canvas>` loop, 600+ particles animate smoothly at 60fps without bloating the DOM.',
  implementationGuide:
    'Draw the target image onto an offscreen `<canvas>`, sample RGBA blocks every 4–6px via `getImageData()`, integrate `vy += gravity` per frame, fade alpha, and always cancel `requestAnimationFrame` on unmount. Always pair with Restore/Undo.',
  realWorldExamples: ['Telegram delete message dust', 'Apple Photos concepts', 'iOS app removal concepts'],
};
