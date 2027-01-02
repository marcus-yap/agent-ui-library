import type { ReactNode } from 'react';
import { ChevronDown, Search } from 'lucide-react';
import { inApp } from '../app/inApp';
import { NAV_ITEMS, type Section } from '../app/routing';
import { LIBRARY_COUNTS } from '../data/counts';
import { HeroSpecimen } from './HeroSpecimen';
import { preloadCommandMenu, preloadSection } from './lazyViews';

interface HeroProps {
  onOpenSection: (id: Section) => void;
  onOpenSearch: () => void;
  onOpenPattern: (id: string) => void;
  onEnterWorkspace: () => void;
}

const SECTION_COUNTS: Record<Section, number> = {
  patterns: LIBRARY_COUNTS.patterns,
  dictionary: LIBRARY_COUNTS.dictionary,
  sound: LIBRARY_COUNTS.sounds,
  styles: LIBRARY_COUNTS.styleKits,
  guidelines: LIBRARY_COUNTS.foundations,
  prompts: LIBRARY_COUNTS.prompts,
  explore: LIBRARY_COUNTS.industries + LIBRARY_COUNTS.websites + LIBRARY_COUNTS.ecosystem,
};

const GLYPH_MOVE = 'transition-[transform,opacity,background-color] duration-200 ease-out motion-reduce:transition-none';

/** A small drawing of what each section holds, in that section's accent color. Each one does its thing on hover. */
const GLYPHS: Record<Section, ReactNode> = {
  patterns: (
    <span
      className={`w-9 h-[22px] rounded-full bg-[var(--accent)] group-hover:bg-[var(--ring-strong)] p-[2px] flex justify-end ${GLYPH_MOVE}`}
    >
      <span className={`w-[18px] h-[18px] rounded-full bg-white shadow-sm group-hover:-translate-x-[14px] ${GLYPH_MOVE}`} />
    </span>
  ),
  dictionary: (
    <span className="grid place-items-center text-[15px] font-semibold tracking-[-0.02em] text-[var(--accent-text)]">
      <span
        className={`col-start-1 row-start-1 line-through decoration-[1.5px] group-hover:opacity-0 group-hover:-translate-y-2 ${GLYPH_MOVE}`}
      >
        pop
      </span>
      <span className={`col-start-1 row-start-1 text-[13px] opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 ${GLYPH_MOVE}`}>
        hierarchy
      </span>
    </span>
  ),
  sound: (
    <span className="h-[22px] flex items-center gap-[3px]">
      {[42, 82, 56, 100, 62].map((height, i) => (
        <span
          key={i}
          className={`w-[3px] rounded-full bg-[var(--accent)] ${i % 2 ? 'group-hover:scale-y-50' : 'group-hover:scale-y-[1.6]'} ${GLYPH_MOVE}`}
          style={{ height: `${height}%`, transitionDelay: `${i * 25}ms` }}
        />
      ))}
    </span>
  ),
  styles: (
    <span className="flex -space-x-1.5">
      {(
        [
          ['#8F3F7A', 'group-hover:-translate-x-1'],
          ['#FF5500', ''],
          ['#3F5E4D', 'group-hover:translate-x-1'],
        ] as const
      ).map(([hex, spread]) => (
        <span
          key={hex}
          className={`w-5 h-5 rounded-full shadow-[0_0_0_1.5px_var(--surface-subtle)] ${spread} ${GLYPH_MOVE}`}
          style={{ backgroundColor: hex }}
        />
      ))}
    </span>
  ),
  guidelines: (
    <span
      className={`font-display text-[19px] leading-none font-semibold tracking-[-0.03em] text-[var(--accent-text)] border-b-[1.5px] border-[var(--accent)] group-hover:scale-110 ${GLYPH_MOVE}`}
    >
      Aa
    </span>
  ),
  prompts: (
    <span className="w-8 h-[22px] rounded-[6px] bg-[#1d1d1f] dark:bg-black text-[#43d16a] font-mono text-[12px] leading-[21px] text-center">
      <span className={`inline-block group-hover:translate-x-[3px] ${GLYPH_MOVE}`}>&gt;_</span>
    </span>
  ),
  explore: (
    <span
      className={`w-8 h-[22px] rounded-[5px] bg-[var(--surface)] shadow-[0_0_0_1.5px_var(--accent)] p-[4px] flex flex-col gap-[3px] group-hover:-translate-y-0.5 ${GLYPH_MOVE}`}
    >
      <span className={`h-[3px] w-2.5 rounded-full bg-[var(--accent)] origin-left group-hover:scale-x-[2.2] ${GLYPH_MOVE}`} />
      <span className="flex-1 rounded-[2px] bg-[var(--accent-soft)]" />
    </span>
  ),
};

const TILE =
  'group min-w-0 py-2.5 rounded-[14px] bg-[var(--surface-subtle)] hover:bg-[var(--surface-hover)] flex flex-col items-center justify-center text-center active:scale-[0.97] transition-[background-color,transform] duration-150 cursor-pointer';

function TileContent({ glyph, label, note }: { glyph: ReactNode; label: string; note: ReactNode }) {
  return (
    <>
      <span aria-hidden="true" className="h-6 flex items-center justify-center">
        {glyph}
      </span>
      <span className="mt-1.5 max-w-full truncate text-[12.5px] leading-[1.25] font-medium tracking-[-0.01em] text-[var(--ink)]">
        {label}
      </span>
      <span className="text-[11.5px] leading-[1.25] tabular-nums text-[var(--ink-muted)]">{note}</span>
    </>
  );
}

/**
 * Full-viewport intro: one pattern to try, and a way into every section.
 * `src/app/heroBoundary.ts` sets `data-pull` and `--pull` on it while the visitor pushes past its edge.
 */
export function Hero({ onOpenSection, onOpenSearch, onOpenPattern, onEnterWorkspace }: HeroProps) {
  return (
    <section id="home-banner" className="min-h-[100dvh] flex flex-col pt-[52px] pb-2.5">
      <div className="hero-layout flex-1 min-h-0">
        <div className="hero-intro">
          <h1 className="hero-title font-display font-semibold text-[var(--ink)] text-balance">Good UI, ready to paste.</h1>
          <p className="hero-lead text-[var(--ink-muted)] text-pretty">
            Try a pattern. Copy its prompt into your coding agent.
          </p>
        </div>

        <HeroSpecimen onOpenPattern={onOpenPattern} />

        <nav aria-label="Library sections" className="hero-index grid grid-cols-4 gap-1.5 sm:gap-2">
          {NAV_ITEMS.map(({ id, label, href }) => (
            <a
              key={id}
              href={href}
              data-section={id}
              onClick={inApp(() => onOpenSection(id))}
              onPointerEnter={preloadSection[id]}
              className={TILE}
            >
              <TileContent glyph={GLYPHS[id]} label={label} note={SECTION_COUNTS[id]} />
            </a>
          ))}
          <button
            type="button"
            onClick={onOpenSearch}
            onPointerEnter={preloadCommandMenu}
            className={TILE}
          >
            <TileContent glyph={<Search className={`w-5 h-5 text-[var(--ink)] group-hover:scale-110 group-hover:-rotate-12 ${GLYPH_MOVE}`} />} label="Search" note="Everything" />
          </button>
        </nav>
      </div>

      <button
        type="button"
        onClick={onEnterWorkspace}
        className="hero-cue group relative mt-3 mx-auto px-3 py-1 inline-flex flex-col items-center gap-0.5 text-[12px] font-medium text-[var(--ink-subtle)] hover:text-[var(--ink)] transition-colors cursor-pointer"
      >
        <span className="inline-grid text-center">
          <span className="hero-cue-rest col-start-1 row-start-1">Browse all patterns</span>
          <span aria-hidden="true" className="hero-cue-pull col-start-1 row-start-1">
            Keep scrolling to enter
          </span>
        </span>
        <ChevronDown className="hero-cue-arrow w-4 h-4 transition-transform duration-200 group-hover:translate-y-0.5" />
        <span aria-hidden="true" className="hero-cue-bar" />
      </button>
    </section>
  );
}
