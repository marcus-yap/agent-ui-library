import { useState } from 'react';

export function Demo() {
  const [expanded, setExpanded] = useState(false);

  const toggle = () => {
    const doc = document as Document & { startViewTransition?: (cb: () => void) => void };
    if (typeof doc.startViewTransition === 'function') {
      doc.startViewTransition(() => setExpanded((e) => !e));
    } else {
      setExpanded((e) => !e);
    }
  };

  return (
    <button
      type="button"
      onClick={toggle}
      className="w-56 p-3 rounded-xl bg-[var(--surface)] shadow-[0_0_0_1px_var(--ring)] text-left cursor-pointer"
    >
      <div className={`flex ${expanded ? 'flex-col gap-2' : 'items-center gap-3'}`}>
        <div
          className={`rounded-lg bg-gradient-to-br from-blue-500 to-teal-500 shrink-0 transition-[width,height] duration-260 ease-out ${
            expanded ? 'w-full h-16' : 'w-11 h-11'
          }`}
        />
        <div className="min-w-0">
          <div className="text-xs font-semibold text-[var(--ink)]">Coastal Trail</div>
          <div className="text-[11px] text-[var(--ink-muted)]">
            {expanded ? 'Click to collapse back to row' : 'Click to morph to detail'}
          </div>
        </div>
      </div>
    </button>
  );
}
