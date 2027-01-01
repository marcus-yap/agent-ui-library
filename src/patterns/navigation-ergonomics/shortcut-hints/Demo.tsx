import { useState } from 'react';

export function Demo() {
  const [last, setLast] = useState<string | null>(null);
  const rows = [
    { label: 'Copy', keycap: '⌘C' },
    { label: 'Paste', keycap: '⌘V' },
    { label: 'Duplicate', keycap: '⌘D' },
    { label: 'Delete', keycap: '⌫' },
  ];
  return (
    <div className="w-48 p-1.5 rounded-xl bg-[var(--surface)] shadow-[0_0_0_1px_var(--ring-strong)]">
      {rows.map((r) => (
        <button
          key={r.label}
          type="button"
          onClick={() => setLast(r.label)}
          className={`w-full px-2.5 py-1.5 rounded-lg flex items-center justify-between text-xs transition-colors cursor-pointer ${
            last === r.label
              ? 'bg-[var(--surface-subtle)] text-[var(--ink)] font-medium'
              : 'text-[var(--ink)] hover:bg-[var(--surface-subtle)]'
          }`}
        >
          <span>{r.label}</span>
          <kbd
            className={`px-1.5 py-0.5 rounded text-[10px] font-mono transition ${
              last === r.label
                ? 'bg-[var(--ink)] text-[var(--bg)]'
                : 'bg-[var(--surface-subtle)] text-[var(--ink-subtle)]'
            }`}
          >
            {r.keycap}
          </kbd>
        </button>
      ))}
    </div>
  );
}
