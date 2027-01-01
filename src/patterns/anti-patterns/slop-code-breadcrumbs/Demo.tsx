import { SlopCompareStage } from '../../../components/SlopCompareStage';

export function Demo() {
  return (
    <SlopCompareStage
      slop={
        <div className="w-56 p-3 rounded-xl bg-[var(--surface)] shadow-[0_0_0_1px_var(--ring)]">
          <div className="text-[9px] font-mono text-[var(--ink-subtle)]">src / core / auth / refresh.py</div>
          <div className="text-xs font-semibold text-[var(--ink)] mt-1">Team scheduling</div>
        </div>
      }
      crafted={
        <div className="w-56 p-3 rounded-xl bg-[var(--surface)] shadow-[0_0_0_1px_var(--ring)]">
          <div className="text-xs font-semibold text-[var(--ink)]">Team scheduling</div>
          <div className="text-[11px] text-[var(--ink-muted)] mt-0.5">Share weekly availability links.</div>
        </div>
      }
    />
  );
}
