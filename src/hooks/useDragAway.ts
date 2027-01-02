import { useRef } from 'react';
import type { PointerEvent, RefObject } from 'react';

interface DragAwayOptions {
  /** The element that moves. */
  target: RefObject<HTMLElement | null>;
  /** `down` for a sheet. `side` for a toast, which can go left or right. */
  direction: 'down' | 'side';
  /** Runs when the drag is long or fast enough. `--drag` holds the distance, so an exit animation can start there. */
  onAway: (distance: number) => void;
  /** A media query. The drag works only while it matches. */
  media?: string;
}

/** Where the drawers are bottom sheets. The same width as in index.css. */
export const SHEET_MEDIA = '(max-width: 639.98px)';

const START = 6; // pixels before a press becomes a drag, so taps on buttons still work
const FAR = 110;
const FAST = 0.5; // pixels per millisecond

/**
 * Moves an element with the finger and throws it away on release, or puts it back.
 * Spread the handlers on the part people hold, and give that part `touch-none` (down) or `touch-pan-y` (side).
 * It is a shortcut only: keep a close button. A press on a button inside is left to that button.
 */
export function useDragAway({ target, direction, onAway, media }: DragAwayOptions) {
  const drag = useRef<{ id: number; x: number; y: number; at: number; time: number; speed: number; active: boolean } | null>(null);
  const along = (e: PointerEvent, from: { x: number; y: number }) => (direction === 'down' ? e.clientY - from.y : e.clientX - from.x);
  const move = (distance: number, transition = '') => {
    const el = target.current;
    if (!el) return;
    el.style.transition = transition;
    el.style.translate = direction === 'down' ? `0 ${distance}px` : `${distance}px 0`;
  };

  return {
    onPointerDown: (e: PointerEvent) => {
      if (e.pointerType === 'mouse' && e.button !== 0) return;
      if (media && !window.matchMedia(media).matches) return;
      if (!e.isPrimary || (e.target as Element).closest('button, a, input')) return;
      drag.current = { id: e.pointerId, x: e.clientX, y: e.clientY, at: 0, time: e.timeStamp, speed: 0, active: false };
    },
    onPointerMove: (e: PointerEvent) => {
      const d = drag.current;
      if (d?.id !== e.pointerId) return;
      const raw = along(e, d);
      if (!d.active) {
        const dx = Math.abs(e.clientX - d.x);
        const dy = Math.abs(e.clientY - d.y);
        if (Math.max(dx, dy) < START) return;
        // The first move decides the direction. Across is a scroll or a slip, not this gesture.
        if (direction === 'down' ? dx > dy : dy > dx) {
          drag.current = null;
          return;
        }
        d.active = true;
        e.currentTarget.setPointerCapture(e.pointerId);
      }
      const distance = direction === 'down' && raw < 0 ? raw / 6 : raw;
      if (e.timeStamp > d.time) d.speed = (distance - d.at) / (e.timeStamp - d.time);
      d.at = distance;
      d.time = e.timeStamp;
      move(distance);
    },
    onPointerUp: (e: PointerEvent) => {
      const d = drag.current;
      if (d?.id !== e.pointerId) return;
      drag.current = null;
      if (!d.active) return;
      const speed = e.timeStamp - d.time > 80 ? 0 : d.speed;
      const away = Math.abs(d.at) > FAR || (Math.abs(speed) > FAST && Math.sign(speed) === Math.sign(d.at));
      if (away && (direction === 'side' || d.at > 0)) {
        target.current?.style.setProperty('--drag', `${d.at}px`);
        onAway(d.at);
      } else move(0, 'translate 260ms cubic-bezier(0.22, 1, 0.36, 1)');
    },
    onPointerCancel: (e: PointerEvent) => {
      if (drag.current?.id !== e.pointerId) return;
      if (drag.current.active) move(0, 'translate 260ms cubic-bezier(0.22, 1, 0.36, 1)');
      drag.current = null;
    },
  };
}
