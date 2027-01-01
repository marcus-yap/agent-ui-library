import type { CatalogItem } from '../../../types/catalog';

export const meta: CatalogItem = {
  id: 'hairline-translucent-borders',
  title: 'Hairline translucent borders',
  category: 'typography-forms',
  renderMode: 'css',
  origin: 'curated',
  summary: 'Translucent box-shadow rings blend smoothly over light and tinted backgrounds without muddy edges.',
  whenToUse: 'Cards, image frames, popovers, and surface elevation.',
  prompt: 'Use crisp hairline translucent rings (box-shadow: 0 0 0 1px rgba(17,17,19,0.08)) instead of heavy solid opaque borders around images and cards.',
  timingSpec: '1px sub-pixel ring',
  interactionHint: 'Toggle Translucent vs Opaque',
  dos: [
    'Use low-alpha black in light mode and low-alpha white in dark mode.',
    'Combine with a whisper-soft vertical ambient shadow.',
  ],
  donts: [
    'Do not outline every UI element with #d4d4d8 or #9ca3af solid borders.',
    'Do not omit outlines on white images sitting on white backgrounds.',
  ],
  codeSnippet: `:root {
  --ring: rgba(17, 17, 19, 0.08);
  --shadow-card: 0 0 0 1px var(--ring), 0 2px 6px -2px rgba(17, 17, 19, 0.05);
}
.dark {
  --ring: rgba(255, 255, 255, 0.1);
  --shadow-card: 0 0 0 1px var(--ring), 0 4px 12px -4px rgba(0, 0, 0, 0.35);
}
.card { box-shadow: var(--shadow-card); }`,
  tags: ['borders', 'shadows', 'surface', 'polish'],
};
