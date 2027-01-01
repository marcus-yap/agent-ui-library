import { SlopCompareStage } from '../../../components/SlopCompareStage';

export function Demo() {
  return (
    <SlopCompareStage
      slop={
        <div className="w-56 text-center space-y-1">
          <div className="text-sm font-semibold text-[var(--ink)]">
            Build <em className="font-serif">faster</em> apps with <em className="font-serif">effortless</em> calm
          </div>
          <p className="text-[11px] italic text-[var(--ink-muted)]">
            Designed for modern <span className="font-semibold">creative</span> builders.
          </p>
        </div>
      }
      crafted={
        <div className="w-56 text-center space-y-1">
          <div className="text-sm font-semibold tracking-tight text-[var(--ink)]">
            Build faster apps with calm defaults
          </div>
          <p className="text-[11px] text-[var(--ink-muted)]">
            Designed for frontend teams.
          </p>
        </div>
      }
    />
  );
}
