/** OKLCH & Dark Mode Elevation Ladder. */
export function OklchDarkWidget() {
  const levels = [
    { name: 'Level 0 · Canvas', hex: '#121212', text: '#E4E4E7' },
    { name: 'Level 1 · Card', hex: '#1E1E1E', text: '#E4E4E7' },
    { name: 'Level 2 · Popover', hex: '#2D2D2D', text: '#E4E4E7' },
    { name: 'Level 3 · Modal', hex: '#383838', text: '#E4E4E7' },
  ];
  const swatches = [
    { label: 'Neutral', oklch: 'oklch(20% 0.008 260)' },
    { label: 'Cobalt', oklch: 'oklch(55% 0.21 262)' },
    { label: 'Emerald', oklch: 'oklch(55% 0.16 155)' },
    { label: 'Amber', oklch: 'oklch(55% 0.15 70)' },
  ];

  return (
    <div className="rounded-xl bg-[var(--stage)] p-4 space-y-3">
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
        {levels.map((lvl) => (
          <div
            key={lvl.hex}
            style={{ backgroundColor: lvl.hex, color: lvl.text }}
            className="rounded-xl p-2.5 shadow-[0_0_0_1px_rgba(255,255,255,0.1)] hover:brightness-110 transition cursor-default"
          >
            <div className="text-[10px] opacity-75">{lvl.name}</div>
            <div className="text-xs font-mono font-semibold mt-1">{lvl.hex}</div>
          </div>
        ))}
      </div>
      <div className="flex flex-wrap items-center gap-2 pt-1">
        {swatches.map((s) => (
          <div key={s.label} className="inline-flex items-center gap-1.5 px-2 py-1 rounded-lg bg-[var(--surface)] shadow-[0_0_0_1px_var(--ring)] text-[10.5px]">
            <span className="w-3.5 h-3.5 rounded-full shrink-0" style={{ backgroundColor: s.oklch }} />
            <span className="font-medium text-[var(--ink)]">{s.label}</span>
            <span className="font-mono text-[var(--ink-subtle)] hidden sm:inline">{s.oklch}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
