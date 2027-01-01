import { useState } from 'react';

export function Demo() {
  const [good, setGood] = useState(true);
  return (
    <div className="flex flex-col items-center gap-2">
      <div className="relative w-40 h-28 rounded-2xl bg-[var(--surface)] shadow-[0_0_0_1px_var(--ring-strong)] overflow-hidden p-2">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-10 -right-8 w-36 h-32 rounded-full"
          style={{
            background: good
              ? 'radial-gradient(circle, rgba(22,163,74,0.22), transparent 68%)'
              : 'radial-gradient(circle, rgba(220,38,38,0.16), transparent 68%)',
          }}
        />
        <button
          type="button"
          className={`absolute px-2.5 py-1 rounded-lg text-[10px] font-semibold transition-[background-color] duration-260 ease-out ${
            good
              ? 'bottom-2.5 inset-x-3 bg-emerald-700 text-white'
              : 'top-2.5 left-2.5 bg-red-600 text-white'
          }`}
        >
          Continue
        </button>
      </div>
      <button
        type="button"
        onClick={() => setGood((g) => !g)}
        className="text-[11px] font-medium text-[var(--accent-text)] cursor-pointer"
      >
        {good ? 'Good: thumb arc' : 'Poor: top-left stretch'}
      </button>
    </div>
  );
}
