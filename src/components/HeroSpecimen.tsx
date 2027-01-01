import { useState } from 'react';
import { Check, ChevronLeft, ChevronRight, Copy } from 'lucide-react';
import { HERO_PICKS } from '../data/featured';
import { useCopy } from '../hooks/useCopy';
import { PatternDemo } from './PatternDemo';

const ICON_BUTTON =
  'hit-slop-touch w-8 h-8 rounded-full flex items-center justify-center text-[var(--ink-muted)] hover:text-[var(--ink)] hover:bg-[var(--surface-subtle)] active:scale-95 transition-[background-color,color,transform] duration-150 cursor-pointer';

interface HeroSpecimenProps {
  onOpenPattern: (id: string) => void;
}

/** One live pattern to try, with the prompt that builds it. */
export function HeroSpecimen({ onOpenPattern }: HeroSpecimenProps) {
  const [{ index, dir }, setPick] = useState({ index: 0, dir: 0 });
  const { copied, copy, reset } = useCopy();
  const item = HERO_PICKS[index];

  const step = (by: -1 | 1) => {
    setPick({ index: (index + by + HERO_PICKS.length) % HERO_PICKS.length, dir: by });
    reset();
  };

  return (
    <section
      aria-label="Try a pattern"
      className="hero-specimen flex flex-col min-h-0 rounded-[22px] bg-[var(--surface)] shadow-[var(--shadow-card)] p-1.5"
    >
      <div className="flex items-center justify-between gap-2 pl-2.5 pb-1">
        <button
          type="button"
          onClick={() => onOpenPattern(item.id)}
          className="min-w-0 py-1.5 truncate font-display text-[14px] font-semibold tracking-[-0.012em] text-[var(--ink)] hover:text-[var(--accent-text)] transition-colors cursor-pointer"
        >
          <span aria-live="polite">{item.title}</span>
        </button>
        <div className="flex items-center shrink-0">
          <button type="button" onClick={() => step(-1)} aria-label="Previous pattern" className={ICON_BUTTON}>
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button type="button" onClick={() => step(1)} aria-label="Next pattern" className={ICON_BUTTON}>
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Dragging a demo must not pull the page to the next section. */}
      <div
        data-scroll-isolated
        className="relative flex-1 min-h-[112px] rounded-[16px] bg-[var(--stage)] dark:bg-[var(--bg)] overflow-hidden grid place-items-center"
      >
        <div
          key={item.id}
          className={`hero-demo ${dir > 0 ? 'page-scroll-sub-next' : dir < 0 ? 'page-scroll-sub-prev' : ''}`}
        >
          <PatternDemo id={item.id} category={item.category} />
        </div>
      </div>

      <div className="hero-prompt flex items-center gap-3 pl-2.5 pr-1 pt-2 pb-1">
        <p className="flex-1 min-w-0 text-[12px] leading-[1.4] text-[var(--ink-muted)]">{item.prompt}</p>
        <button
          type="button"
          onClick={() => copy(item.prompt)}
          className="shrink-0 h-9 min-w-[124px] px-3.5 rounded-full bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-[var(--on-accent)] text-[13px] font-semibold inline-flex items-center justify-center gap-1.5 active:scale-[0.97] transition-[background-color,transform] duration-150 cursor-pointer"
        >
          {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
          <span aria-live="polite">{copied ? 'Copied' : 'Copy prompt'}</span>
        </button>
      </div>
    </section>
  );
}
