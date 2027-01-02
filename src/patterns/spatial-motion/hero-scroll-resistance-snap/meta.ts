import type { CatalogItem } from '../../../types/catalog';

export const meta: CatalogItem = {
  id: 'hero-scroll-resistance-snap',
  title: 'Hero scroll-resistance chapter snap',
  category: 'spatial-motion',
  renderMode: 'css',
  origin: 'curated',
  summary: 'Holds a full-viewport hero under light damped resistance on the first scroll nudge, springs back if stopped early, and snaps cleanly into the workspace chapter once the threshold is crossed.',
  whenToUse: 'Apple-style product launch pages, portfolio cover screens, or flagship libraries separating an overview hero from dense workspace tabs.',
  prompt: 'Implement a chapter-boundary scroll-resistance snap between the full-viewport hero (100dvh - header) and the main tabs section: accumulate wheel delta up to ~135px (clamping per tick to 75px) or ~110px of finger movement to apply damped hero scale/translate resistance and a hairline progress fill. Spring back after ~200ms if released early, but remember the push for 4s so the second step of a slow mouse wheel always gets through, and let one quick touch flick pass. Once crossed, smoothly scroll to the sticky tab bar and ignore the rest of that wheel momentum. Write the pull to a CSS variable, not to framework state. Never hold keys, buttons, or the scrollbar. Turn it off for inner scrollable elements, overlays, pinch zoom, a hero taller than the screen, and prefers-reduced-motion: reduce.',
  timingSpec: '135px wheel · 110px touch · 200ms rebound · smooth chapter snap',
  interactionHint: 'Scroll or drag inside frame',
  touchHint: 'Drag up inside the frame',
  dos: [
    'Clamp per-tick wheel delta so one gentle trackpad flick fills resistance smoothly.',
    'Exclude overlays, inputs, and nested scrollable containers from interception.',
    'Add a short momentum guard when scrolling back up from deep inside the workspace.',
    'Remember a push after the spring-back, so a slow mouse wheel is never held twice.',
    'Skip resistance for deep links, a hero taller than the screen, and prefers-reduced-motion: reduce.',
  ],
  donts: [
    'Do not hijack scrolling globally inside dense lists, docs, or modals.',
    'Do not store the pull in React state. It renders the page on every wheel event.',
    'Do not force fixed height overflow: hidden if mobile cards need room to grow.',
    'Do not trap keyboard users or remove click-to-jump buttons.',
  ],
  codeSnippet: `// { passive: false } only while the page is at the edge
function onWheel(e) {
  if (reduceMotion.matches || scrollY > 6 || e.deltaY <= 0) return;
  e.preventDefault();
  if (e.timeStamp - pushedAt > 4000) pushed = 0; // a slow wheel still gets through
  pushedAt = e.timeStamp;
  pushed += Math.min(75, e.deltaY);
  if (pushed >= 135) return glideTo(tabsTop); // then ignore the leftover momentum
  hero.style.setProperty('--pull', pushed / 135);
  hero.dataset.pull = '';
  clearTimeout(timer);
  timer = setTimeout(() => delete hero.dataset.pull, 200); // CSS springs it back
}
/* [data-pull] .hero {
  transform: translateY(calc(var(--pull) * -22px)) scale(calc(1 - var(--pull) * 0.024));
} */`,
  tags: ['scroll', 'snap', 'hero', 'resistance', 'apple', 'chapter', 'landing'],
  platforms: ['web', 'desktop', 'mobile'],
  whyItWorks:
    'Damped boundary resistance absorbs accidental micro-scrolls while making intentional transitions feel weighted and physical, like turning a heavy chapter page rather than jittering halfway past a hero.',
  implementationGuide:
    'Web: Listen to wheel and touchmove with `{ passive: false }` only near the chapter boundary, and remove both listeners further down. Hold at `scrollY <= 6` pushing down, or at the top of the workspace pushing up. Stop a fast upward scroll at the top of the workspace, so it does not run on into the hero. Clamp delta per tick, drive a compositor transform (`translateY` + `scale`) from a CSS variable, rebound after ~200ms idle, and bypass completely under `prefers-reduced-motion: reduce`.',
  accessibilityNotes:
    'Keep direct jump buttons (card links and "Scroll to explore"), never trap keyboard PageDown/Space/Arrow keys, and use instant scroll under `prefers-reduced-motion: reduce`.',
  realWorldExamples: ['Apple Product Pages', 'ui.md', 'Stripe Sessions'],
};
