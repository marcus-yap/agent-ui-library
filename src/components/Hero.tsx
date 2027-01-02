import type { ReactNode } from 'react';
import { ChevronDown, Search } from 'lucide-react';
import { inApp } from '../app/inApp';
import { NAV_ITEMS, type Section } from '../app/routing';
import { LIBRARY_COUNTS } from '../data/counts';
import { HeroSpecimen } from './HeroSpecimen';
import { preloadCommandMenu, preloadSection } from './lazyViews';

interface HeroProps {
  /** 0 to 1: how far the visitor has pulled toward the workspace. */
  heroPull: number;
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
  explore: LIBRARY_COUNTS.websites + LIBRARY_COUNTS.ecosystem,
};

/** A small drawing of what each section holds, in that section's accent color. */
const GLYPHS: Record<Section, ReactNode> = {
  patterns: (
    <span className="w-9 h-[22px] rounded-full bg-[var(--accent)] p-[2px] flex justify-end">
      <span className="w-[18px] h-[18px] rounded-full bg-white shadow-sm" />
    </span>
  ),
  dictionary: (
    <span className="text-[15px] font-semibold tracking-[-0.02em] text-[var(--accent-text)] line-through decoration-[1.5px]">
      pop
    </span>
  ),
  sound: (
    <span className="h-[22px] flex items-center gap-[3px]">
      {[42, 82, 56, 100, 62].map((height, i) => (
        <span key={i} className="w-[3px] rounded-full bg-[var(--accent)]" style={{ height: `${height}%` }} />
      ))}
    </span>
  ),
  styles: (
    <span className="flex -space-x-1.5">
      {['#8F3F7A', '#FF5500', '#3F5E4D'].map((hex) => (
        <span
          key={hex}
          className="w-5 h-5 rounded-full shadow-[0_0_0_1.5px_var(--surface-subtle)]"
          style={{ backgroundColor: hex }}
        />
      ))}
    </span>
  ),
  guidelines: (
    <span className="font-display text-[19px] leading-none font-semibold tracking-[-0.03em] text-[var(--accent-text)] border-b-[1.5px] border-[var(--accent)]">
      Aa
    </span>
  ),
  prompts: (
    <span className="w-8 h-[22px] rounded-[6px] bg-[#1d1d1f] dark:bg-black text-[#43d16a] font-mono text-[12px] leading-[21px] text-center">
      &gt;_
    </span>
  ),
  explore: (
    <span className="w-8 h-[22px] rounded-[5px] bg-[var(--surface)] shadow-[0_0_0_1.5px_var(--accent)] p-[4px] flex flex-col gap-[3px]">
      <span className="h-[3px] w-2.5 rounded-full bg-[var(--accent)]" />
      <span className="flex-1 rounded-[2px] bg-[var(--accent-soft)]" />
    </span>
  ),
};

const TILE =
  'min-w-0 py-2.5 rounded-[14px] bg-[var(--surface-subtle)] hover:bg-[var(--surface-hover)] flex flex-col items-center justify-center text-center active:scale-[0.97] transition-[background-color,transform] duration-150 cursor-pointer';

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

/** Full-viewport intro: one pattern to try, and a way into every section. */
export function Hero({ heroPull, onOpenSection, onOpenSearch, onOpenPattern, onEnterWorkspace }: HeroProps) {
  return (
    <section id="home-banner" className="min-h-[100dvh] flex flex-col pt-[52px] pb-2.5">
      <div
        className="hero-layout flex-1 min-h-0"
        style={{
          transform: heroPull > 0 ? `translateY(${-heroPull * 22}px) scale(${1 - heroPull * 0.024})` : undefined,
          opacity: heroPull > 0 ? 1 - heroPull * 0.14 : undefined,
          transition: heroPull === 0 ? 'transform 260ms cubic-bezier(0.22, 1, 0.36, 1), opacity 220ms ease-out' : 'none',
        }}
      >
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
            <TileContent glyph={<Search className="w-5 h-5 text-[var(--ink)]" />} label="Search" note="Everything" />
          </button>
        </nav>
      </div>

      <button
        type="button"
        onClick={onEnterWorkspace}
        className="hero-cue group mt-3 mx-auto px-3 py-1 inline-flex flex-col items-center gap-0.5 text-[12px] font-medium text-[var(--ink-subtle)] hover:text-[var(--ink)] transition-colors cursor-pointer"
      >
        <span>{heroPull > 0.05 ? 'Keep scrolling to enter' : 'Browse all patterns'}</span>
        <ChevronDown
          className="w-4 h-4 transition-transform duration-200 group-hover:translate-y-0.5"
          style={{ transform: heroPull > 0 ? `translateY(${heroPull * 4}px)` : undefined }}
        />
      </button>
    </section>
  );
}
