import { useState } from 'react';

export function Demo() {
  const [expanded, setExpanded] = useState(false);
  return (
    <div className="flex flex-col items-center gap-2.5">
      <div
        className="rounded-xl bg-[var(--surface)] shadow-[0_0_0_1px_var(--ring-strong)] p-3 overflow-hidden transition-[width,height] duration-360"
        style={{
          transitionTimingFunction: 'cubic-bezier(0.16, 1, 0.3, 1)',
          width: expanded ? 228 : 132,
          height: expanded ? 82 : 44,
        }}
      >
        <div className="text-xs font-semibold text-[var(--ink)] whitespace-nowrap">
          {expanded ? 'Expanded panel' : 'Compact'}
        </div>
        <p
          className={`text-[11px] text-[var(--ink-muted)] mt-1 transition-opacity duration-200 ${
            expanded ? 'opacity-100' : 'opacity-0'
          }`}
        >
          Starts fast and settles gently.
        </p>
      </div>
      <button
        type="button"
        onClick={() => setExpanded((e) => !e)}
        className="px-3 py-1 rounded-full text-xs font-medium bg-[var(--ink)] text-[var(--bg)] active:scale-95 transition cursor-pointer"
      >
        Animate
      </button>
    </div>
  );
}
