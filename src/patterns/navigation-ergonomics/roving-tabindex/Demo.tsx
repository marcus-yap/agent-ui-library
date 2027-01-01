import { useRef, useState } from 'react';

export function Demo() {
  const labels = ['All', 'Open', 'Done'];
  const [active, setActive] = useState(0);
  const refs = useRef<(HTMLButtonElement | null)[]>([]);

  const move = (next: number) => {
    const wrapped = (next + labels.length) % labels.length;
    setActive(wrapped);
    refs.current[wrapped]?.focus();
  };

  return (
    <div className="flex flex-col items-center gap-2.5">
      <div role="toolbar" aria-label="Filter toolbar" className="inline-flex gap-1.5 p-1 rounded-xl bg-[var(--surface)] shadow-[0_0_0_1px_var(--ring-strong)]">
        {labels.map((label, i) => (
          <button
            key={label}
            ref={(el) => {
              refs.current[i] = el;
            }}
            type="button"
            tabIndex={i === active ? 0 : -1}
            onClick={() => setActive(i)}
            onKeyDown={(e) => {
              if (e.key === 'ArrowRight') move(i + 1);
              if (e.key === 'ArrowLeft') move(i - 1);
            }}
            className={`px-3 py-1 rounded-lg text-xs font-medium cursor-pointer ${
              i === active ? 'bg-[var(--ink)] text-[var(--bg)]' : 'text-[var(--ink-muted)]'
            }`}
          >
            {label}
          </button>
        ))}
      </div>
      <span className="text-[11px] font-mono text-[var(--ink-muted)]">
        tabIndex: [{labels.map((_, i) => (i === active ? '0' : '-1')).join(', ')}]
      </span>
    </div>
  );
}
