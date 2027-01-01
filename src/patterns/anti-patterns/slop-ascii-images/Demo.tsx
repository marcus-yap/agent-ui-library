import { SlopCompareStage } from '../../../components/SlopCompareStage';

export function Demo() {
  return (
    <SlopCompareStage
      slop={
        <pre className="w-52 p-2 rounded-lg bg-zinc-950 text-zinc-400 text-[9px] leading-tight font-mono overflow-hidden">
{`  /\\_/\\
 ( o.o )  [AI]
  > ^ <   =====`}
        </pre>
      }
      crafted={
        <div className="w-52 p-3 rounded-xl bg-[var(--surface)] shadow-[0_0_0_1px_var(--ring)] flex items-center justify-between text-xs">
          <span className="font-medium text-[var(--ink)]">Build status</span>
          <span className="text-emerald-700 dark:text-emerald-400 font-medium tabular-nums">100% passing</span>
        </div>
      }
    />
  );
}
