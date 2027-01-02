import { Hand, MoveHorizontal, MoveVertical } from 'lucide-react';
import type { CatalogItem } from '../types/catalog';
import { touchHintOf } from '../utils/touchHint';

/** Says what to do with the demo. On a touch screen it is always visible, because there is no hover to show it. */
export function InteractionHint({ item }: { item: CatalogItem }) {
  const hint = touchHintOf(item);
  const Icon = /\b(down|up|scroll|pull)\b/i.test(hint) ? MoveVertical : /\b(drag|swipe|slide|flick|across)\b/i.test(hint) ? MoveHorizontal : Hand;
  return (
    <p className="hidden pointer-coarse:flex items-center gap-1.5 text-[12.5px] font-medium text-[var(--accent-text)]">
      <Icon aria-hidden="true" className="w-3.5 h-3.5 shrink-0" />
      {hint}
    </p>
  );
}
