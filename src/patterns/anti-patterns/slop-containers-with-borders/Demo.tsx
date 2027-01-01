import { SlopCompareStage } from '../../../components/SlopCompareStage';

export function Demo() {
  return (
    <SlopCompareStage
      slop={
        <div className="w-56 p-2 rounded-xl border border-zinc-400 dark:border-zinc-600">
          <div className="p-2 rounded-lg border border-zinc-400 dark:border-zinc-600">
            <div className="p-2 rounded-md border border-zinc-400 dark:border-zinc-600 text-[11px] text-[var(--ink)]">
              Box inside box inside box
            </div>
          </div>
        </div>
      }
      crafted={
        <div className="w-56 p-3.5 rounded-xl bg-[var(--surface)] shadow-[0_0_0_1px_var(--ring)]">
          <div className="text-xs font-semibold text-[var(--ink)]">Billing</div>
          <p className="text-[11px] text-[var(--ink-muted)] mt-1">Next invoice arrives Jan 12.</p>
        </div>
      }
    />
  );
}
