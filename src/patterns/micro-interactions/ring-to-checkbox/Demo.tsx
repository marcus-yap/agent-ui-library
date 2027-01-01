import { useState } from 'react';

export function Demo() {
  const [checked, setChecked] = useState(false);
  return (
    <button
      type="button"
      onClick={() => setChecked((c) => !c)}
      className="flex items-center gap-3 px-4 py-2.5 rounded-xl bg-[var(--surface)] shadow-[0_0_0_1px_var(--ring)] hover:shadow-[0_0_0_1px_var(--ring-strong)] transition cursor-pointer"
    >
      <span
        className={`relative w-7 h-7 rounded-full flex items-center justify-center transition-[background-color,box-shadow,scale] duration-200 ease-out ${
          checked
            ? 'bg-[var(--accent)] scale-105 shadow-[0_0_0_0_transparent]'
            : 'bg-transparent shadow-[inset_0_0_0_2px_var(--ink-subtle)]'
        }`}
      >
        {checked && (
          <svg viewBox="0 0 24 24" className="w-4 h-4 text-white" fill="none">
            <path
              d="M5 13l4.5 4.5L19 7"
              stroke="currentColor"
              strokeWidth="2.8"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="demo-check-path"
            />
          </svg>
        )}
      </span>
      <span className={`text-sm font-medium transition-colors ${checked ? 'line-through text-[var(--ink-subtle)]' : 'text-[var(--ink)]'}`}>
        Ship motion tokens
      </span>
    </button>
  );
}
