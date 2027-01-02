import type { KeyboardEvent } from 'react';

/**
 * Arrow keys, Home, and End for a row of tabs or radio buttons. Put it on the element with
 * role="tablist" or "radiogroup", and give `tabIndex={0}` to the chosen item and `-1` to the others.
 * The item that gets focus is also chosen, as in a native radio group.
 */
export function moveWithArrows(e: KeyboardEvent<HTMLElement>) {
  if (e.metaKey || e.ctrlKey || e.altKey) return;
  const items = [...e.currentTarget.querySelectorAll<HTMLElement>('[role="tab"], [role="radio"]')];
  const at = items.indexOf(e.target as HTMLElement);
  if (at < 0) return;
  const to = {
    ArrowRight: at + 1,
    ArrowDown: at + 1,
    ArrowLeft: at - 1,
    ArrowUp: at - 1,
    Home: 0,
    End: items.length - 1,
  }[e.key];
  if (to === undefined) return;
  e.preventDefault();
  const item = items[(to + items.length) % items.length];
  item.focus();
  item.click();
}
