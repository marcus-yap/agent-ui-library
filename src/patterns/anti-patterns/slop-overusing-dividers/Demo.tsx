import { SlopCompareStage } from '../../../components/SlopCompareStage';

export function Demo() {
  return (
    <SlopCompareStage
      slop={
        <div className="w-52 rounded-xl bg-[var(--surface)] border border-zinc-300 dark:border-zinc-700 text-xs">
          {['Profile', 'Billing', 'Team', 'Keys'].map((r, i) => (
            <div key={r} className={`px-3 py-1.5 text-[var(--ink)] ${i < 3 ? 'border-b border-zinc-300 dark:border-zinc-700' : ''}`}>
              {r}
            </div>
          ))}
        </div>
      }
      crafted={
        <div className="w-52 p-2.5 rounded-xl bg-[var(--surface)] shadow-[0_0_0_1px_var(--ring)] space-y-1.5 text-xs">
          {['Profile', 'Billing', 'Team', 'Keys'].map((r) => (
            <div key={r} className="px-2 py-0.5 text-[var(--ink)]">
              {r}
            </div>
          ))}
        </div>
      }
    />
  );
}
