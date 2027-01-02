import { useRef, useState } from 'react';
import { ChevronLeft } from 'lucide-react';
import { ByInput } from '../../touch';

export function Demo() {
  const [dx, setDx] = useState(0);
  const [dragging, setDragging] = useState(false);
  const [popped, setPopped] = useState(false);
  const startX = useRef(0);
  const p = Math.min(1, dx / 130);

  return (
    <div className="relative w-52 h-32 rounded-2xl bg-zinc-200 dark:bg-zinc-900 overflow-hidden shadow-[0_0_0_1px_var(--ring-strong)]">
      <div
        className="absolute inset-0 p-3 flex flex-col justify-between bg-[var(--surface-subtle)]"
        style={{
          transform: `translateX(${popped ? 0 : -18 + p * 18}px)`,
          transition: dragging ? 'none' : 'transform 220ms ease-out',
        }}
      >
        <span className="text-xs font-semibold text-[var(--ink)]">Inbox</span>
        {popped ? (
          <button
            type="button"
            onClick={() => {
              setPopped(false);
              setDx(0);
            }}
            className="self-start text-[11px] font-medium text-[var(--accent-text)] cursor-pointer"
          >
            Open message
          </button>
        ) : (
          <span className="text-[10px] text-[var(--ink-muted)]">Previous screen</span>
        )}
      </div>

      {!popped && (
        <div
          className="absolute inset-0 bg-[var(--surface)] p-3 flex flex-col justify-between shadow-lg select-none touch-pan-y cursor-grab active:cursor-grabbing"
          style={{
            transform: `translateX(${dx}px) scale(${1 - p * 0.08})`,
            borderRadius: `${p * 16}px`,
            transition: dragging ? 'none' : 'transform 220ms ease-out, border-radius 220ms ease-out',
          }}
          onPointerDown={(e) => {
            e.currentTarget.setPointerCapture(e.pointerId);
            setDragging(true);
            startX.current = e.clientX;
          }}
          onPointerMove={(e) => {
            if (!dragging) return;
            setDx(Math.max(0, Math.min(150, e.clientX - startX.current)));
          }}
          onPointerUp={() => {
            setDragging(false);
            if (dx > 66) setPopped(true);
            setDx(0);
          }}
          onPointerCancel={() => {
            setDragging(false);
            setDx(0);
          }}
        >
          {/* The gesture is a shortcut. The button always works. */}
          <button
            type="button"
            aria-label="Back to Inbox"
            onPointerDown={(e) => e.stopPropagation()}
            onClick={() => setPopped(true)}
            className="self-start inline-flex items-center gap-1 text-xs font-semibold text-[var(--ink)] cursor-pointer"
          >
            <ChevronLeft aria-hidden="true" className="w-3.5 h-3.5 text-[var(--ink-subtle)]" />
            Inbox
          </button>
          <span className="text-[11px] text-[var(--ink-muted)]"><ByInput mouse="Drag right from here →" touch="Swipe right from here →" /></span>
        </div>
      )}
    </div>
  );
}
