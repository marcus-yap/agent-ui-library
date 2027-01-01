import { useState } from 'react';

export function Demo() {
  const [ste, setSte] = useState(true);
  return (
    <div className="w-56 flex flex-col gap-2.5">
      <div className="p-3 rounded-xl bg-[var(--surface)] shadow-[0_0_0_1px_var(--ring)]">
        <p className="text-xs leading-relaxed text-[var(--ink)] text-pretty">
          {ste
            ? 'Before you accept the unit, check all cable connections.'
            : 'Prior to the seamless acceptance of the unit, verification of all relevant connections is recommended.'}
        </p>
      </div>
      <button
        type="button"
        onClick={() => setSte((s) => !s)}
        className="self-center px-3 py-1 rounded-full text-[11px] font-medium bg-[var(--surface)] shadow-[0_0_0_1px_var(--ring-strong)] text-[var(--accent-text)] cursor-pointer"
      >
        {ste ? 'Show bloated copy' : 'Show ASD-STE100'}
      </button>
    </div>
  );
}
