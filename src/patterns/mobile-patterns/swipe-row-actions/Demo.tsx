import { useRef, useState } from 'react';
import { Archive, Trash2 } from 'lucide-react';
import { ByInput } from '../../touch';

export function Demo() {
  const [x, setX] = useState(0);
  const [dragging, setDragging] = useState(false);
  const [archived, setArchived] = useState(false);
  const startX = useRef(0);
  const baseX = useRef(0);

  if (archived) {
    return (
      <div className="w-56 h-12 px-3 rounded-xl bg-[var(--surface)] shadow-[0_0_0_1px_var(--ring)] flex items-center justify-between text-xs demo-fade-in">
        <span className="text-[var(--ink-muted)]">Message archived</span>
        <button
          type="button"
          onClick={() => { setArchived(false); setX(0); }}
          className="text-[var(--accent-text)] font-medium cursor-pointer"
        >
          Undo
        </button>
      </div>
    );
  }

  return (
    <div className="relative w-56 h-12 rounded-xl overflow-hidden shadow-[0_0_0_1px_var(--ring)] bg-zinc-200 dark:bg-zinc-900">
      <div className="absolute inset-y-0 right-0 flex">
        <button
          type="button"
          aria-label="Archive message"
          onFocus={() => setX(-96)}
          onClick={() => setArchived(true)}
          className="w-12 h-full bg-blue-600 text-white flex items-center justify-center cursor-pointer"
        >
          <Archive className="w-3.5 h-3.5" />
        </button>
        <button
          type="button"
          aria-label="Delete message"
          onFocus={() => setX(-96)}
          onClick={() => setArchived(true)}
          className="w-12 h-full bg-red-600 text-white flex items-center justify-center cursor-pointer"
        >
          <Trash2 className="w-3.5 h-3.5" />
        </button>
      </div>
      <div
        onPointerDown={(e) => {
          e.currentTarget.setPointerCapture(e.pointerId);
          setDragging(true);
          startX.current = e.clientX;
          baseX.current = x;
        }}
        onPointerMove={(e) => {
          if (!dragging) return;
          const next = Math.min(0, Math.max(-124, baseX.current + (e.clientX - startX.current)));
          setX(next);
        }}
        onPointerUp={() => {
          setDragging(false);
          // A tap shows the actions too, for people who cannot swipe.
          if (x === baseX.current) setX(x === 0 ? -96 : 0);
          else if (x < -112) setArchived(true);
          else if (x < -46) setX(-96);
          else setX(0);
        }}
        onPointerCancel={() => {
          setDragging(false);
          setX(baseX.current);
        }}
        style={{
          transform: `translateX(${x}px)`,
          transition: dragging ? 'none' : 'transform 220ms cubic-bezier(0.22, 1, 0.36, 1)',
        }}
        className="relative z-10 w-full h-full px-3.5 bg-[var(--surface)] rounded-l-xl flex items-center justify-between cursor-grab active:cursor-grabbing select-none touch-pan-y"
      >
        <div className="min-w-0">
          <div className="text-xs font-semibold text-[var(--ink)] truncate">Design review</div>
          <div className="text-[10px] text-[var(--ink-muted)] truncate"><ByInput mouse="Drag left for actions" touch="Swipe left for actions" /></div>
        </div>
        <span className="text-[10px] text-[var(--ink-subtle)]">←</span>
      </div>
    </div>
  );
}
