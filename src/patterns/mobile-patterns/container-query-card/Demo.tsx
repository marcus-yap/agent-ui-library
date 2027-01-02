import { useState } from 'react';
import { Bookmark } from 'lucide-react';
import { DemoWidthFrame } from '../../DemoWidthFrame';

export function Demo() {
  const [saved, setSaved] = useState(false);
  return (
    <DemoWidthFrame min={132}>
      <div className="h-[146px] flex items-center">
        <div className="w-full @container">
          <article className="rounded-xl bg-[var(--surface)] shadow-[0_0_0_1px_var(--ring)] overflow-hidden flex flex-col @min-[200px]:flex-row">
            <div
              aria-hidden="true"
              className="h-14 @min-[200px]:h-auto @min-[200px]:w-[76px] @min-[300px]:w-24 shrink-0 bg-[linear-gradient(160deg,#f4b183_0%,#c8644f_45%,#3f4a6b_46%,#26304d_100%)]"
            />
            <div className="min-w-0 flex-1 p-2.5 flex flex-col gap-0.5">
              <h3 className="text-xs font-semibold text-[var(--ink)] truncate">Coast path walk</h3>
              <p className="text-[11px] text-[var(--ink-muted)]">9 km, 3 hours</p>
              <p className="hidden @min-[200px]:line-clamp-2 pt-0.5 text-[11px] leading-snug text-[var(--ink-muted)]">
                Start at the harbour and end at the lighthouse cafe.
              </p>
              <button
                type="button"
                onClick={() => setSaved((s) => !s)}
                className={`mt-1.5 h-6 px-2 self-start @max-[199px]:self-stretch justify-center rounded-md inline-flex items-center gap-1 text-[11px] font-medium transition-colors duration-150 cursor-pointer ${
                  saved
                    ? 'bg-[var(--accent)] text-[var(--on-accent)]'
                    : 'bg-[var(--surface-subtle)] hover:bg-[var(--surface-hover)] text-[var(--ink)]'
                }`}
              >
                <Bookmark aria-hidden="true" className="w-3 h-3" fill={saved ? 'currentColor' : 'none'} />
                {saved ? 'Saved' : 'Save'}
                <span className="sr-only"> Coast path walk</span>
              </button>
            </div>
          </article>
        </div>
      </div>
    </DemoWidthFrame>
  );
}
