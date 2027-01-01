import { useState } from 'react';

export function Demo() {
  const [clean, setClean] = useState(true);
  return (
    <div className="w-56 flex flex-col items-center gap-2.5">
      {clean ? (
        <div
          className="w-44 h-16 rounded-2xl flex items-center justify-center text-xs font-semibold text-[var(--ink)]"
          style={{
            border: '2px solid transparent',
            background:
              'linear-gradient(var(--surface), var(--surface)) padding-box, linear-gradient(120deg in oklch, #2563eb, #06b6d4) border-box',
          }}
        >
          Rounded border-area
        </div>
      ) : (
        <div
          className="w-44 h-16 rounded-2xl bg-[var(--surface)] flex items-center justify-center text-xs font-semibold text-[var(--ink)]"
          style={{
            border: '2px solid',
            borderImage: 'linear-gradient(120deg, #2563eb, #06b6d4) 1',
          }}
        >
          border-image (broken)
        </div>
      )}
      <button
        type="button"
        onClick={() => setClean((c) => !c)}
        className="text-[11px] font-medium text-[var(--accent-text)] cursor-pointer"
      >
        {clean ? 'Compare broken border-image' : 'Fix with rounded border-area'}
      </button>
    </div>
  );
}
