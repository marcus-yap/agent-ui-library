import type { CatalogItem } from '../types/catalog';

/** The instruction for a touch screen. */
export const touchHintOf = ({ touchHint, interactionHint }: Pick<CatalogItem, 'touchHint' | 'interactionHint'>) =>
  touchHint ?? interactionHint.replace(/\bClick\b/g, 'Tap').replace(/\bclick\b/g, 'tap');
