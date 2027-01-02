import { useLayoutEffect, useRef } from 'react';

/**
 * Lets the browser skip cards that are off screen, but only when it knows their real height.
 * `data-settled` turns the skipping on (see .pattern-card in index.css). It goes away while the list or the
 * width changes, so that every card is laid out once more. It is set on the element and not in state, so the
 * cards do not render again.
 */
export function useKnownHeights<T extends HTMLElement>(list: unknown) {
  const ref = useRef<T | null>(null);
  useLayoutEffect(() => {
    const grid = ref.current;
    if (!grid) return;
    let frame = 0;
    const settle = () => {
      cancelAnimationFrame(frame);
      grid.removeAttribute('data-settled');
      // One frame to lay out the cards, and one to remember their sizes.
      frame = requestAnimationFrame(() => {
        frame = requestAnimationFrame(() => grid.setAttribute('data-settled', ''));
      });
    };
    let width = grid.clientWidth;
    settle();
    const resized = new ResizeObserver(() => {
      if (grid.clientWidth === width) return;
      width = grid.clientWidth;
      settle();
    });
    resized.observe(grid);
    return () => {
      cancelAnimationFrame(frame);
      resized.disconnect();
    };
  }, [list]);
  return ref;
}
