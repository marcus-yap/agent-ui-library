import { useState } from 'react';

export function Demo() {
  const [inChapter, setInChapter] = useState(true);
  const [open, setOpen] = useState(false);
  return (
    <div className="w-56 flex flex-col gap-1.5" data-scroll-isolated="true">
      <div
        onScroll={(e) => {
          const t = e.currentTarget.scrollTop;
          setInChapter(t >= 0 && t < 115);
          if (t >= 115) setOpen(false);
        }}
        tabIndex={0}
        role="group"
        aria-label="Scrollable example"
        className="relative h-28 rounded-xl bg-[var(--surface)] shadow-[0_0_0_1px_var(--ring-strong)] overflow-y-auto demo-scroll overscroll-contain"
      >
        <div className="h-[260px] p-3 space-y-6">
          <div className="h-24 rounded-lg bg-gradient-to-br from-blue-500/15 to-indigo-500/15 p-2.5 text-[10.5px] font-medium text-[var(--ink)]">
            Camera chapter · scroll past to hide pill
          </div>
          <div className="h-24 rounded-lg bg-[var(--surface-subtle)] p-2.5 text-[10.5px] text-[var(--ink-muted)]">
            Next chapter (pill tucked away)
          </div>
        </div>
        <div
          className={`sticky bottom-2 left-0 right-0 flex justify-center pointer-events-none transition-[opacity,translate] duration-200 ${
            inChapter ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
          }`}
        >
          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            className="pointer-events-auto h-7 px-3 rounded-full bg-[var(--ink)]/90 backdrop-blur-md text-[var(--bg)] text-[10px] font-medium shadow-md cursor-pointer"
          >
            {open ? '× Close details' : '+ Take a closer look'}
          </button>
        </div>
      </div>
      {open && (
        <div className="text-[10px] text-[var(--accent-text)] text-center">
          Expanded inline chapter sheet
        </div>
      )}
    </div>
  );
}
