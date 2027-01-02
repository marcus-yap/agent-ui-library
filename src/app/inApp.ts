import type { MouseEvent } from 'react';

/** Run `go` in place of a page load. Opening a link in a new tab or window still works. */
export const inApp = (go: () => void) => (e: MouseEvent) => {
  if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
  e.preventDefault();
  go();
};
