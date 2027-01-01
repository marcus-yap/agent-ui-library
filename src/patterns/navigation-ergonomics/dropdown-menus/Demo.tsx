import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { DemoModeToggle } from '../../DemoModeToggle';

export function Demo() {
  const [open, setOpen] = useState(false);
  const [crafted, setCrafted] = useState(true);
  return (
    <div className="relative w-48 flex flex-col items-start gap-2">
      <div className="w-full flex items-center justify-between gap-2">
        <button
          type="button"
          onClick={() => setOpen((o) => !o)}
          aria-expanded={open}
          className="px-3 py-1.5 rounded-lg bg-[var(--surface)] shadow-[0_0_0_1px_var(--ring-strong)] text-xs font-medium text-[var(--ink)] inline-flex items-center gap-1.5 cursor-pointer"
        >
          Actions
          <ChevronDown className={`w-3.5 h-3.5 transition-transform ${open ? 'rotate-180' : ''}`} />
        </button>
        <DemoModeToggle crafted={crafted} onChange={setCrafted} />
      </div>
      <div
        inert={!open}
        className={`w-40 p-1 rounded-xl bg-[var(--surface)] shadow-lg ring-1 ring-black/10 dark:ring-white/10 transition-[opacity,transform] ${
          crafted ? 'origin-top-left' : 'origin-center'
        }`}
        style={{
          opacity: open ? 1 : 0,
          transform: open ? 'scale(1)' : crafted ? 'scale(0.94)' : 'scale(0.65)',
          transitionDuration: crafted ? (open ? '160ms' : '110ms') : '340ms',
          transitionTimingFunction: crafted ? (open ? 'cubic-bezier(0.16, 1, 0.3, 1)' : 'ease-in') : 'linear',
          pointerEvents: open ? 'auto' : 'none',
        }}
      >
        <button type="button" onClick={() => setOpen(false)} className="w-full text-left px-2.5 py-1.5 rounded-lg text-xs text-[var(--ink)] hover:bg-[var(--surface-subtle)] cursor-pointer">
          Rename
        </button>
        <button type="button" onClick={() => setOpen(false)} className="w-full text-left px-2.5 py-1.5 rounded-lg text-xs text-[var(--ink)] hover:bg-[var(--surface-subtle)] cursor-pointer">
          Duplicate
        </button>
        <div className="my-1 h-px bg-[var(--ring)]" />
        <button type="button" onClick={() => setOpen(false)} className="w-full text-left px-2.5 py-1.5 rounded-lg text-xs text-red-600 dark:text-red-400 hover:bg-red-500/10 cursor-pointer">
          Delete
        </button>
      </div>
    </div>
  );
}
