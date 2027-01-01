import { Zap } from 'lucide-react';
import { SlopCompareStage } from '../../../components/SlopCompareStage';

export function Demo() {
  return (
    <SlopCompareStage
      slop={
        <div className="w-56 grid grid-cols-3 gap-1.5 text-center">
          {['Speed', 'Scale', 'Smart'].map((t) => (
            <div key={t} className="p-2 rounded-lg bg-[var(--surface)] shadow-[0_0_0_1px_var(--ring)] flex flex-col items-center gap-1">
              <span className="w-6 h-6 rounded-md bg-blue-500/15 text-[var(--accent-text)] flex items-center justify-center">
                <Zap className="w-3 h-3" />
              </span>
              <span className="text-[10px] font-medium text-[var(--ink)]">{t}</span>
            </div>
          ))}
        </div>
      }
      crafted={
        <div className="w-56 p-3 rounded-xl bg-[var(--surface)] shadow-[0_0_0_1px_var(--ring)] flex items-center justify-between text-xs">
          <div>
            <div className="font-semibold text-[var(--ink)]">Search speed</div>
            <div className="text-[10px] text-[var(--ink-muted)]">Median query response</div>
          </div>
          <span className="text-base font-semibold tabular-nums text-[var(--ink)]">14ms</span>
        </div>
      }
    />
  );
}
