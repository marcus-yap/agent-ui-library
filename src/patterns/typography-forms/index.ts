import type { CatalogItem } from '../../types/catalog';
import { inOrder } from '../collect';

/** Display order. A pattern folder that is not listed here goes last. */
const ORDER = [
  'tabular-numbers',
  'continuous-corners',
  'one-time-code-autofill',
  'async-combobox',
  'concentric-border-radii',
  'optical-icon-alignment',
  'hairline-translucent-borders',
  'blur-time-validation',
  'form-error-summary',
  'password-requirements',
  'auto-growing-textarea',
  'character-counter',
  'pretty-wrap-and-ste-copy',
  'inline-click-to-rename',
  'multi-select-tokens',
  'cmd-enter-textarea-submit',
  'dark-mode-elevation-ladder',
  'concrete-proof-card',
  'emotion-driven-captions',
  'middle-truncation-filenames',
  'eased-scrim-gradient',
  'oklch-vs-rgb-gradient',
  'optical-cap-height-trim',
  'rounded-gradient-border-area',
];

export const TYPOGRAPHY_FORMS_ITEMS: CatalogItem[] = inOrder(
  import.meta.glob<CatalogItem>('./*/meta.ts', { eager: true, import: 'meta' }),
  ORDER,
);
