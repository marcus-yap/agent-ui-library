import type { KeyboardEvent, RefObject } from 'react';
import { Moon, Search, Sun, Volume2, VolumeX } from 'lucide-react';
import { NAV_ITEMS, SECTION_ORDER, type Section } from '../app/routing';
import { useSlidingThumb } from '../hooks/useSlidingThumb';
import { GlassIslandActionGroup } from './GlassIslandActionGroup';
import { preloadCommandMenu, preloadSection } from './lazyViews';

type TabRefs = RefObject<Partial<Record<Section, HTMLButtonElement | null>>>;

interface NavProps {
  section: Section;
  inWorkspace: boolean;
  onNavigate: (id: Section) => void;
  onOpenSearch: () => void;
}

interface ControlProps {
  dark: boolean;
  soundEnabled: boolean;
  toggleTheme: () => void;
  toggleSound: () => void;
}

/** Arrow keys, Home, and End move between tabs (WAI-ARIA tabs pattern). */
function handleTabKeyDown(e: KeyboardEvent, current: Section, refs: TabRefs, onNavigate: (id: Section) => void) {
  const last = SECTION_ORDER.length - 1;
  const index = SECTION_ORDER.indexOf(current);
  const target = {
    ArrowRight: index === last ? 0 : index + 1,
    ArrowLeft: index === 0 ? last : index - 1,
    Home: 0,
    End: last,
  }[e.key];
  if (target === undefined) return;
  e.preventDefault();
  onNavigate(SECTION_ORDER[target]);
  refs.current[SECTION_ORDER[target]]?.focus();
}

function ThemeGlyph({ dark }: { dark: boolean }) {
  return (
    <>
      <Sun
        className={`w-3.5 h-3.5 absolute transition-[opacity,transform,filter] duration-200 ease-out ${
          dark ? 'opacity-100 scale-100 rotate-0 blur-0' : 'opacity-0 scale-75 -rotate-45 blur-[3px]'
        }`}
      />
      <Moon
        className={`w-3.5 h-3.5 absolute transition-[opacity,transform,filter] duration-200 ease-out ${
          dark ? 'opacity-0 scale-75 rotate-45 blur-[3px]' : 'opacity-100 scale-100 rotate-0 blur-0'
        }`}
      />
    </>
  );
}

/** Logo and quick controls over the hero. On phones they stay visible in the workspace. */
export function CornerChrome({
  inWorkspace,
  dark,
  soundEnabled,
  toggleTheme,
  toggleSound,
  onHome,
  onOpenSearch,
}: ControlProps & { inWorkspace: boolean; onHome: () => void; onOpenSearch: () => void }) {
  return (
    <div
      className={`fixed top-0 inset-x-0 z-30 h-14 px-4 sm:px-6 lg:px-8 flex items-center justify-between pointer-events-none transition-[opacity,transform] duration-200 ${
        inWorkspace ? 'md:opacity-0 md:-translate-y-2 md:pointer-events-none' : 'opacity-100 translate-y-0'
      }`}
    >
      <button
        type="button"
        onClick={onHome}
        className={`pointer-events-auto font-display text-[15px] font-semibold tracking-[-0.03em] text-[var(--ink)] hover:opacity-80 transition-[opacity,background-color,box-shadow,padding] duration-200 cursor-pointer whitespace-nowrap ${
          inWorkspace
            ? 'px-3 py-1.5 rounded-full glass-chrome shadow-[0_2px_12px_-4px_rgba(0,0,0,0.16),0_0_0_1px_var(--ring)]'
            : ''
        }`}
      >
        ui<span className="text-[var(--accent-text)]">.md</span>
      </button>

      <div className="pointer-events-auto flex items-center gap-1.5">
        {!inWorkspace && (
          <button
            type="button"
            onPointerEnter={preloadCommandMenu}
        onClick={onOpenSearch}
            aria-label="Search library"
            className="hit-slop-touch w-8 h-8 rounded-full bg-[var(--surface-subtle)] hover:bg-[var(--surface-hover)] text-[var(--ink-muted)] hover:text-[var(--ink)] flex items-center justify-center active:scale-95 transition-[background-color,color,transform] duration-150 cursor-pointer"
          >
            <Search className="w-3.5 h-3.5" />
          </button>
        )}
        <button
          type="button"
          onClick={toggleSound}
          aria-pressed={soundEnabled}
          aria-label={soundEnabled ? 'Mute UI sound effects' : 'Enable subtle UI sound effects'}
          className={`hit-slop-touch w-8 h-8 rounded-full flex items-center justify-center active:scale-95 transition-[background-color,color,transform] duration-150 cursor-pointer ${
            soundEnabled
              ? 'bg-[var(--accent-soft)] text-[var(--accent-text)]'
              : inWorkspace
                ? 'glass-chrome shadow-[0_2px_12px_-4px_rgba(0,0,0,0.16),0_0_0_1px_var(--ring)] text-[var(--ink-muted)] hover:text-[var(--ink)]'
                : 'bg-[var(--surface-subtle)] hover:bg-[var(--surface-hover)] text-[var(--ink-muted)] hover:text-[var(--ink)]'
          }`}
        >
          {soundEnabled ? <Volume2 className="w-3.5 h-3.5" /> : <VolumeX className="w-3.5 h-3.5" />}
        </button>
        <button
          type="button"
          onClick={toggleTheme}
          aria-label={dark ? 'Switch to light mode' : 'Switch to dark mode'}
          className={`hit-slop-touch relative w-8 h-8 rounded-full flex items-center justify-center text-[var(--ink-muted)] hover:text-[var(--ink)] active:scale-95 transition-[background-color,color,transform] duration-150 cursor-pointer ${
            inWorkspace
              ? 'glass-chrome shadow-[0_2px_12px_-4px_rgba(0,0,0,0.16),0_0_0_1px_var(--ring)]'
              : 'bg-[var(--surface-subtle)] hover:bg-[var(--surface-hover)]'
          }`}
        >
          <ThemeGlyph dark={dark} />
        </button>
      </div>
    </div>
  );
}

/** Floating navigation for tablets and desktops. */
export function GlassIsland({
  section,
  inWorkspace,
  onNavigate,
  onOpenSearch,
  onOverview,
  onOpenCheckout,
  brandCount,
  dark,
  soundEnabled,
  toggleTheme,
  toggleSound,
}: NavProps & ControlProps & { onOverview: () => void; onOpenCheckout: () => void; brandCount: number }) {
  const { containerRef, buttonRefs, thumb } = useSlidingThumb<Section, HTMLDivElement>(section, inWorkspace);
  return (
    <nav
      aria-label="Primary sections"
      className={`hidden md:flex fixed top-3 left-1/2 -translate-x-1/2 z-30 items-center gap-1 pl-3 pr-1.5 py-1 rounded-full glass-chrome shadow-[var(--shadow-elevated)] transition-[opacity,transform] duration-[240ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
        inWorkspace
          ? 'opacity-100 translate-y-0 pointer-events-auto'
          : 'opacity-0 -translate-y-4 pointer-events-none'
      }`}
    >
      <button
        type="button"
        onClick={onOverview}
        title="Back to overview"
        aria-label="Back to overview"
        className="pr-2.5 mr-0.5 border-r border-[var(--ring)] text-[14px] font-semibold text-[var(--accent-text)] hover:opacity-75 transition-opacity cursor-pointer"
      >
        ◆
      </button>

      <div ref={containerRef} role="tablist" aria-label="Primary sections" className="relative flex items-center gap-0.5">
        <span
          aria-hidden="true"
          className="pointer-events-none absolute top-0 bottom-0 left-0 rounded-full bg-[var(--surface)] dark:bg-[#3a3a3c] shadow-[0_1px_3px_rgba(0,0,0,0.1),0_0_0_0.5px_rgba(0,0,0,0.05)] transition-[transform,width,opacity] duration-[260ms] ease-[cubic-bezier(0.22,1,0.36,1)]"
          style={{
            transform: `translateX(${thumb.left}px)`,
            width: thumb.width,
            opacity: thumb.width > 0 ? 1 : 0,
          }}
        />
        {NAV_ITEMS.map(({ id, label }) => (
          <button
            key={id}
            ref={(el) => {
              buttonRefs.current[id] = el;
            }}
            type="button"
            role="tab"
            aria-selected={section === id}
            tabIndex={section === id ? 0 : -1}
            onClick={() => onNavigate(id)}
            onPointerEnter={preloadSection[id]}
            onKeyDown={(e) => handleTabKeyDown(e, id, buttonRefs, onNavigate)}
            className={`relative z-10 px-3.5 py-1.5 rounded-full text-[12.5px] whitespace-nowrap transition-colors duration-150 cursor-pointer ${
              section === id
                ? 'text-[var(--ink)]'
                : 'text-[var(--ink-muted)] hover:text-[var(--ink)]'
            }`}
          >
            <span className="inline-grid text-center">
              <span className={`col-start-1 row-start-1 ${section === id ? 'font-semibold' : 'font-medium'}`}>
                {label}
              </span>
              <span aria-hidden="true" className="col-start-1 row-start-1 font-semibold invisible h-0 overflow-hidden">
                {label}
              </span>
            </span>
          </button>
        ))}
      </div>

      <GlassIslandActionGroup
        totalPack={brandCount}
        soundEnabled={soundEnabled}
        dark={dark}
        themeGlyph={<ThemeGlyph dark={dark} />}
        onOpenCheckout={onOpenCheckout}
        onOpenSearch={onOpenSearch}
        onSearchIntent={preloadCommandMenu}
        onToggleSound={toggleSound}
        onToggleTheme={toggleTheme}
      />
    </nav>
  );
}

/** Bottom navigation for phones. */
export function MobileDock({ section, inWorkspace, onNavigate, onOpenSearch }: NavProps) {
  const { containerRef, buttonRefs, thumb } = useSlidingThumb<Section, HTMLElement>(section, inWorkspace);
  return (
    <div
      className={`md:hidden fixed bottom-[max(12px,env(safe-area-inset-bottom))] inset-x-2.5 z-30 flex items-center justify-center gap-2 transition-[opacity,transform] duration-[260ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
        inWorkspace
          ? 'opacity-100 translate-y-0 pointer-events-auto'
          : 'opacity-0 translate-y-6 pointer-events-none'
      }`}
    >
      <nav
        ref={containerRef}
        role="tablist"
        aria-label="Mobile sections"
        className="relative flex-1 max-w-[356px] flex items-center justify-between px-1 py-1 rounded-full glass-chrome shadow-[var(--shadow-elevated)]"
      >
        <span
          aria-hidden="true"
          className="pointer-events-none absolute top-1 bottom-1 left-0 rounded-full bg-[var(--surface)] dark:bg-[#3a3a3c] shadow-sm transition-[transform,width,opacity] duration-[260ms] ease-[cubic-bezier(0.22,1,0.36,1)]"
          style={{
            transform: `translateX(${thumb.left}px)`,
            width: thumb.width,
            opacity: thumb.width > 0 ? 1 : 0,
          }}
        />
        {NAV_ITEMS.map(({ id, mobileLabel, Icon }) => {
          const active = section === id;
          return (
            <button
              key={id}
              ref={(el) => {
                buttonRefs.current[id] = el;
              }}
              type="button"
              role="tab"
              aria-selected={active}
              tabIndex={active ? 0 : -1}
              onClick={() => onNavigate(id)}
              onKeyDown={(e) => handleTabKeyDown(e, id, buttonRefs, onNavigate)}
              className={`relative z-10 flex-1 min-w-0 py-1.5 rounded-full flex flex-col items-center justify-center gap-0.5 transition-colors duration-150 cursor-pointer ${
                active
                  ? 'text-[var(--accent-text)]'
                  : 'text-[var(--ink-muted)]'
              }`}
            >
              <Icon className="w-[14px] h-[14px] shrink-0" />
              <span className="text-[9px] font-medium leading-none truncate max-w-full px-0.5">
                {mobileLabel}
              </span>
            </button>
          );
        })}
      </nav>

      <button
        type="button"
        onPointerEnter={preloadCommandMenu}
        onClick={onOpenSearch}
        aria-label="Search library"
        className="w-10 h-10 rounded-full shrink-0 glass-chrome shadow-[var(--shadow-elevated)] flex items-center justify-center text-[var(--ink)] active:scale-95 transition-transform cursor-pointer"
      >
        <Search className="w-4 h-4" />
      </button>
    </div>
  );
}
