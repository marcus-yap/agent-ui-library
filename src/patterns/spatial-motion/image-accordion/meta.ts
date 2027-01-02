import { CHARLES_UNEMPLOYED_10_HIGH_CRAFT_UI_EFFECTS } from '../../sources';
import type { CatalogItem } from '../../../types/catalog';

export const meta: CatalogItem = {
  id: 'image-accordion',
  title: 'Image accordion',
  category: 'spatial-motion',
  renderMode: 'css',
  origin: 'tiktok',
  summary: 'A horizontal row of vertical media strips smoothly expands the hovered or focused panel while neighbors compress into narrow preview slices.',
  whenToUse: 'Editorial lookbooks, portfolio showcases, product colorways, and compact feature galleries.',
  prompt: 'Build a horizontal image accordion: render 4–5 vertical <button aria-expanded> panels inside a flex row. Grow the active panel to flex-grow: 3.4 while siblings compress to flex-grow: 0.85, transitioning strictly flex-grow over 360ms cubic-bezier(0.22, 1, 0.36, 1). Support pointer hover, keyboard focus, and click activation; show compact numeric indexes on collapsed strips and reveal captions over an eased bottom dark scrim on the active strip. Disable transitions under prefers-reduced-motion: reduce.',
  timingSpec: '360ms cubic-bezier(0.22, 1, 0.36, 1) · flex-grow',
  interactionHint: 'Hover or tap strip · compare Snap',
  touchHint: 'Slide across the strips',
  dos: [
    'Use real <button> elements with aria-expanded so keyboard users can step across strips cleanly.',
    'Fade captions in over a smooth dark bottom scrim only on the active expanded strip.',
  ],
  donts: [
    'Do not compress inactive strips so narrow that users lose track of clickable targets.',
    'Do not put critical navigation or dense paragraphs inside collapsing media slices.',
  ],
  codeSnippet: `.accordion-strip {
  flex: 0.85 1 0%; min-width: 28px; overflow: hidden; border-radius: 10px;
  transition: flex-grow 360ms cubic-bezier(0.22, 1, 0.36, 1);
}
.accordion-strip[aria-expanded="true"] { flex-grow: 3.4; }
.accordion-scrim { background: linear-gradient(to top, rgba(0,0,0,0.72), rgba(0,0,0,0.18) 52%, transparent); }
@media (prefers-reduced-motion: reduce) { .accordion-strip { transition: none; } }`,
  tags: ['accordion', 'gallery', 'media', 'flex', 'hover', 'showcase', 'editorial'],
  source: CHARLES_UNEMPLOYED_10_HIGH_CRAFT_UI_EFFECTS,
};
