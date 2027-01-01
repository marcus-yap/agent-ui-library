import { Bell, Shield, Zap } from 'lucide-react';
import { SlopCompareStage } from '../../../components/SlopCompareStage';

export function Demo() {
  return (
    <SlopCompareStage
      slop={
        <div className="flex gap-2.5">
          {[Zap, Shield, Bell].map((Icon, i) => (
            <div key={i} className="w-12 h-12 rounded-[18px] bg-blue-500/12 ring-1 ring-blue-500/20 flex items-center justify-center text-[var(--accent-text)]">
              <Icon className="w-4 h-4" />
            </div>
          ))}
        </div>
      }
      crafted={
        <div className="flex gap-4 text-xs font-medium text-[var(--ink)]">
          <span className="inline-flex items-center gap-1.5"><Zap className="w-3.5 h-3.5 text-[var(--ink-muted)]" /> Fast</span>
          <span className="inline-flex items-center gap-1.5"><Shield className="w-3.5 h-3.5 text-[var(--ink-muted)]" /> Safe</span>
          <span className="inline-flex items-center gap-1.5"><Bell className="w-3.5 h-3.5 text-[var(--ink-muted)]" /> Alerts</span>
        </div>
      }
    />
  );
}
