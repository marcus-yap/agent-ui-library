import type { CatalogItem } from '../../../types/catalog';

export const meta: CatalogItem = {
  id: 'hero-scroll-resistance-snap',
  title: 'Hero scroll-resistance chapter snap',
  category: 'spatial-motion',
  renderMode: 'css',
  origin: 'curated',
  summary: 'Holds a full-viewport hero under light damped resistance on the first scroll nudge, springs back if stopped early, and snaps cleanly into the workspace chapter once the threshold is crossed.',
  whenToUse: 'Apple-style product launch pages, portfolio cover screens, or flagship libraries separating an overview hero from dense workspace tabs.',
  prompt: 'Implement a chapter-boundary scroll-resistance snap between the full-viewport hero (100dvh - header) and the main tabs section: accumulate wheel/touch delta up to ~135px (clamping per tick to 75px) to apply damped hero scale/translate resistance and a hairline progress fill. Rebound after ~200ms if released early; once crossed, smoothly scroll to the sticky tab bar. Guard inner scrollable elements, overlays, and prefers-reduced-motion: reduce.',
  timingSpec: '135px threshold · 200ms rebound · smooth chapter snap',
  interactionHint: 'Scroll or drag inside frame',
  touchHint: 'Drag up inside the frame',
  dos: [
    'Clamp per-tick wheel delta so one gentle trackpad flick fills resistance smoothly.',
    'Exclude overlays, inputs, and nested scrollable containers from interception.',
    'Add a short momentum guard when scrolling back up from deep inside the workspace.',
    'Skip resistance cleanly for deep links (?tab=...) and prefers-reduced-motion: reduce.',
  ],
  donts: [
    'Do not hijack scrolling globally inside dense lists, docs, or modals.',
    'Do not force fixed height overflow: hidden if mobile cards need room to grow.',
    'Do not trap keyboard users or remove click-to-jump buttons.',
  ],
  codeSnippet: `// Skip resistance under prefers-reduced-motion: reduce
const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const pull = reduce ? 1 : Math.min(1, accum / 135);
hero.style.transform = \`translateY(\${-pull * 22}px) scale(\${1 - pull * 0.024})\`;
if (pull >= 1) window.scrollTo({ top: tabsTop, behavior: reduce ? 'auto' : 'smooth' });`,
  tags: ['scroll', 'snap', 'hero', 'resistance', 'apple', 'chapter', 'landing'],
  platforms: ['web', 'desktop', 'mobile'],
  whyItWorks:
    'Damped boundary resistance absorbs accidental micro-scrolls while making intentional transitions feel weighted and physical, like turning a heavy chapter page rather than jittering halfway past a hero.',
  implementationGuide:
    'Web: Listen to wheel and touchmove with `{ passive: false }` only at chapter boundaries (`scrollY <= 6` pushing down, or top of workspace pushing up with a ~320ms momentum guard). Clamp delta per tick, drive a compositor transform (`translateY` + `scale`), rebound after ~200ms idle, and bypass completely under `prefers-reduced-motion: reduce`.',
  accessibilityNotes:
    'Keep direct jump buttons (card links and "Scroll to explore"), never trap keyboard PageDown/Space/Arrow keys, and use instant scroll under `prefers-reduced-motion: reduce`.',
  realWorldExamples: ['Apple Product Pages', 'ui.md', 'Stripe Sessions'],
};
