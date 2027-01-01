import { useState } from 'react';

export function Demo() {
  const blocks = ['Heading', 'Callout', 'Checklist', 'Code block'];
  const [val, setVal] = useState('');
  const [idx, setIdx] = useState(0);
  const open = val.includes('/');
  const q = open ? val.slice(val.lastIndexOf('/') + 1).toLowerCase() : '';
  const matches = blocks.filter((b) => b.toLowerCase().includes(q));
  const clamped = Math.min(idx, Math.max(0, matches.length - 1));

  const insert = (label: string) => {
    const prefix = val.slice(0, val.lastIndexOf('/'));
    setVal(`${prefix}[${label}] `);
    setIdx(0);
  };

  return (
    <div className="relative w-56 flex flex-col gap-1.5">
      <input
        type="text"
        value={val}
        onChange={(e) => {
          setVal(e.target.value);
          setIdx(0);
        }}
        onKeyDown={(e) => {
          if (!open || matches.length === 0) return;
          if (e.key === 'ArrowDown') {
            e.preventDefault();
            setIdx((i) => (i + 1) % matches.length);
          } else if (e.key === 'ArrowUp') {
            e.preventDefault();
            setIdx((i) => (i - 1 + matches.length) % matches.length);
          } else if (e.key === 'Enter') {
            e.preventDefault();
            insert(matches[clamped]);
          } else if (e.key === 'Escape') {
            setVal(val.replace(/\/[^/]*$/, ''));
          }
        }}
        placeholder="Type / for blocks…"
        className="w-full h-8 px-2.5 rounded-lg bg-[var(--surface)] shadow-[0_0_0_1px_var(--ring-strong)] text-[11px] text-[var(--ink)] outline-none"
      />
      {open ? (
        <div className="rounded-xl elevated-surface p-1 space-y-0.5">
          {matches.length === 0 ? (
            <div className="px-2 py-1 text-[10px] text-[var(--ink-subtle)]">No blocks</div>
          ) : (
            matches.map((m, i) => (
              <button
                key={m}
                type="button"
                onClick={() => insert(m)}
                className={`w-full px-2 py-1 rounded-md text-left text-[10.5px] font-medium cursor-pointer ${
                  i === clamped ? 'bg-[var(--accent-soft)] text-[var(--accent-text)]' : 'text-[var(--ink)] hover:bg-[var(--surface-subtle)]'
                }`}
              >
                {m}
              </button>
            ))
          )}
        </div>
      ) : (
        <button
          type="button"
          onClick={() => setVal('/')}
          className="self-start text-[10.5px] font-medium text-[var(--accent-text)] cursor-pointer hover:underline"
        >
          Insert / trigger
        </button>
      )}
    </div>
  );
}
