import type { CatalogItem } from '../../types/catalog';
import { inOrder } from '../collect';

/** Display order. A pattern folder that is not listed here goes last. */
const ORDER = [
  'edge-glow',
  'dot-field-reveal',
  'dot-matrix-loaders',
  'reasoning-scroll',
  'text-morph',
  'odometer',
  'skeleton-loaders',
  'blurhash-placeholders',
  'optimistic-updates',
  'stale-while-revalidate',
  'pre-rendering',
  'undo-toasts',
  'delayed-spinner-threshold',
  'actionable-empty-state',
  'optimistic-error-rollback',
  'sonner-stacked-toasts',
  'ai-starter-prompt-chips',
  'origin-aware-citation-popover',
  'toast-pause-on-hover',
  'smart-chat-auto-scroll',
  'border-beam',
  'thinking-orbs',
];

export const LOADING_FEEDBACK_ITEMS: CatalogItem[] = inOrder(
  import.meta.glob<CatalogItem>('./*/meta.ts', { eager: true, import: 'meta' }),
  ORDER,
);
