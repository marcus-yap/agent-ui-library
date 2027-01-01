import { useState } from 'react';
import { DemoModeToggle } from '../../DemoModeToggle';

export function Demo() {
  const [scrolled, setScrolled] = useState(false);
  const [crafted, setCrafted] = useState(true);
  return (
    <div className="flex flex-col items-center gap-2">
      <DemoModeToggle
        crafted={crafted}
        onChange={setCrafted}
        craftedLabel="Frosted"
        naiveLabel="Static"
      />
      <div
        onScroll={(e) => setScrolled(e.currentTarget.scrollTop > 14)}
        tabIndex={0}
        role="group"
        aria-label="Scrollable example"
        className="relative w-56 h-28 rounded-xl bg-[var(--surface)] shadow-[0_0_0_1px_var(--ring)] overflow-y-auto demo-scroll"
      >
        <div
          className={`sticky top-0 z-10 px-3 flex items-center justify-between transition-[height,background-color,box-shadow,backdrop-filter] duration-200 ease-out ${
            crafted && scrolled
              ? 'h-7 backdrop-blur-md bg-white/75 dark:bg-zinc-900/75 shadow-[0_1px_0_var(--ring)]'
              : crafted
                ? 'h-10 bg-[var(--surface)]'
                : 'h-10 bg-[var(--surface)] border-b border-[var(--ring-strong)]'
          }`}
        >
          <span className="text-xs font-semibold text-[var(--ink)]">Brand</span>
          <span className="text-[10px] text-[var(--ink-muted)]">
            {crafted ? (scrolled ? 'Frosted' : 'Top') : 'Opaque'}
          </span>
        </div>
        <div className="p-2.5 space-y-2">
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="h-9 rounded-lg bg-[var(--surface-subtle)] px-2.5 flex items-center text-[11px] text-[var(--ink-muted)]">
              Section {i + 1}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
