import { SlopCompareStage } from '../../../components/SlopCompareStage';

export function Demo() {
  return (
    <SlopCompareStage
      slop={
        <div className="w-56 p-3 rounded-xl bg-[var(--surface)] shadow-[0_0_0_1px_var(--ring)] font-mono">
          <div className="text-xs font-bold text-[var(--ink)]">RELEASE NOTES</div>
          <p className="text-[10px] text-[var(--ink-muted)] mt-1">
            Updated onboarding guides for new members.
          </p>
        </div>
      }
      crafted={
        <div className="w-56 p-3 rounded-xl bg-[var(--surface)] shadow-[0_0_0_1px_var(--ring)]">
          <div className="text-xs font-semibold text-[var(--ink)]">Release notes</div>
          <p className="text-[11px] text-[var(--ink-muted)] mt-1">
            Run <code className="px-1 rounded bg-[var(--surface-subtle)] text-[10px]">npm run dev</code> locally.
          </p>
        </div>
      }
    />
  );
}
