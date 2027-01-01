import { useState } from 'react';
import { ChevronDown } from 'lucide-react';

export function Demo() {
  const [open, setOpen] = useState(false);
  return (
    <div className="w-56 rounded-xl bg-[var(--surface)] shadow-[0_0_0_1px_var(--ring)] overflow-hidden">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        className="w-full px-3.5 py-2.5 flex items-center justify-between text-sm font-medium text-[var(--ink)] hover:bg-[var(--surface-subtle)] transition-colors cursor-pointer"
      >
        <span>Appearance</span>
        <ChevronDown
          className={`w-4 h-4 text-[var(--ink-muted)] transition-transform duration-220 ease-out ${
            open ? 'rotate-180' : 'rotate-0'
          }`}
        />
      </button>
      <div
        className="grid transition-[grid-template-rows] duration-220 ease-out"
        style={{ gridTemplateRows: open ? '1fr' : '0fr' }}
      >
        <div className="overflow-hidden">
          <div className="px-3.5 pb-3 pt-1 flex flex-col gap-1.5 text-xs text-[var(--ink-muted)]">
            <div className="flex justify-between">
              <span>Theme</span>
              <span className="text-[var(--ink)] font-medium">System</span>
            </div>
            <div className="flex justify-between">
              <span>Density</span>
              <span className="text-[var(--ink)] font-medium">Compact</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
