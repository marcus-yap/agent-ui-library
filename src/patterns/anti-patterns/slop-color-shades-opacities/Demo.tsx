import { SlopCompareStage } from '../../../components/SlopCompareStage';

export function Demo() {
  return (
    <SlopCompareStage
      slop={
        <div className="w-56 grid grid-cols-4 gap-1.5">
          {['bg-purple-500/20 text-purple-600', 'bg-teal-500/20 text-teal-600', 'bg-amber-500/25 text-amber-700', 'bg-pink-500/20 text-pink-600'].map((c, i) => (
            <div key={i} className={`h-12 rounded-lg ${c} flex items-center justify-center text-[10px] font-semibold`}>
              {['A', 'B', 'C', 'D'][i]}
            </div>
          ))}
        </div>
      }
      crafted={
        <div className="w-56 grid grid-cols-4 gap-1.5">
          {['A', 'B', 'C', 'D'].map((lbl, i) => (
            <div
              key={lbl}
              className={`h-12 rounded-lg flex items-center justify-center text-[10px] font-semibold ${
                i === 0
                  ? 'bg-[var(--accent)] text-[var(--on-accent)]'
                  : 'bg-[var(--surface)] text-[var(--ink-muted)] shadow-[0_0_0_1px_var(--ring)]'
              }`}
            >
              {lbl}
            </div>
          ))}
        </div>
      }
    />
  );
}
