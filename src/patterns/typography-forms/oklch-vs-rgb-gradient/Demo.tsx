import { useState } from 'react';

export function Demo() {
  const [pair, setPair] = useState<'bo' | 'pg'>('bo');
  const from = pair === 'bo' ? '#2563eb' : '#7c3aed';
  const to = pair === 'bo' ? '#f59e0b' : '#22c55e';

  return (
    <div className="w-56 flex flex-col gap-2">
      <div className="space-y-1">
        <div className="text-[10px] text-[var(--ink-subtle)]">Default sRGB (muddy center)</div>
        <div className="h-6 rounded-lg" style={{ background: `linear-gradient(90deg, ${from}, ${to})` }} />
      </div>
      <div className="space-y-1">
        <div className="text-[10px] font-medium text-[var(--accent-text)]">in oklch (vivid midpoint)</div>
        <div className="h-6 rounded-lg" style={{ background: `linear-gradient(90deg in oklch, ${from}, ${to})` }} />
      </div>
      <button
        type="button"
        onClick={() => setPair((p) => (p === 'bo' ? 'pg' : 'bo'))}
        className="self-center text-[11px] font-medium text-[var(--accent-text)] cursor-pointer"
      >
        Switch: {pair === 'bo' ? 'Purple → Green' : 'Blue → Orange'}
      </button>
    </div>
  );
}
