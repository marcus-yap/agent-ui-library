import type { CatalogItem } from '../../../types/catalog';

export const meta: CatalogItem = {
  id: 'concentric-border-radii',
  title: 'Concentric border radii',
  category: 'typography-forms',
  renderMode: 'css',
  origin: 'curated',
  summary: 'Matches nested radii using outerRadius = innerRadius + padding so curves look optically parallel.',
  whenToUse: 'Cards containing images, buttons inside toolbars, and inset modal frames.',
  prompt: 'Calculate nested border radii concentrically using outerRadius = innerRadius + padding so inner and outer arcs stay perfectly parallel.',
  timingSpec: 'outerR = innerR + pad',
  interactionHint: 'Drag padding slider',
  dos: [
    'Apply the formula whenever padding is smaller than ~24px.',
    'Keep CSS custom properties for inner/outer tokens.',
  ],
  donts: [
    'Do not use identical rounded-xl on both a padded outer card and its inner photo.',
    'Do not create pinch points where corners appear thicker in the diagonal.',
  ],
  codeSnippet: `.outer { --pad: 12px; --inner-r: 10px; padding: var(--pad); border-radius: calc(var(--inner-r) + var(--pad)); }
.inner { border-radius: var(--inner-r); }`,
  tags: ['geometry', 'radius', 'polish', 'layout'],
};
