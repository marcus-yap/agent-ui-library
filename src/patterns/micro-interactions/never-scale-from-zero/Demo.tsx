import { useState } from 'react';

export function Demo() {
  const [open, setOpen] = useState(true);
  return (
    <div className="flex flex-col items-center gap-2.5 w-56">
      <div className="w-full grid grid-cols-2 gap-2.5">
        <div className="h-14 rounded-xl bg-[var(--surface-subtle)] flex flex-col items-center justify-center overflow-hidden">
          <span
            className="px-2.5 py-1 rounded-lg bg-red-600/90 text-white text-[10.5px] font-medium transition-[opacity,transform] duration-260 ease-out"
            style={{ transform: open ? 'scale(1)' : 'scale(0)', opacity: open ? 1 : 0 }}
          >
            From 0
          </span>
        </div>
        <div className="h-14 rounded-xl bg-[var(--surface-subtle)] flex flex-col items-center justify-center overflow-hidden">
          <span
            className="px-2.5 py-1 rounded-lg bg-emerald-700 text-white text-[10.5px] font-medium transition-[opacity,transform] duration-180 ease-out"
            style={{ transform: open ? 'scale(1)' : 'scale(0.94)', opacity: open ? 1 : 0 }}
          >
            From 0.94
          </span>
        </div>
      </div>
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        className="px-3 py-1 rounded-full text-[11px] font-medium bg-[var(--surface)] shadow-[0_0_0_1px_var(--ring-strong)] text-[var(--ink)] cursor-pointer"
      >
        {open ? 'Hide popovers' : 'Open popovers'}
      </button>
    </div>
  );
}
