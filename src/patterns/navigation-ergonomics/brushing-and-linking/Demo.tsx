import { useState } from 'react';
import { releaseTouch } from '../../touch';

export function Demo() {
  const items = [
    { id: 'web', label: 'Web', val: 82 },
    { id: 'ios', label: 'iOS', val: 56 },
    { id: 'desk', label: 'Desktop', val: 38 },
  ];
  const [active, setActive] = useState<string | null>('web');

  return (
    <div
      onPointerDown={releaseTouch}
      onPointerLeave={(e) => e.pointerType === 'mouse' && setActive(null)}
      className="touch-pan-y select-none w-56 p-2.5 rounded-xl bg-[var(--surface)] shadow-[0_0_0_1px_var(--ring-strong)] grid grid-cols-2 gap-3 items-end"
    >
      <div className="h-16 flex items-end gap-2">
        {items.map((it) => (
          <button
            key={it.id}
            type="button"
            aria-label={`${it.label} ${it.val}%`}
            onPointerEnter={() => setActive(it.id)}
            onFocus={() => setActive(it.id)}
            style={{ height: `${it.val}%` }}
            className={`flex-1 rounded-t-md transition-opacity cursor-pointer ${
              active === it.id ? 'bg-[var(--accent)] opacity-100' : active ? 'bg-zinc-400 opacity-35' : 'bg-zinc-400/70'
            }`}
          />
        ))}
      </div>
      <div className="space-y-1">
        {items.map((it) => (
          <div
            key={it.id}
            onPointerEnter={() => setActive(it.id)}
            className={`px-1.5 py-0.5 rounded flex justify-between text-[10.5px] cursor-pointer ${
              active === it.id ? 'bg-[var(--accent-soft)] text-[var(--accent-text)] font-semibold' : 'text-[var(--ink-muted)]'
            }`}
          >
            <span>{it.label}</span>
            <span className="tabular-nums">{it.val}%</span>
          </div>
        ))}
      </div>
    </div>
  );
}
