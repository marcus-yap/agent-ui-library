import type { CatalogItem } from '../../../types/catalog';

export const meta: CatalogItem = {
  id: 'apple-sticky-scroll-scrub',
  title: 'Apple sticky product scroll scrub',
  category: 'spatial-motion',
  renderMode: 'css',
  origin: 'curated',
  summary: 'Pins a visual stage while scroll progress continuously drives 3D tilt settle, scale, and sequential callouts — reversing smoothly when scrolling back up.',
  whenToUse: 'Hardware showcases, flagship product stories, and multi-beat feature explainers.',
  prompt: 'Implement an Apple sticky scroll-scrubbed stage: place a sticky viewport container inside a tall scroll wrapper (e.g. 260vh), compute normalized progress (0..1) via scrollTop/(scrollHeight-clientHeight) (or CSS view-timeline), and map it reversibly to transform: perspective(900px) rotateX((1-p)*22deg) scale(0.86+p*0.14) plus 3 sequential opacity callouts. Clamp to static layout under prefers-reduced-motion: reduce.',
  timingSpec: 'Scroll-linked 0 → 1 · reversible scrub',
  interactionHint: 'Scroll inside preview frame',
  dos: [
    'Animate only GPU compositor properties (transform, opacity).',
    'Make progress strictly reversible when scrolling up or jumping with the scrollbar.',
    'Mark nested demo scrollers isolated and disable scrubbing under prefers-reduced-motion.',
  ],
  donts: [
    'Do not trigger one-shot intersection animations when the design calls for continuous scrubbing.',
    'Do not animate blur or box-shadow every scroll frame on mobile devices.',
  ],
  codeSnippet: `const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const p = reduce ? 1 : Math.min(1, Math.max(0, el.scrollTop / (el.scrollHeight - el.clientHeight)));
stage.style.transform = \`perspective(900px) rotateX(\${(1 - p) * 22}deg) scale(\${0.86 + p * 0.14})\`;`,
  tags: ['apple', 'scroll', 'scrub', 'sticky', 'parallax', '3d', 'landing'],
};
