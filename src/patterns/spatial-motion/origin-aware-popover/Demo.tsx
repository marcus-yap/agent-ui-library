import { useState } from 'react';

export function Demo() {
  const [open, setOpen] = useState(true);
  const [aware, setAware] = useState(true);
  return (
    <div className="relative w-56 h-32 flex flex-col justify-between p-2">
      <div className="flex items-center justify-between">
        <button
          type="button"
          onClick={() => setAware((a) => !a)}
          className="text-[11px] font-medium text-[var(--accent-text)] cursor-pointer"
        >
          {aware ? 'Origin: top right' : 'Origin: center'}
        </button>
        <button
          type="button"
          onClick={() => setOpen((o) => !o)}
          className="px-2.5 py-1 rounded-lg bg-[var(--surface)] shadow-[0_0_0_1px_var(--ring-strong)] text-xs font-medium text-[var(--ink)] cursor-pointer"
        >
          Menu
        </button>
      </div>
      <div
        className="self-end w-32 p-2 rounded-xl bg-[var(--surface)] shadow-lg ring-1 ring-black/10 dark:ring-white/10 text-[11px] text-[var(--ink)] space-y-1 transition-[opacity,transform] duration-200"
        style={{
          transformOrigin: aware ? 'top right' : 'center',
          transitionTimingFunction: 'cubic-bezier(0.16, 1, 0.3, 1)',
          opacity: open ? 1 : 0,
          transform: open ? 'scale(1)' : 'scale(0.8)',
          pointerEvents: open ? 'auto' : 'none',
        }}
      >
        <div className="px-1.5 py-1 rounded hover:bg-[var(--surface-subtle)]">Duplicate</div>
        <div className="px-1.5 py-1 rounded hover:bg-[var(--surface-subtle)]">Share link</div>
      </div>
    </div>
  );
}
