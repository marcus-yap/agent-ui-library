import { useState } from 'react';

export function Demo() {
  const [darkCard, setDarkCard] = useState(false);
  const [atomic, setAtomic] = useState(true);

  return (
    <div className="w-56 flex flex-col items-center gap-2">
      <div
        className="w-full p-2.5 rounded-xl flex items-center justify-between"
        style={{
          backgroundColor: darkCard ? '#121212' : '#fafafa',
          boxShadow: darkCard ? '0 0 0 1px rgba(255,255,255,0.12)' : '0 0 0 1px rgba(0,0,0,0.08)',
          transition: atomic ? 'none' : 'background-color 650ms ease',
        }}
      >
        <div
          className="px-2 py-1 rounded-lg text-[10.5px] font-medium"
          style={{
            backgroundColor: darkCard ? '#25252b' : '#ffffff',
            color: darkCard ? '#e4e4e7' : '#111113',
            transition: atomic ? 'none' : 'background-color 140ms ease, color 500ms ease',
          }}
        >
          Nested card
        </div>
        <button
          type="button"
          onClick={() => setDarkCard((d) => !d)}
          className="px-2 py-0.5 rounded bg-[var(--accent)] text-[var(--on-accent)] text-[10px] font-medium cursor-pointer"
        >
          Flip
        </button>
      </div>
      <button
        type="button"
        onClick={() => setAtomic((a) => !a)}
        className="text-[11px] font-medium text-[var(--accent-text)] cursor-pointer"
      >
        {atomic ? 'Atomic swap (0ms)' : 'Laggy mismatched fades'}
      </button>
    </div>
  );
}
