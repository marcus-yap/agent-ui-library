import { SlopCompareStage } from '../../../components/SlopCompareStage';

export function Demo() {
  return (
    <SlopCompareStage
      slop={
        <div className="w-56 p-3 rounded-xl bg-[var(--surface)] shadow-[0_0_0_1px_var(--ring)] space-y-2">
          <div className="text-xs font-semibold text-[var(--ink)]">Deploy workflow</div>
          <div className="flex flex-wrap gap-1">
            {['NEW', 'AI', 'FAST', 'BETA', 'PRO', 'v2.1'].map((t, i) => (
              <span
                key={t}
                className={`px-1.5 py-0.5 rounded-full text-[9px] font-semibold ${
                  [
                    'bg-purple-100 text-purple-700',
                    'bg-blue-100 text-blue-700',
                    'bg-emerald-100 text-emerald-700',
                    'bg-amber-100 text-amber-700',
                    'bg-rose-100 text-rose-700',
                    'bg-cyan-100 text-cyan-700',
                  ][i]
                }`}
              >
                {t}
              </span>
            ))}
          </div>
        </div>
      }
      crafted={
        <div className="w-56 p-3 rounded-xl bg-[var(--surface)] shadow-[0_0_0_1px_var(--ring)] space-y-1">
          <div className="text-xs font-semibold text-[var(--ink)]">Deploy workflow</div>
          <p className="text-[11px] text-[var(--ink-muted)]">Actions · Updated 2d ago · v2.1</p>
        </div>
      }
    />
  );
}
