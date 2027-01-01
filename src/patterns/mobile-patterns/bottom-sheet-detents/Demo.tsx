import { useState } from 'react';

export function Demo() {
  const detents = [
    { id: 'peek', label: 'Peek', h: 32 },
    { id: 'half', label: 'Half', h: 66 },
    { id: 'full', label: 'Full', h: 108 },
  ];
  const [idx, setIdx] = useState(1);

  return (
    <div className="relative w-48 h-36 rounded-2xl bg-zinc-200/70 dark:bg-zinc-900 shadow-[inset_0_0_0_1px_var(--ring-strong)] overflow-hidden">
      <div className="p-2 flex justify-center gap-1">
        {detents.map((d, i) => (
          <button
            key={d.id}
            type="button"
            onClick={() => setIdx(i)}
            className={`px-2 py-0.5 rounded-full text-[10px] font-medium cursor-pointer ${
              idx === i ? 'bg-[var(--ink)] text-[var(--bg)]' : 'bg-[var(--surface)]/80 text-[var(--ink-muted)]'
            }`}
          >
            {d.label}
          </button>
        ))}
      </div>
      <div
        className="absolute inset-x-0 bottom-0 rounded-t-2xl bg-[var(--surface)] shadow-xl flex flex-col items-center pt-1.5 px-3 transition-[height] duration-260 ease-out"
        style={{ height: detents[idx].h }}
      >
        <span className="w-8 h-1 rounded-full bg-zinc-300 dark:bg-zinc-700 shrink-0" />
        {idx >= 1 && (
          <div className="mt-2 w-full text-[11px] font-medium text-[var(--ink)] text-center demo-fade-in">
            Snap detent: {detents[idx].label}
          </div>
        )}
        {idx === 2 && (
          <div className="mt-2 w-full h-9 rounded-lg bg-[var(--surface-subtle)] flex items-center justify-center text-[10px] text-[var(--ink-muted)] demo-fade-in">
            Full scrollable content
          </div>
        )}
      </div>
    </div>
  );
}
