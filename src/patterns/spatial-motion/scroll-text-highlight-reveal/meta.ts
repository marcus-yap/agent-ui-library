import type { CatalogItem } from '../../../types/catalog';

export const meta: CatalogItem = {
  id: 'scroll-text-highlight-reveal',
  title: 'Scroll-linked word highlight reveal',
  category: 'spatial-motion',
  renderMode: 'css',
  origin: 'curated',
  summary: 'Dims a manifesto sentence at low opacity and illuminates words sequentially from left to right as scroll progresses.',
  whenToUse: 'Editorial product theses, Apple AirPods/iPhone keynote sections, and narrative storytelling blocks.',
  prompt: 'Implement a scroll-linked word highlight reveal: split a concise statement (10–22 words) into spans and drive each word opacity from 0.2 -> 1.0 across its slice of normalized scroll progress (0..1) so scrolling forward lights words up and scrolling back dims them cleanly.',
  timingSpec: 'Scroll-linked 0 → 1 · word-by-word opacity',
  interactionHint: 'Scroll inside preview frame',
  dos: [
    'Keep paragraphs short (1–2 sentences) so users read comfortably while scrolling.',
    'Maintain readable dimmed contrast (>=0.2–0.32 opacity) and full opacity under reduced motion.',
  ],
  donts: [
    'Do not apply word-by-word dimming to dense documentation or body articles.',
    'Do not hijack wheel momentum to force sentence pacing.',
  ],
  codeSnippet: `const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
words.forEach((word, i) => {
  const active = reduce ? 1 : Math.min(1, Math.max(0, (progress - i / words.length) * words.length));
  word.style.opacity = String(0.2 + active * 0.8);
});`,
  tags: ['apple', 'scroll', 'scrub', 'typography', 'highlight', 'reveal', 'editorial'],
};
