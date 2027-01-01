import { useState } from 'react';
import { Music, Truck } from 'lucide-react';

export function Demo() {
  type State = 'idle' | 'timer' | 'music' | 'delivery';
  const [state, setState] = useState<State>('music');
  const dims: Record<State, { w: number; h: number; r: number }> = {
    idle: { w: 84, h: 24, r: 999 },
    timer: { w: 146, h: 32, r: 999 },
    music: { w: 184, h: 48, r: 24 },
    delivery: { w: 204, h: 52, r: 24 },
  };
  const d = dims[state];

  return (
    <div className="flex flex-col items-center gap-3">
      <div
        className="bg-zinc-950 text-white shadow-xl flex items-center justify-between px-3 overflow-hidden"
        style={{
          width: d.w,
          height: d.h,
          borderRadius: d.r,
          transition:
            'width 340ms cubic-bezier(0.34, 1.32, 0.64, 1), height 340ms cubic-bezier(0.34, 1.32, 0.64, 1), border-radius 280ms ease',
        }}
      >
        {state === 'idle' && <span className="w-2.5 h-2.5 rounded-full bg-zinc-800 ml-auto" />}
        {state === 'timer' && (
          <div className="w-full flex items-center justify-between text-[11px] font-medium demo-fade-in">
            <span className="text-amber-400">Timer</span>
            <span className="tabular-nums">04:12</span>
          </div>
        )}
        {state === 'music' && (
          <div className="w-full flex items-center gap-2.5 demo-fade-in">
            <span className="w-7 h-7 rounded-lg bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center shrink-0">
              <Music className="w-3.5 h-3.5" />
            </span>
            <div className="min-w-0 leading-tight">
              <div className="text-[11px] font-semibold truncate">Midnight City</div>
              <div className="text-[9.5px] text-zinc-400 truncate">Playing</div>
            </div>
          </div>
        )}
        {state === 'delivery' && (
          <div className="w-full flex items-center justify-between gap-2 demo-fade-in">
            <span className="flex items-center gap-2 text-[11px] font-medium">
              <Truck className="w-4 h-4 text-emerald-400" />
              Courier nearby
            </span>
            <span className="text-[10.5px] tabular-nums text-emerald-400 font-semibold">3 min</span>
          </div>
        )}
      </div>

      <div className="flex gap-1">
        {(['idle', 'timer', 'music', 'delivery'] as State[]).map((s) => (
          <button
            key={s}
            type="button"
            onClick={() => setState(s)}
            className={`px-2 py-0.5 rounded-full text-[10.5px] font-medium capitalize cursor-pointer ${
              state === s
                ? 'bg-[var(--ink)] text-[var(--bg)]'
                : 'bg-[var(--surface)] text-[var(--ink-muted)] shadow-[0_0_0_1px_var(--ring)]'
            }`}
          >
            {s}
          </button>
        ))}
      </div>
    </div>
  );
}
