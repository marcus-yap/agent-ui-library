import { H } from '../ui';
import { Choices, TintedPhoto, useStudio, type LookProps } from './shared';

const MONO = '[font-family:"Martian_Mono",ui-monospace,monospace]';

/** One grid of cells with solid lines. The signal color marks the chosen part. */
export default function Industrial({ industry }: LookProps) {
  const s = useStudio(industry);
  return (
    <div className="h-full p-2.5 @lg:p-4">
      <div className="h-full border border-[var(--t-ink)] grid grid-cols-3 grid-rows-[auto_auto_minmax(0,1fr)_auto_auto] @lg:grid-cols-[1fr_1fr_1fr_1fr_1fr] @lg:grid-rows-[auto_minmax(0,1fr)_auto_auto] divide-[var(--t-ink)]">
        <p className="col-span-3 @lg:col-span-5 px-3 @lg:px-4 min-h-10 flex items-center justify-between gap-3 border-b border-[var(--t-ink)] text-[13px]">
          <span className="font-semibold">{s.business}</span>
          <span className="text-right">{s.fact}</span>
        </p>
        <h3 className={`${H} col-span-3 p-3 @lg:p-4 border-b @lg:border-r border-[var(--t-ink)] text-[28px] @lg:text-[40px] @2xl:text-[48px] leading-[1.02] tracking-[-0.025em]`}>{s.headline}</h3>
        <TintedPhoto industry={industry} color="#F4F4F1" className="relative col-span-3 @lg:col-span-2 border-b border-[var(--t-ink)] grayscale contrast-[1.08]">
          <span className={`${MONO} absolute left-2.5 top-2.5 text-[11px]`}>{s.index + 1}/3</span>
        </TintedPhoto>
        <Choices label={s.question} choices={s.choices} index={s.index} onChoose={s.choose} className="col-span-3 @lg:col-span-5 grid grid-cols-3 border-b border-[var(--t-ink)]" button={(on) => `min-h-[58px] p-2.5 @lg:px-4 text-left border-l first:border-l-0 border-[var(--t-ink)] ${on ? 'bg-[var(--t-accent)] text-[var(--t-on-accent)]' : ''}`}>
          {(choice) => (
            <>
              <span className="block text-[13px] leading-tight font-medium">{choice.label}</span>
              <span className={`${MONO} block mt-1.5 text-[12px] @lg:text-[14px] leading-none`}>{choice.value}</span>
            </>
          )}
        </Choices>
        <p className="col-span-3 p-3 @lg:px-4 min-h-[64px] text-[14px] leading-[1.4] text-pretty self-center" aria-live="polite">{s.line}</p>
        <button type="button" onClick={s.press} className="col-span-3 @lg:col-span-2 min-h-12 px-4 border-t @lg:border-t-0 @lg:border-l border-[var(--t-ink)] bg-[var(--t-accent)] text-[var(--t-on-accent)] text-[15px] font-semibold text-left cursor-pointer active:opacity-85">
          {s.action} <span aria-hidden="true">→</span>
        </button>
      </div>
    </div>
  );
}
