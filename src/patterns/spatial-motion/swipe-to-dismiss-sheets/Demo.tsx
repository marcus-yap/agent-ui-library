import { useRef, useState } from 'react';
import { X } from 'lucide-react';
import { ByInput } from '../../touch';

export function Demo() {
  const [open, setOpen] = useState(true);
  const [dy, setDy] = useState(0);
  const [dragging, setDragging] = useState(false);
  const startY = useRef(0);

  return (
    <div className="relative w-48 h-36 rounded-2xl bg-zinc-200/70 dark:bg-zinc-900 shadow-[inset_0_0_0_1px_var(--ring-strong)] overflow-hidden flex items-center justify-center">
      {!open ? (
        <button
          type="button"
          onClick={() => {
            setOpen(true);
            setDy(0);
          }}
          className="px-3 py-1 rounded-full bg-[var(--surface)] shadow text-xs font-medium text-[var(--ink)] cursor-pointer"
        >
          Reopen sheet
        </button>
      ) : (
        <div
          className="absolute inset-x-0 bottom-0 h-24 rounded-t-2xl bg-[var(--surface)] shadow-xl flex flex-col items-center pt-2 px-3 select-none touch-none"
          style={{
            transform: `translateY(${dy}px)`,
            transition: dragging ? 'none' : 'transform 220ms cubic-bezier(0.22, 1, 0.36, 1)',
          }}
          onPointerDown={(e) => {
            e.currentTarget.setPointerCapture(e.pointerId);
            setDragging(true);
            startY.current = e.clientY;
          }}
          onPointerMove={(e) => {
            if (!dragging) return;
            const d = e.clientY - startY.current;
            setDy(d > 0 ? d : d * 0.14);
          }}
          onPointerUp={() => {
            setDragging(false);
            if (dy > 44) setOpen(false);
            setDy(0);
          }}
          onPointerCancel={() => {
            setDragging(false);
            setDy(0);
          }}
        >
          <span className="w-8 h-1 rounded-full bg-zinc-300 dark:bg-zinc-700 mb-2 cursor-grab" />
          <span className="text-xs font-semibold text-[var(--ink)]">Filter options</span>
          <span className="text-[10px] text-[var(--ink-muted)] mt-1"><ByInput mouse="Drag down to dismiss" touch="Swipe down to dismiss" /></span>
          <button
            type="button"
            aria-label="Close sheet"
            onPointerDown={(e) => e.stopPropagation()}
            onClick={() => setOpen(false)}
            className="absolute top-2 right-2 w-6 h-6 rounded-full bg-[var(--surface-subtle)] text-[var(--ink-muted)] inline-flex items-center justify-center cursor-pointer"
          >
            <X aria-hidden="true" className="w-3 h-3" />
          </button>
        </div>
      )}
    </div>
  );
}
