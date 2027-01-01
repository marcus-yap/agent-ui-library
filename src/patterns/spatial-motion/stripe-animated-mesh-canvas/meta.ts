import type { CatalogItem } from '../../../types/catalog';

export const meta: CatalogItem = {
  id: 'stripe-animated-mesh-canvas',
  title: 'Stripe organic flowing mesh canvas',
  category: 'spatial-motion',
  renderMode: 'canvas',
  origin: 'curated',
  summary: 'Renders a calm, low-frequency multi-point gradient mesh on a single 2D canvas loop with smooth sinusoidal drift and pause support.',
  whenToUse: 'Hero backdrops, brand launch headers, and atmospheric showcase sections needing living color without DOM bloat.',
  prompt: 'Render a subtle flowing multi-point gradient mesh on a single <canvas> element: animate 4 radial gradients drifting on gentle low-frequency sine/cosine orbits (0.45–0.7 rad/s), keep text contrast >= 4.5:1 on top, expose Play/Pause, cancel requestAnimationFrame on unmount, and freeze to one crisp frame under prefers-reduced-motion: reduce.',
  timingSpec: '60fps canvas · sinusoidal drift · pausable',
  interactionHint: 'Pause / resume fluid mesh',
  dos: [
    'Provide a clean Pause toggle and honor prefers-reduced-motion.',
    'Cancel requestAnimationFrame on unmount and keep canvas resolution modest for battery life.',
  ],
  donts: [
    'Do not stack dozens of blurred CSS divs with filter: blur(120px) on mobile GPUs.',
    'Do not run high-contrast flickering backgrounds behind dense copy.',
  ],
  codeSnippet: `const x = (b.cx + Math.sin(t * b.speed) * b.rx) * w;
const y = (b.cy + Math.cos(t * b.speed * 0.9) * b.ry) * h;
const g = ctx.createRadialGradient(x, y, 0, x, y, r);`,
  tags: ['stripe', 'mesh', 'canvas', 'gradient', 'hero', 'fluid', 'ambient'],
};
