import { SlopCompareStage } from '../../../components/SlopCompareStage';

export function Demo() {
  return (
    <SlopCompareStage
      slop={
        <div className="w-56 p-3 rounded-xl bg-[var(--surface)] shadow-[0_0_0_1px_var(--ring)]">
          <div className="text-xl leading-tight font-serif italic text-[var(--ink)]">
            Dashboard Telemetry
          </div>
          <div className="text-[10px] text-[var(--ink-muted)] mt-1">Default AI serif mismatch</div>
        </div>
      }
      crafted={
        <div className="w-56 p-3 rounded-xl bg-[var(--surface)] shadow-[0_0_0_1px_var(--ring)]">
          <div className="text-base font-semibold tracking-tight text-[var(--ink)]">
            System overview
          </div>
          <div className="text-[11px] text-[var(--ink-muted)] mt-0.5">Coherent UI sans hierarchy</div>
        </div>
      }
    />
  );
}
