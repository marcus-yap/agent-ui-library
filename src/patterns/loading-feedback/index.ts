import type { CatalogItem } from '../../types/catalog';
import { inOrder } from '../collect';

/** Display order. A pattern folder that is not listed here goes last. */
const ORDER = [
  'edge-glow',
  'dot-field-reveal',
  'dot-matrix-loaders',
  'reasoning-scroll',
  'streaming-answer-stop',
  'text-morph',
  'odometer',
  'skeleton-loaders',
  'skeleton-sweep-reveal',
  'blurhash-placeholders',
  'optimistic-updates',
  'upload-progress-retry',
  'button-to-progress-bar',
  'stale-while-revalidate',
  'pre-rendering',
  'undo-toasts',
  'load-more-vs-infinite-scroll',
  'delayed-spinner-threshold',
  'actionable-empty-state',
  'optimistic-error-rollback',
  'sonner-stacked-toasts',
  'ai-starter-prompt-chips',
  'ai-tool-call-steps',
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
