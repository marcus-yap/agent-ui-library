import type { CatalogItem } from '../../../types/catalog';

export const meta: CatalogItem = {
  id: 'optical-cap-height-trim',
  title: 'Optical label centering (text-box-trim)',
  category: 'typography-forms',
  renderMode: 'css',
  origin: 'curated',
  summary: 'Trims invisible top/bottom font leading inside buttons and badges using text-box-trim so labels align on true cap-height.',
  whenToUse: 'Pill badges, buttons with icons, status tags, and compact toolbar labels.',
  prompt: 'Use CSS text-box-trim: trim-both; text-box-edge: cap alphabetic; on compact badges and buttons to remove unequal font leading and optically center text with icons.',
  timingSpec: 'CSS Inline Layout L3',
  interactionHint: 'Toggle Trim vs Default',
  dos: [
    'Test across both macOS and Windows system fonts to confirm balanced cap height.',
    'Apply on single-line badges/buttons rather than multi-line paragraphs.',
  ],
  donts: [
    'Do not add fragile negative margin hacks on every individual badge.',
  ],
  codeSnippet: `.badge {
  display: inline-flex;
  align-items: center;
  line-height: 1;
  padding: 6px 10px;
}
@supports (text-box-trim: trim-both) {
  .badge {
    text-box-trim: trim-both;
    text-box-edge: cap alphabetic;
  }
}`,
  tags: ['typography', 'alignment', 'optical', 'css', 'buttons'],
  platforms: ['web', 'desktop', 'mobile'],
  whyItWorks:
    'Trimming asymmetric font leading aligns labels on true cap-height so buttons and icon pills look visually dead-center.',
  realWorldExamples: ['CSS Inline Layout L3', 'Figma optical vertical trim', 'Apple SF Pro'],
};
