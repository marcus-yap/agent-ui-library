import { SlopCompareStage } from '../../../components/SlopCompareStage';

export function Demo() {
  return (
    <SlopCompareStage
      slop={
        <div className="w-56 flex flex-col items-center gap-2">
          <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-blue-500/15 text-blue-600 dark:text-blue-400 text-[9.5px] font-medium">
            <span className="w-1.5 h-1.5 rounded-full bg-blue-500 animate-ping" />
            Live AI magic
          </span>
          <span className="px-3 py-1 rounded-lg bg-[var(--accent)] text-[var(--on-accent)] text-[10.5px] font-medium animate-bounce">
            Try it now!
          </span>
        </div>
      }
      crafted={
        <div className="w-56 flex flex-col items-center gap-2">
          <span className="text-[10.5px] text-[var(--ink-muted)]">
            Calm at rest · responds on hover
          </span>
          <button
            type="button"
            className="px-3.5 py-1.5 rounded-lg bg-[var(--ink)] text-[var(--bg)] text-[11px] font-medium active:scale-[0.97] transition-transform duration-150 ease-[cubic-bezier(0.22,1,0.36,1)] cursor-pointer"
          >
            Start workspace
          </button>
        </div>
      }
    />
  );
}
