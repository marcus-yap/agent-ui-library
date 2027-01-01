import { SlopCompareStage } from '../../../components/SlopCompareStage';

export function Demo() {
  return (
    <SlopCompareStage
      slop={
        <div className="w-56 h-24 rounded-xl bg-indigo-950 p-3 flex flex-col items-center justify-center gap-2">
          <span className="text-xs font-semibold text-white">AI Workspace</span>
          <span
            className="px-3.5 py-1 rounded-full text-[11px] font-semibold text-white"
            style={{
              background: 'linear-gradient(90deg, #9333ea, #06b6d4)',
              boxShadow: '0 0 18px rgba(168,85,247,0.6)',
            }}
          >
            Launch Magic
          </span>
        </div>
      }
      crafted={
        <div className="w-56 h-24 rounded-xl bg-[var(--surface)] shadow-[0_0_0_1px_var(--ring)] p-3 flex flex-col items-center justify-center gap-2">
          <span className="text-xs font-semibold text-[var(--ink)]">Workspace</span>
          <span className="px-3.5 py-1 rounded-lg bg-[var(--ink)] text-[var(--bg)] text-[11px] font-medium">
            Open project
          </span>
        </div>
      }
    />
  );
}
