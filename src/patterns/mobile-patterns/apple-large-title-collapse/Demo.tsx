import { useState } from 'react';

export function Demo() {
  const [p, setP] = useState(0);
  return (
    <div className="w-44 flex flex-col items-center gap-1.5" data-scroll-isolated="true">
      <div
        onScroll={(e) => {
          const t = e.currentTarget.scrollTop;
          setP(Math.min(1, Math.max(0, t / 44)));
        }}
        tabIndex={0}
        role="group"
        aria-label="Scrollable example"
        className="relative w-full h-28 rounded-2xl bg-[var(--surface)] shadow-[0_0_0_1px_var(--ring-strong)] overflow-y-auto demo-no-scrollbar overscroll-contain"
      >
        <div
          className="sticky top-0 z-10 h-7 px-3 flex items-center justify-center backdrop-blur-md bg-[var(--surface)]/88 transition-[border-color] duration-150"
          style={{ borderBottom: `1px solid rgba(128,128,128,${p * 0.2})` }}
        >
          <span
            className="text-[11px] font-semibold text-[var(--ink)]"
            style={{ opacity: p }}
          >
            Inbox
          </span>
        </div>
        <div className="px-3 pb-4 space-y-2">
          <div
            className="text-[22px] font-bold tracking-[-0.03em] text-[var(--ink)] leading-none pt-1"
            style={{ opacity: 1 - p, transform: `scale(${1 - p * 0.14})`, transformOrigin: 'left top' }}
          >
            Inbox
          </div>
          {['Design review', 'Release checklist', 'Sound assets', 'Color audit', 'HIG notes'].map((r) => (
            <div key={r} className="py-1.5 border-t border-[var(--ring)] text-[10.5px] text-[var(--ink-muted)]">
              {r}
            </div>
          ))}
        </div>
      </div>
      <span className="text-[10px] text-[var(--ink-subtle)]">Scroll list up</span>
    </div>
  );
}
