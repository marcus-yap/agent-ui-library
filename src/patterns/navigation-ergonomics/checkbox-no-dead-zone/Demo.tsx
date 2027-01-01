import { useState } from 'react';

export function Demo() {
  const [checked, setChecked] = useState(true);
  const [hits, setHits] = useState(0);
  return (
    <div className="flex flex-col items-center gap-2 w-56">
      <label className="w-full flex items-center gap-4 px-3.5 py-2.5 rounded-xl bg-[var(--surface)] shadow-[0_0_0_1px_var(--ring-strong)] hover:bg-[var(--surface-subtle)] transition cursor-pointer select-none">
        <input
          type="checkbox"
          checked={checked}
          onChange={() => {
            setChecked((c) => !c);
            setHits((h) => h + 1);
          }}
          className="accent-[var(--accent)] cursor-pointer"
        />
        <span className="text-xs font-medium text-[var(--ink)]">Email release notes</span>
      </label>
      <span className="text-[10.5px] text-[var(--ink-subtle)] tabular-nums">
        Entire row & gap are clickable ({hits} toggles)
      </span>
    </div>
  );
}
