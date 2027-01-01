import { useState } from 'react';

const ORB_PHASES = [
  {
    id: 'listening',
    label: 'Listening',
    status: 'Listening…',
    dotClass: 'bg-sky-400 demo-orb-listen',
    delays: [0, 120, 240, 120, 0],
  },
  {
    id: 'working',
    label: 'Working',
    status: 'Working…',
    dotClass: 'bg-zinc-100 demo-orb-work',
    delays: [0, 110, 220, 330, 440],
  },
  {
    id: 'searching',
    label: 'Searching',
    status: 'Searching…',
    dotClass: 'bg-amber-400 demo-orb-search',
    delays: [0, 130, 260, 390, 520],
  },
] as const;

type OrbPhaseId = (typeof ORB_PHASES)[number]['id'];

export function Demo() {
  const [phaseId, setPhaseId] = useState<OrbPhaseId>('working');
  const phase = ORB_PHASES.find((p) => p.id === phaseId) ?? ORB_PHASES[1];

  return (
    <div className="flex flex-col items-center gap-2.5">
      <div
        role="status"
        aria-live="polite"
        className="inline-flex items-center gap-2.5 min-w-[144px] justify-center rounded-full bg-zinc-950 px-3.5 py-2 shadow-[0_0_0_1px_var(--ring-strong)]"
      >
        <span className="flex items-center gap-1 h-3" aria-hidden="true">
          {phase.delays.map((delay, i) => (
            <span
              key={`${phase.id}-${i}`}
              className={`w-1.5 h-1.5 rounded-full ${phase.dotClass}`}
              style={{ animationDelay: `${delay}ms` }}
            />
          ))}
        </span>
        <span className="text-[11px] font-medium text-zinc-100 tabular-nums">
          {phase.status}
        </span>
      </div>
      <div className="flex items-center gap-1" role="group" aria-label="AI phase">
        {ORB_PHASES.map((item) => {
          const selected = item.id === phaseId;
          return (
            <button
              key={item.id}
              type="button"
              aria-pressed={selected}
              onClick={() => setPhaseId(item.id)}
              className={`min-h-6 px-2 rounded-full text-[10px] font-medium transition-colors cursor-pointer whitespace-nowrap ${
                selected
                  ? 'bg-[var(--ink)] text-[var(--bg)]'
                  : 'text-[var(--ink-muted)] hover:text-[var(--ink)] bg-[var(--surface)] shadow-[0_0_0_1px_var(--ring)]'
              }`}
            >
              {item.label}
            </button>
          );
        })}
      </div>
    </div>
  );
}
