import { SlopCompareStage } from '../../../components/SlopCompareStage';

export function Demo() {
  return (
    <SlopCompareStage
      slop={
        <div
          className="relative w-56 h-24 rounded-xl overflow-hidden flex items-center justify-center"
          style={{ background: 'linear-gradient(135deg, #0ea5e9, #f43f5e, #f59e0b)' }}
        >
          <div className="px-4 py-2 rounded-xl bg-white/20 backdrop-blur-md border border-white/30 text-white/90 text-xs font-medium">
            Low contrast glass
          </div>
        </div>
      }
      crafted={
        <div className="w-56 h-24 rounded-xl bg-[var(--surface)] shadow-[0_0_0_1px_var(--ring)] flex items-center justify-center">
          <div className="text-center">
            <div className="text-xs font-semibold text-[var(--ink)]">Crisp solid card</div>
            <div className="text-[10px] text-[var(--ink-muted)] mt-0.5">Contrast ratio &gt; 10:1</div>
          </div>
        </div>
      }
    />
  );
}
