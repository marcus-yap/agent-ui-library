import type { PointerEvent, ReactNode } from 'react';

/** Instructions that match the input: a mouse, or a finger. */
export function ByInput({ mouse, touch }: { mouse: ReactNode; touch: ReactNode }) {
  return (
    <>
      <span className="pointer-coarse:hidden">{mouse}</span>
      <span className="hidden pointer-coarse:inline">{touch}</span>
    </>
  );
}

/**
 * Use as onPointerDown on a group that reacts to pointerenter. A touch is captured by the element
 * it starts on, so the neighbors hear nothing. This lets go of it, and a sliding finger then works
 * like a moving mouse. Add `touch-pan-y` or `touch-none`, or the browser takes the gesture to scroll.
 */
export function releaseTouch(e: PointerEvent) {
  const el = e.target as Element;
  if (e.pointerType !== 'mouse' && el.hasPointerCapture(e.pointerId)) el.releasePointerCapture(e.pointerId);
}
