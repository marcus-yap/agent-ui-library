import { useState } from 'react';

export function Demo() {
  const tabs = ['Overview', 'Metrics', 'Settings'];
  const [active, setActive] = useState(0);
  const [fixed, setFixed] = useState(true);

  return (
    <div className="w-56 flex flex-col items-center gap-2.5">
      <div className="inline-flex gap-1 p-1 rounded-xl bg-[var(--surface)] shadow-[0_0_0_1px_var(--ring-strong)]">
        {tabs.map((label, i) => (
          <button
            key={label}
            type="button"
            onClick={() => setActive(i)}
            className={`px-2 py-1 rounded-lg text-[11px] cursor-pointer ${
              active === i ? 'bg-[var(--accent-soft)] text-[var(--accent-text)]' : 'text-[var(--ink-muted)]'
            }`}
          >
            {fixed ? (
              <span className="inline-grid text-center">
                <span className={`col-start-1 row-start-1 ${active === i ? 'font-bold' : 'font-normal'}`}>
                  {label}
                </span>
                <span aria-hidden="true" className="col-start-1 row-start-1 font-bold invisible h-0 overflow-hidden">
                  {label}
                </span>
              </span>
            ) : (
              <span className={active === i ? 'font-bold' : 'font-normal'}>{label}</span>
            )}
          </button>
        ))}
      </div>
      <button
        type="button"
        onClick={() => setFixed((f) => !f)}
        className="text-[11px] font-medium text-[var(--accent-text)] cursor-pointer"
      >
        {fixed ? 'Zero-shift: ON (inline-grid)' : 'Jittery mode (width jumps)'}
      </button>
    </div>
  );
}
