import { ChevronDown } from 'lucide-react';
import type { Section } from '../app/routing';
import { LIBRARY_COUNTS } from '../data/counts';
import { preloadSection } from './lazyViews';

interface HeroProps {
  section: Section;
  /** 0 to 1: how far the visitor has pulled toward the workspace. */
  heroPull: number;
  onOpenSection: (id: Section) => void;
  onOpenPatterns: () => void;
  onEnterWorkspace: () => void;
}

/** Full-viewport intro with one tile per section. */
export function Hero({ section, heroPull, onOpenSection, onOpenPatterns, onEnterWorkspace }: HeroProps) {
  return (
    <section
      id="home-banner"
      className="min-h-[100dvh] flex flex-col justify-between pt-16 pb-8 sm:pb-10 text-center"
    >
      <div
        className="flex-1 flex flex-col justify-center will-change-transform"
        style={{
          transform: heroPull > 0 ? `translateY(${-heroPull * 22}px) scale(${1 - heroPull * 0.024})` : undefined,
          opacity: heroPull > 0 ? 1 - heroPull * 0.14 : undefined,
          transition: heroPull === 0 ? 'transform 260ms cubic-bezier(0.22, 1, 0.36, 1), opacity 220ms ease-out' : 'none',
        }}
      >
        <h1 className="font-display text-[30px] sm:text-[48px] lg:text-[56px] font-semibold tracking-[-0.036em] leading-[1.04] text-[var(--ink)] max-w-3xl mx-auto text-balance">
          UI craft, sound, and platform HIGs.
        </h1>
        <p className="mt-2.5 sm:mt-3.5 text-[14.5px] sm:text-[17px] leading-[1.47] tracking-[-0.011em] text-[var(--ink-muted)] max-w-[46ch] mx-auto text-pretty">
          Live UI craft. Copy straight into any agent.
        </p>

        {/* 7-Card Zero-Orphan Studio Bento Grid */}
        <div
          aria-label="Library overview"
          className="mt-7 sm:mt-9 grid grid-cols-2 lg:grid-cols-12 gap-2.5 sm:gap-3.5 max-w-5xl mx-auto w-full text-left"
        >
          {/* 1. Patterns */}
          <button
            type="button"
            onClick={onOpenPatterns}
            onPointerEnter={preloadSection.patterns}
            aria-pressed={section === 'patterns'}
            className={`col-span-2 lg:col-span-4 group rounded-[16px] sm:rounded-[18px] p-3 sm:p-4 flex flex-col justify-between gap-2.5 sm:gap-3.5 text-left transition-[background-color,box-shadow,transform] duration-200 active:scale-[0.99] cursor-pointer ${
              section === 'patterns'
                ? 'bg-[var(--accent-soft)]/55 shadow-[inset_0_0_0_1.5px_var(--accent)]'
                : 'bg-[var(--surface-subtle)] hover:bg-[var(--surface-hover)]/80'
            }`}
          >
            <div className="h-9 sm:h-11 flex items-center justify-between gap-3" aria-hidden="true">
              <div className="w-10 sm:w-11 h-5 sm:h-6 rounded-full bg-[#0071E3] p-[2px] flex items-center shadow-inner shrink-0">
                <span className="w-4 sm:w-5 h-4 sm:h-5 rounded-full bg-white shadow-sm translate-x-[18px] group-hover:translate-x-[20px] transition-transform duration-200 ease-out" />
              </div>
              <div className="hidden sm:block flex-1 space-y-1.5 max-w-[104px]">
                <div className="h-1.5 rounded-full bg-[var(--ring-strong)] overflow-hidden">
                  <div className="h-full w-3/4 rounded-full bg-[var(--ink)]/65 group-hover:w-full transition-[width] duration-300 ease-out" />
                </div>
                <div className="h-1.5 rounded-full bg-[var(--ring-strong)] overflow-hidden">
                  <div className="h-full w-1/2 rounded-full bg-[#0071E3]/80 group-hover:w-4/5 transition-[width] duration-300 ease-out" />
                </div>
              </div>
            </div>
            <div className="space-y-0.5">
              <div className="flex items-baseline justify-between gap-1.5">
                <span className="font-display text-[13.5px] sm:text-[15px] font-semibold tracking-[-0.015em] text-[var(--ink)] truncate">
                  Patterns
                </span>
                <span className="text-[11.5px] sm:text-[12px] font-semibold tabular-nums text-[#0060C2] dark:text-[#62B1FF] shrink-0">
                  {LIBRARY_COUNTS.patterns}
                </span>
              </div>
              <p className="text-[11.5px] sm:text-[12.5px] text-[var(--ink-muted)] truncate">
                Controls, motion &amp; anti-slop
              </p>
            </div>
          </button>

          {/* 2. Dictionary */}
          <button
            type="button"
            onClick={() => onOpenSection('dictionary')}
            onPointerEnter={preloadSection.dictionary}
            aria-pressed={section === 'dictionary'}
            className={`lg:col-span-4 group rounded-[16px] sm:rounded-[18px] p-3 sm:p-4 flex flex-col justify-between gap-2.5 sm:gap-3.5 text-left transition-[background-color,box-shadow,transform] duration-200 active:scale-[0.99] cursor-pointer ${
              section === 'dictionary'
                ? 'bg-[var(--accent-soft)]/55 shadow-[inset_0_0_0_1.5px_var(--accent)]'
                : 'bg-[var(--surface-subtle)] hover:bg-[var(--surface-hover)]/80'
            }`}
          >
            <div className="h-9 sm:h-11 flex items-center" aria-hidden="true">
              <div className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-full bg-[var(--surface)] shadow-[0_1px_3px_rgba(0,0,0,0.06),0_0_0_0.5px_var(--ring)] text-[10.5px] max-w-full overflow-hidden">
                <span className="text-[var(--ink-subtle)] line-through truncate">&ldquo;make it pop&rdquo;</span>
                <span className="text-[var(--ink-subtle)]">→</span>
                <span className="font-semibold text-[#B82E48] dark:text-[#FF8098] whitespace-nowrap">Optical</span>
              </div>
            </div>
            <div className="space-y-0.5">
              <div className="flex items-baseline justify-between gap-1.5">
                <span className="font-display text-[13.5px] sm:text-[15px] font-semibold tracking-[-0.015em] text-[var(--ink)] truncate">
                  Dictionary
                </span>
                <span className="text-[11.5px] sm:text-[12px] font-semibold tabular-nums text-[#B82E48] dark:text-[#FF8098] shrink-0">
                  {LIBRARY_COUNTS.dictionary}
                </span>
              </div>
              <p className="text-[11.5px] sm:text-[12.5px] text-[var(--ink-muted)] truncate">
                Exact UI terms agents know
              </p>
            </div>
          </button>

          {/* 3. Sound */}
          <button
            type="button"
            onClick={() => onOpenSection('sound')}
            onPointerEnter={preloadSection.sound}
            aria-pressed={section === 'sound'}
            className={`lg:col-span-4 group rounded-[16px] sm:rounded-[18px] p-3 sm:p-4 flex flex-col justify-between gap-2.5 sm:gap-3.5 text-left transition-[background-color,box-shadow,transform] duration-200 active:scale-[0.99] cursor-pointer ${
              section === 'sound'
                ? 'bg-[var(--accent-soft)]/55 shadow-[inset_0_0_0_1.5px_var(--accent)]'
                : 'bg-[var(--surface-subtle)] hover:bg-[var(--surface-hover)]/80'
            }`}
          >
            <div className="h-9 sm:h-11 flex items-center gap-2.5" aria-hidden="true">
              <div className="flex items-center gap-[3px] h-7">
                {[40, 82, 56, 100, 62].map((h, i) => (
                  <span
                    key={i}
                    className="w-[3px] rounded-full bg-[#C85A17] dark:bg-[#FF9248] group-hover:scale-y-125 transition-transform duration-200"
                    style={{ height: `${h}%`, transitionDelay: `${i * 25}ms` }}
                  />
                ))}
              </div>
              <span className="hidden sm:inline-flex px-2 py-0.5 rounded-full bg-[var(--surface)] shadow-[0_0_0_0.5px_var(--ring)] text-[10px] font-mono text-[var(--ink-muted)]">
                18ms · Web Audio
              </span>
            </div>
            <div className="space-y-0.5">
              <div className="flex items-baseline justify-between gap-1.5">
                <span className="font-display text-[13.5px] sm:text-[15px] font-semibold tracking-[-0.015em] text-[var(--ink)] truncate">
                  Sound
                </span>
                <span className="text-[11.5px] sm:text-[12px] font-semibold tabular-nums text-[#B24C10] dark:text-[#FFA262] shrink-0">
                  {LIBRARY_COUNTS.sounds}
                </span>
              </div>
              <p className="text-[11.5px] sm:text-[12.5px] text-[var(--ink-muted)] truncate">
                Clicks, pops, ticks &amp; chimes
              </p>
            </div>
          </button>

          {/* 4. Styles */}
          <button
            type="button"
            onClick={() => onOpenSection('styles')}
            onPointerEnter={preloadSection.styles}
            aria-pressed={section === 'styles'}
            className={`lg:col-span-3 group rounded-[16px] sm:rounded-[18px] p-3 sm:p-4 flex flex-col justify-between gap-2.5 sm:gap-3.5 text-left transition-[background-color,box-shadow,transform] duration-200 active:scale-[0.99] cursor-pointer ${
              section === 'styles'
                ? 'bg-[var(--accent-soft)]/55 shadow-[inset_0_0_0_1.5px_var(--accent)]'
                : 'bg-[var(--surface-subtle)] hover:bg-[var(--surface-hover)]/80'
            }`}
          >
            <div className="h-9 sm:h-11 flex items-center gap-2" aria-hidden="true">
              <div className="flex items-center -space-x-1">
                {['#8F3F7A', '#FF2E93', '#FF5500', '#3F5E4D'].map((hex, idx) => (
                  <span
                    key={hex}
                    className="w-5 h-5 sm:w-6 sm:h-6 rounded-full shadow-[0_0_0_1.5px_var(--surface-subtle)] transition-transform duration-200 group-hover:translate-x-0.5"
                    style={{ backgroundColor: hex, transitionDelay: `${idx * 25}ms` }}
                  />
                ))}
              </div>
              <svg viewBox="0 0 36 18" className="hidden sm:block w-9 h-4 ml-1 overflow-visible">
                <path d="M1,16 C10,16 10,2 35,2" fill="none" stroke="#8F3F7A" strokeWidth="2.2" strokeLinecap="round" />
              </svg>
            </div>
            <div className="space-y-0.5">
              <div className="flex items-baseline justify-between gap-1.5">
                <span className="font-display text-[13.5px] sm:text-[15px] font-semibold tracking-[-0.015em] text-[var(--ink)] truncate">
                  Styles
                </span>
                <span className="text-[11px] sm:text-[12px] font-semibold tabular-nums text-[#7E346B] dark:text-[#E193CF] shrink-0">
                  {LIBRARY_COUNTS.styleKits}
                </span>
              </div>
              <p className="text-[11.5px] sm:text-[12.5px] text-[var(--ink-muted)] truncate">
                Kits, fonts &amp; OKLCH
              </p>
            </div>
          </button>

          {/* 5. Guidelines */}
          <button
            type="button"
            onClick={() => onOpenSection('guidelines')}
            onPointerEnter={preloadSection.guidelines}
            aria-pressed={section === 'guidelines'}
            className={`lg:col-span-3 group rounded-[16px] sm:rounded-[18px] p-3 sm:p-4 flex flex-col justify-between gap-2.5 sm:gap-3.5 text-left transition-[background-color,box-shadow,transform] duration-200 active:scale-[0.99] cursor-pointer ${
              section === 'guidelines'
                ? 'bg-[var(--accent-soft)]/55 shadow-[inset_0_0_0_1.5px_var(--accent)]'
                : 'bg-[var(--surface-subtle)] hover:bg-[var(--surface-hover)]/80'
            }`}
          >
            <div className="h-9 sm:h-11 flex items-center gap-2" aria-hidden="true">
              <span className="w-9 sm:w-11 h-8 sm:h-10 rounded-[10px] sm:rounded-[11px] bg-[var(--surface)] shadow-[0_1px_3px_rgba(0,0,0,0.08),0_0_0_0.5px_var(--ring)] flex items-center justify-center font-display text-[16px] sm:text-[19px] font-semibold tracking-[-0.03em] text-[var(--ink)] group-hover:scale-[1.04] transition-transform duration-200">
                Aa
              </span>
              <span className="hidden sm:inline-flex px-2.5 py-1 rounded-full bg-[var(--surface)]/85 backdrop-blur-md shadow-[0_1px_3px_rgba(0,0,0,0.06),0_0_0_0.5px_var(--ring)] text-[10.5px] font-medium text-[var(--ink-muted)]">
                44×44pt · AA
              </span>
            </div>
            <div className="space-y-0.5">
              <div className="flex items-baseline justify-between gap-1.5">
                <span className="font-display text-[13.5px] sm:text-[15px] font-semibold tracking-[-0.015em] text-[var(--ink)] truncate">
                  Guidelines
                </span>
                <span className="text-[11.5px] sm:text-[12px] font-semibold tabular-nums text-[#0B6B5C] dark:text-[#4DD8C2] shrink-0">
                  {LIBRARY_COUNTS.foundations}
                </span>
              </div>
              <p className="text-[11.5px] sm:text-[12.5px] text-[var(--ink-muted)] truncate">
                HIG, M3, Fluent &amp; WCAG
              </p>
            </div>
          </button>

          {/* 6. Prompts */}
          <button
            type="button"
            onClick={() => onOpenSection('prompts')}
            onPointerEnter={preloadSection.prompts}
            aria-pressed={section === 'prompts'}
            className={`lg:col-span-3 group rounded-[16px] sm:rounded-[18px] p-3 sm:p-4 flex flex-col justify-between gap-2.5 sm:gap-3.5 text-left transition-[background-color,box-shadow,transform] duration-200 active:scale-[0.99] cursor-pointer ${
              section === 'prompts'
                ? 'bg-[var(--accent-soft)]/55 shadow-[inset_0_0_0_1.5px_var(--accent)]'
                : 'bg-[var(--surface-subtle)] hover:bg-[var(--surface-hover)]/80'
            }`}
          >
            <div className="h-9 sm:h-11 flex items-center" aria-hidden="true">
              <div className="w-full px-2.5 sm:px-3 py-1.5 sm:py-2 rounded-[9px] sm:rounded-[10px] bg-[#1d1d1f] text-[#f5f5f7] font-mono text-[9.5px] sm:text-[10.5px] flex items-center gap-1.5 shadow-[inset_0_0_0_1px_rgba(255,255,255,0.08)]">
                <span className="text-[#43D16A]">›</span>
                <span className="truncate">DESIGN.md · Unslop</span>
              </div>
            </div>
            <div className="space-y-0.5">
              <div className="flex items-baseline justify-between gap-1.5">
                <span className="font-display text-[13.5px] sm:text-[15px] font-semibold tracking-[-0.015em] text-[var(--ink)] truncate">
                  Prompts
                </span>
                <span className="text-[11.5px] sm:text-[12px] font-semibold tabular-nums text-[#196B2E] dark:text-[#56D779] shrink-0">
                  {LIBRARY_COUNTS.prompts}
                </span>
              </div>
              <p className="text-[11.5px] sm:text-[12.5px] text-[var(--ink-muted)] truncate">
                Copy-ready workflows
              </p>
            </div>
          </button>

          {/* 7. Explore */}
          <button
            type="button"
            onClick={() => onOpenSection('explore')}
            onPointerEnter={preloadSection.explore}
            aria-pressed={section === 'explore'}
            className={`lg:col-span-3 group rounded-[16px] sm:rounded-[18px] p-3 sm:p-4 flex flex-col justify-between gap-2.5 sm:gap-3.5 text-left transition-[background-color,box-shadow,transform] duration-200 active:scale-[0.99] cursor-pointer ${
              section === 'explore'
                ? 'bg-[var(--accent-soft)]/55 shadow-[inset_0_0_0_1.5px_var(--accent)]'
                : 'bg-[var(--surface-subtle)] hover:bg-[var(--surface-hover)]/80'
            }`}
          >
            <div className="h-9 sm:h-11 flex items-center" aria-hidden="true">
              <div className="w-full h-8 sm:h-9 rounded-[9px] bg-[var(--surface)] shadow-[0_1px_3px_rgba(0,0,0,0.06),0_0_0_0.5px_var(--ring)] px-2 sm:px-2.5 flex flex-col justify-center gap-1.5 group-hover:-translate-y-0.5 transition-transform duration-200">
                <div className="flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#ff5f57]" />
                  <span className="w-1.5 h-1.5 rounded-full bg-[#febc2e]" />
                  <span className="w-1.5 h-1.5 rounded-full bg-[#28c840]" />
                  <span className="ml-1.5 h-1.5 flex-1 rounded-full bg-[var(--ring-strong)]" />
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="h-1.5 w-8 rounded-full bg-[var(--accent)]/80" />
                  <span className="h-1.5 flex-1 rounded-full bg-[var(--ring)]" />
                </div>
              </div>
            </div>
            <div className="space-y-0.5">
              <div className="flex items-baseline justify-between gap-1.5">
                <span className="font-display text-[13.5px] sm:text-[15px] font-semibold tracking-[-0.015em] text-[var(--ink)] truncate">
                  Explore
                </span>
                <span className="text-[11.5px] sm:text-[12px] font-semibold tabular-nums text-[#384EC0] dark:text-[#92A4FF] shrink-0">
                  {LIBRARY_COUNTS.websites + LIBRARY_COUNTS.ecosystem}
                </span>
              </div>
              <p className="text-[11.5px] sm:text-[12.5px] text-[var(--ink-muted)] truncate">
                Websites &amp; tools
              </p>
            </div>
          </button>
        </div>
      </div>

      <div className="pt-5 sm:pt-7 flex flex-col items-center gap-2">
        <button
          type="button"
          onClick={onEnterWorkspace}
          className="group inline-flex flex-col items-center gap-1.5 text-[12px] font-medium text-[var(--ink-subtle)] hover:text-[var(--ink)] transition-colors cursor-pointer"
        >
          <span>{heroPull > 0.05 ? 'Keep scrolling to enter' : 'Scroll to explore'}</span>
          <ChevronDown
            className="w-4 h-4 transition-transform duration-200 group-hover:translate-y-0.5"
            style={{
              transform: heroPull > 0 ? `translateY(${heroPull * 4}px)` : undefined,
            }}
          />
        </button>
        <div aria-hidden="true" className="w-24 h-[2px] rounded-full bg-[var(--ring)] overflow-hidden">
          <div
            className="h-full bg-[var(--accent)] origin-left transition-transform duration-75"
            style={{ transform: `scaleX(${heroPull})` }}
          />
        </div>
      </div>
    </section>
  );
}
