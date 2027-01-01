import { Sparkles } from 'lucide-react';
import { SlopCompareStage } from '../../../components/SlopCompareStage';

export function Demo() {
  return (
    <SlopCompareStage
      slop={
        <div className="w-56 text-center space-y-1.5">
          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-blue-500/10 text-[var(--accent-text)] text-[9px] font-semibold uppercase tracking-wider">
            <Sparkles className="w-2.5 h-2.5" /> Next-gen engine
          </span>
          <div className="text-sm font-semibold text-[var(--ink)]">Keyboard shortcuts</div>
        </div>
      }
      crafted={
        <div className="w-56 text-center space-y-1">
          <div className="text-sm font-semibold text-[var(--ink)]">Keyboard shortcuts</div>
          <div className="text-[11px] text-[var(--ink-muted)]">Navigate faster with ⌘K.</div>
        </div>
      }
    />
  );
}
