import { useState } from 'react';
import { Loader2 } from 'lucide-react';
import { DemoModeToggle } from '../../DemoModeToggle';

export function Demo() {
  const [beamMode, setBeamMode] = useState(true);
  const [active, setActive] = useState(true);

  return (
    <div className="flex flex-col items-center gap-2">
      <div className="flex items-center gap-1.5">
        <DemoModeToggle
          crafted={beamMode}
          onChange={setBeamMode}
          craftedLabel="Border beam"
          naiveLabel="Spinner"
        />
        <button
          type="button"
          onClick={() => setActive((a) => !a)}
          className="min-h-6 px-2 rounded-full text-[10px] font-medium bg-[var(--surface)] shadow-[0_0_0_1px_var(--ring-strong)] text-[var(--ink-muted)] hover:text-[var(--ink)] cursor-pointer whitespace-nowrap"
        >
          {active ? 'Set idle' : 'Active'}
        </button>
      </div>
      <div className="relative w-56 rounded-2xl p-[1.5px] overflow-hidden bg-zinc-900 shadow-[0_0_0_1px_var(--ring-strong)]">
        <div
          aria-hidden="true"
          className={`absolute -inset-[100%] demo-border-beam-spin transition-opacity duration-300 ${
            beamMode && active ? 'opacity-100' : 'opacity-0'
          }`}
          style={{
            background:
              'conic-gradient(from 0deg, transparent 0deg 272deg, rgba(96,165,250,0.22) 312deg, #60a5fa 342deg, #ffffff 355deg, transparent 360deg)',
          }}
        />
        <div className="relative z-10 rounded-[14.5px] bg-zinc-950 px-3 py-2.5 flex flex-col gap-1.5">
          <p className="text-[11px] font-medium text-zinc-100 truncate">
            Polish pricing hierarchy...
          </p>
          <div className="flex items-center justify-between text-[10px]">
            <span className="inline-flex items-center gap-1.5 text-zinc-400">
              {!beamMode && active ? (
                <Loader2 className="w-3 h-3 text-zinc-400 animate-spin" />
              ) : (
                <span
                  aria-hidden="true"
                  className={`w-1.5 h-1.5 rounded-full ${
                    active ? 'bg-sky-400' : 'bg-zinc-600'
                  }`}
                />
              )}
              {active ? 'Thinking...' : 'Ready'}
            </span>
            <span className="font-mono text-[9.5px] text-zinc-500">⌘↵</span>
          </div>
        </div>
      </div>
    </div>
  );
}
