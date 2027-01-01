import { useState } from 'react';

export function Demo() {
  const [open, setOpen] = useState(false);
  return (
    <div className="flex flex-col items-center gap-3 w-56">
      <div className="grid grid-cols-2 gap-3 w-full">
        <div className="flex flex-col items-center gap-1.5">
          <div
            className="w-full h-14 rounded-lg bg-[var(--surface)] shadow-[0_0_0_1px_var(--ring)] flex items-center justify-center text-[11px] text-[var(--ink-muted)] transition-[opacity,transform]"
            style={{
              opacity: open ? 1 : 0.15,
              transform: open ? 'scale(1)' : 'scale(0.9)',
              transitionDuration: '340ms',
              transitionTimingFunction: 'ease',
            }}
          >
            340 / 340
          </div>
          <span className="text-[10px] text-[var(--ink-subtle)]">Symmetric</span>
        </div>
        <div className="flex flex-col items-center gap-1.5">
          <div
            className="w-full h-14 rounded-lg bg-[var(--surface)] shadow-[0_0_0_1px_var(--accent)] flex items-center justify-center text-[11px] font-medium text-[var(--ink)] transition-[opacity,transform]"
            style={{
              opacity: open ? 1 : 0.15,
              transform: open ? 'scale(1)' : 'scale(0.9)',
              transitionDuration: open ? '240ms' : '120ms',
              transitionTimingFunction: open ? 'cubic-bezier(0.16,1,0.3,1)' : 'ease-in',
            }}
          >
            240 / 120
          </div>
          <span className="text-[10px] text-[var(--accent-text)] font-medium">Asymmetric</span>
        </div>
      </div>
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        className="px-3 py-1 rounded-full text-xs font-medium bg-[var(--ink)] text-[var(--bg)] active:scale-95 transition cursor-pointer"
      >
        {open ? 'Close both' : 'Open both'}
      </button>
    </div>
  );
}
