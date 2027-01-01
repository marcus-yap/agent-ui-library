import { SlopCompareStage } from '../../../components/SlopCompareStage';

export function Demo() {
  return (
    <SlopCompareStage
      slop={
        <div className="w-56 p-3 rounded-xl bg-[var(--surface)] shadow-[0_0_0_1px_var(--ring)]">
          <div className="text-xs font-semibold text-[var(--ink)]">Supercharge your inbox</div>
          <p className="text-[11px] text-[var(--ink-muted)] mt-1">
            Less work, more control. Decide what comes to you.
          </p>
        </div>
      }
      crafted={
        <div className="w-56 p-3 rounded-xl bg-[var(--surface)] shadow-[0_0_0_1px_var(--ring)]">
          <div className="text-xs font-semibold text-[var(--ink)]">Inbox agent</div>
          <p className="text-[11px] text-[var(--ink-muted)] mt-1">
            Sorts emails into receipts, failed payments, and reply drafts.
          </p>
        </div>
      }
    />
  );
}
