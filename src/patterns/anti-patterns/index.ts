import type { CatalogItem } from '../../types/catalog';
import { inOrder } from '../collect';

/** Display order. A pattern folder that is not listed here goes last. */
const ORDER = [
  'slop-tags-and-pills',
  'slop-excessive-italics',
  'slop-instrument-serif',
  'slop-overusing-dividers',
  'slop-color-shades-opacities',
  'slop-containers-with-borders',
  'slop-code-breadcrumbs',
  'slop-eyebrows',
  'slop-dithering',
  'slop-ascii-images',
  'slop-squircles',
  'slop-excessive-mono-fonts',
  'slop-purple-cyan-glow',
  'slop-three-column-icon-grid',
  'slop-low-contrast-glassmorphism',
  'slop-generic-ai-buzzwords',
  'slop-claude-terracotta-template',
  'slop-autonomous-bouncing-ui',
];

export const ANTI_PATTERN_ITEMS: CatalogItem[] = inOrder(
  import.meta.glob<CatalogItem>('./*/meta.ts', { eager: true, import: 'meta' }),
  ORDER,
);
