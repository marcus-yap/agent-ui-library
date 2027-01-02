import { useRef, useState } from 'react';
import type { PointerEvent } from 'react';
import { ZoomIn, ZoomOut } from 'lucide-react';
import { ByInput } from '../../touch';

const WIDTH = 224;
const HEIGHT = 128;
const ZOOM = 2.2;
const clamp = (n: number, size: number) => Math.min(0, Math.max(size - size * ZOOM, n));

export function Demo() {
  const [view, setView] = useState({ zoomed: false, x: 0, y: 0 });
  const [dragging, setDragging] = useState(false);
  const lastTap = useRef({ time: 0, x: 0, y: 0 });
  const drag = useRef<{ x: number; y: number; viewX: number; viewY: number; moved: boolean } | null>(null);

  /** Keeps the point under the finger in the same place. */
  const toggleAt = (x: number, y: number) =>
    setView((v) => (v.zoomed ? { zoomed: false, x: 0, y: 0 } : { zoomed: true, x: clamp(x - x * ZOOM, WIDTH), y: clamp(y - y * ZOOM, HEIGHT) }));

  const onPointerDown = (e: PointerEvent<HTMLDivElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    drag.current = { x: e.clientX, y: e.clientY, viewX: view.x, viewY: view.y, moved: false };
  };
  const onPointerMove = (e: PointerEvent<HTMLDivElement>) => {
    const d = drag.current;
    if (!d) return;
    const dx = e.clientX - d.x;
    const dy = e.clientY - d.y;
    if (Math.hypot(dx, dy) > 6) d.moved = true;
    if (!view.zoomed || !d.moved) return;
    setDragging(true);
    setView({ zoomed: true, x: clamp(d.viewX + dx, WIDTH), y: clamp(d.viewY + dy, HEIGHT) });
  };
  const onPointerUp = (e: PointerEvent<HTMLDivElement>) => {
    const moved = drag.current?.moved;
    drag.current = null;
    setDragging(false);
    if (moved) return;
    const { time, x, y } = lastTap.current;
    const box = e.currentTarget.getBoundingClientRect();
    // Two taps close together in time and place. The dblclick event is not reliable on touch.
    if (e.timeStamp - time < 320 && Math.hypot(e.clientX - x, e.clientY - y) < 28) {
      lastTap.current = { time: 0, x: 0, y: 0 };
      toggleAt(e.clientX - box.left, e.clientY - box.top);
    } else {
      lastTap.current = { time: e.timeStamp, x: e.clientX, y: e.clientY };
    }
  };

  return (
    <div className="flex flex-col items-center gap-2">
      <div
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={() => {
          drag.current = null;
          setDragging(false);
        }}
        // While zoomed, a drag moves the picture. Otherwise it scrolls the page.
        className={`relative w-56 h-32 rounded-xl overflow-hidden shadow-[0_0_0_1px_var(--ring-strong)] select-none ${
          view.zoomed ? 'touch-none cursor-grab active:cursor-grabbing' : 'touch-pan-y cursor-zoom-in'
        }`}
      >
        <svg
          viewBox="0 0 224 128"
          role="img"
          aria-label="A lake below two mountains"
          className="w-56 h-32 origin-top-left motion-reduce:transition-none"
          style={{
            transform: `translate(${view.x}px, ${view.y}px) scale(${view.zoomed ? ZOOM : 1})`,
            transition: dragging ? 'none' : 'transform 300ms cubic-bezier(0.22, 1, 0.36, 1)',
          }}
        >
          <rect width="224" height="128" fill="#f2c6a0" />
          <circle cx="168" cy="34" r="13" fill="#fff3df" />
          <path d="M0 84 52 30l34 36 30-26 54 44h54v44H0z" fill="#5f6f94" />
          <path d="m52 30 13 14-9 5-6-5-8 3zM116 40l11 9-8 3-5-3-6 2z" fill="#f7f4ee" />
          <rect y="84" width="224" height="44" fill="#3f8fa3" />
          <path d="M34 98h44M96 108h60M60 118h32M170 96h28" stroke="#a9dbe2" strokeWidth="2" strokeLinecap="round" />
          <path d="M132 92h16l-4 6h-8zM140 92V78l8 10z" fill="#3b2a33" />
        </svg>
      </div>
      <button
        type="button"
        onClick={() => toggleAt(WIDTH / 2, HEIGHT / 2)}
        className="h-7 px-3 rounded-full text-[11px] font-medium bg-[var(--surface)] shadow-[0_0_0_1px_var(--ring-strong)] text-[var(--ink)] inline-flex items-center gap-1.5 cursor-pointer"
      >
        {view.zoomed ? <ZoomOut aria-hidden="true" className="w-3 h-3" /> : <ZoomIn aria-hidden="true" className="w-3 h-3" />}
        {view.zoomed ? 'Zoom out' : <ByInput mouse="Double-click, or zoom in" touch="Double-tap, or zoom in" />}
      </button>
    </div>
  );
}
