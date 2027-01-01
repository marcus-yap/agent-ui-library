import { useState } from 'react';
import { DemoModeToggle } from '../../DemoModeToggle';

export function Demo() {
  const [on, setOn] = useState(true);
  const [crafted, setCrafted] = useState(true);
  return (
    <div className="flex flex-col items-center gap-2.5">
      <DemoModeToggle
        crafted={crafted}
        onChange={setCrafted}
        craftedLabel="Overshoot"
        naiveLabel="Linear"
      />
      <button
        type="button"
        role="switch"
        aria-checked={on}
        aria-label="Overshoot toggle"
        onClick={() => setOn((v) => !v)}
        className={`relative w-14 h-8 rounded-full p-1 transition-colors duration-200 cursor-pointer ${
          on ? 'bg-[var(--accent)]' : 'bg-zinc-300 dark:bg-zinc-700'
        }`}
      >
        <span
          className="block w-6 h-6 rounded-full bg-white shadow-sm transition-transform"
          style={{
            transitionDuration: crafted ? '300ms' : '220ms',
            transitionTimingFunction: crafted ? 'cubic-bezier(0.34, 1.56, 0.64, 1)' : 'linear',
            transform: on ? 'translateX(24px)' : 'translateX(0px)',
          }}
        />
      </button>
      <span className="text-[11px] text-[var(--ink-muted)] font-mono">
        {crafted ? '0.34, 1.56, 0.64, 1' : 'linear (no bounce)'}
      </span>
    </div>
  );
}
