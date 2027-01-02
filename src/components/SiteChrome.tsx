import { useRef, useState } from 'react';
import type { MouseEvent, PointerEvent } from 'react';
import { Moon, Search, Sun, Volume2, VolumeX } from 'lucide-react';
import { inApp } from '../app/inApp';
import { NAV_ITEMS, type Section } from '../app/routing';
import { useSlidingThumb } from '../hooks/useSlidingThumb';
import { GlassIslandActionGroup } from './GlassIslandActionGroup';
import { preloadCommandMenu, preloadSection } from './lazyViews';

interface NavProps {
  section: Section;
  inWorkspace: boolean;
  onNavigate: (id: Section) => void;
}

interface ControlProps {
  dark: boolean;
  soundEnabled: boolean;
  toggleTheme: () => void;
  toggleSound: () => void;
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
}: ControlProps & { inWorkspace: boolean; onHome: () => void }) {
  return (
    <div
      className={`fixed top-0 inset-x-0 z-30 h-14 px-4 sm:px-6 lg:px-8 flex items-center justify-between pointer-events-none transition-[opacity,transform,visibility] duration-200 ${
        inWorkspace ? 'md:invisible md:opacity-0 md:-translate-y-2' : 'opacity-100 translate-y-0'
      }`}
    >
      <a
        href="/"
        onClick={inApp(onHome)}
        aria-label="ui.md home"
        className={`pointer-events-auto font-display text-[15px] font-semibold tracking-[-0.03em] text-[var(--ink)] hover:opacity-80 transition-[opacity,background-color,box-shadow,padding] duration-200 whitespace-nowrap ${
          inWorkspace
            ? 'px-3 py-1.5 rounded-full glass-chrome shadow-[0_2px_12px_-4px_rgba(0,0,0,0.16),0_0_0_1px_var(--ring)]'
            : ''
        }`}
      >
        ui<span className="text-[var(--accent-text)]">.md</span>
      </a>

      <div className="hit-slop-row pointer-events-auto flex items-center gap-1.5">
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

const THUMB =
  'pointer-events-none absolute left-0 rounded-full bg-[var(--surface)] dark:bg-[#3a3a3c] transition-[transform,width,opacity] duration-[260ms] ease-[cubic-bezier(0.22,1,0.36,1)]';

const thumbStyle = ({ left, width }: { left: number; width: number }) => ({
  transform: `translateX(${left}px)`,
  width,
  opacity: width > 0 ? 1 : 0,
});

/** Floating navigation for tablets and desktops. */
export function GlassIsland({
  section,
  inWorkspace,
  onNavigate,
  onHome,
  onOpenSearch,
  onOpenCheckout,
  brandCount,
  dark,
  soundEnabled,
  toggleTheme,
  toggleSound,
}: NavProps & ControlProps & { onHome: () => void; onOpenSearch: () => void; onOpenCheckout: () => void; brandCount: number }) {
  const { containerRef, itemRefs, thumb } = useSlidingThumb<Section, HTMLDivElement>(section, inWorkspace);
  return (
    <nav
      aria-label="Primary sections"
      inert={!inWorkspace}
      className={`hidden md:flex fixed top-3 left-1/2 -translate-x-1/2 z-30 items-center gap-1 pl-3 pr-1.5 py-1 rounded-full glass-chrome shadow-[var(--shadow-elevated)] transition-[opacity,transform] duration-[240ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
        inWorkspace
          ? 'opacity-100 translate-y-0 pointer-events-auto'
          : 'opacity-0 -translate-y-4 pointer-events-none'
      }`}
    >
      <a
        href="/"
        onClick={inApp(onHome)}
        title="Home"
        aria-label="ui.md home"
        className="h-7 min-w-7 inline-flex items-center justify-center pr-2.5 mr-0.5 border-r border-[var(--ring)] text-[14px] font-semibold text-[var(--accent-text)] hover:opacity-75 transition-opacity"
      >
        ◆
      </a>

      <div ref={containerRef} className="relative flex items-center gap-0.5">
        <span
          aria-hidden="true"
          className={`${THUMB} top-0 bottom-0 shadow-[0_1px_3px_rgba(0,0,0,0.1),0_0_0_0.5px_rgba(0,0,0,0.05)]`}
          style={thumbStyle(thumb)}
        />
        {NAV_ITEMS.map(({ id, label, href }) => {
          const active = section === id;
          return (
            <a
              key={id}
              ref={(el) => {
                itemRefs.current[id] = el;
              }}
              href={href}
              aria-current={active ? 'page' : undefined}
              onClick={inApp(() => onNavigate(id))}
              onPointerEnter={preloadSection[id]}
              className={`relative z-10 px-3.5 py-1.5 rounded-full text-[12.5px] whitespace-nowrap transition-colors duration-150 ${
                active ? 'text-[var(--ink)]' : 'text-[var(--ink-muted)] hover:text-[var(--ink)]'
              }`}
            >
              <span className="inline-grid text-center">
                <span className={`col-start-1 row-start-1 ${active ? 'font-semibold' : 'font-medium'}`}>{label}</span>
                <span aria-hidden="true" className="col-start-1 row-start-1 font-semibold invisible h-0 overflow-hidden">
                  {label}
                </span>
              </span>
            </a>
          );
        })}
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
export function MobileDock({ section, inWorkspace, onNavigate, onOpenSearch }: NavProps & { onOpenSearch: () => void }) {
  // Slide a finger along the dock and the highlight follows. Lift it to open that section. Taps work as usual.
  const [aimed, setAimed] = useState<Section | null>(null);
  // In a ref, because a fast slide can end before the state has changed.
  const finger = useRef<{ id: number; x: number; aimed: Section | null } | null>(null);
  const slideEndedAt = useRef(-Infinity);
  const shown = aimed ?? section;
  const { containerRef, itemRefs, thumb } = useSlidingThumb<Section, HTMLElement>(shown, inWorkspace);

  const sectionAt = (x: number) => {
    const distance = ({ id }: { id: Section }) => {
      const box = itemRefs.current[id]?.getBoundingClientRect();
      return box ? Math.abs(box.left + box.width / 2 - x) : Infinity;
    };
    return NAV_ITEMS.reduce((best, item) => (distance(item) < distance(best) ? item : best)).id;
  };
  const slide = {
    onPointerDown: (e: PointerEvent) => {
      slideEndedAt.current = -Infinity;
      if (e.pointerType === 'mouse' || !e.isPrimary) return;
      finger.current = { id: e.pointerId, x: e.clientX, aimed: null };
      void preloadSection[sectionAt(e.clientX)]();
    },
    onPointerMove: (e: PointerEvent) => {
      const f = finger.current;
      if (f?.id !== e.pointerId || (!f.aimed && Math.abs(e.clientX - f.x) < 10)) return;
      const next = sectionAt(e.clientX);
      if (next === f.aimed) return;
      // The bar keeps the finger, also when it leaves the bar. The link under it then gets no click.
      if (!f.aimed) e.currentTarget.setPointerCapture(e.pointerId);
      f.aimed = next;
      setAimed(next);
      void preloadSection[next]();
      navigator.vibrate?.(8);
    },
    onPointerUp: (e: PointerEvent) => {
      const f = finger.current;
      if (f?.id !== e.pointerId) return;
      finger.current = null;
      if (!f.aimed) return;
      slideEndedAt.current = e.timeStamp;
      setAimed(null);
      onNavigate(f.aimed);
    },
    onPointerCancel: (e: PointerEvent) => {
      if (finger.current?.id !== e.pointerId) return;
      finger.current = null;
      setAimed(null);
    },
    // A click that comes with the end of a slide belongs to the slide. The time is when the finger
    // lifted, so a section that is slow to open does not change the result.
    onClickCapture: (e: MouseEvent) => {
      if (e.timeStamp - slideEndedAt.current > 50) return;
      e.preventDefault();
      e.stopPropagation();
    },
  };
  return (
    <div
      inert={!inWorkspace}
      className={`md:hidden fixed bottom-[max(12px,env(safe-area-inset-bottom))] inset-x-2.5 z-30 flex items-center justify-center gap-2 transition-[opacity,transform] duration-[260ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
        inWorkspace
          ? 'opacity-100 translate-y-0 pointer-events-auto'
          : 'opacity-0 translate-y-6 pointer-events-none'
      }`}
    >
      <nav
        ref={containerRef}
        {...slide}
        aria-label="Primary sections"
        className="touch-none select-none relative flex-1 max-w-[356px] flex items-center justify-between px-1 py-1 rounded-full glass-chrome shadow-[var(--shadow-elevated)]"
      >
        <span aria-hidden="true" className={`${THUMB} top-1 bottom-1 shadow-sm`} style={thumbStyle(thumb)} />
        {NAV_ITEMS.map(({ id, mobileLabel, href, Icon }) => {
          const active = shown === id;
          return (
            <a
              key={id}
              ref={(el) => {
                itemRefs.current[id] = el;
              }}
              href={href}
              draggable={false}
              aria-current={section === id ? 'page' : undefined}
              onClick={inApp(() => onNavigate(id))}
              className={`relative z-10 flex-1 min-w-0 min-h-11 py-1.5 rounded-full flex flex-col items-center justify-center gap-0.5 transition-colors duration-150 ${
                active ? 'text-[var(--accent-text)]' : 'text-[var(--ink-muted)]'
              }`}
            >
              <Icon className="w-4 h-4 shrink-0" />
              <span className="text-[10px] font-medium leading-none truncate max-w-full">{mobileLabel}</span>
            </a>
          );
        })}
      </nav>

      <button
        type="button"
        onPointerEnter={preloadCommandMenu}
        onClick={onOpenSearch}
        aria-label="Search library"
        className="w-12 h-12 rounded-full shrink-0 glass-chrome shadow-[var(--shadow-elevated)] flex items-center justify-center text-[var(--ink)] active:scale-95 transition-transform cursor-pointer"
      >
        <Search className="w-4 h-4" />
      </button>
    </div>
  );
}

export function SiteFooter() {
  return (
    <footer className="border-t border-[var(--ring)] pt-7 pb-24 md:pb-7 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto sm:pr-24 flex flex-wrap items-center justify-between gap-3 text-[12px] text-[var(--ink-subtle)]">
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
          <span>
            ui.md · Curated by{' '}
            <a
              href="https://github.com/marcus-yap"
              target="_blank"
              rel="noreferrer"
              className="hover:text-[var(--ink)] transition-colors"
            >
              Marcus
            </a>
          </span>
          <nav aria-label="Site information" className="inline-flex flex-wrap items-center gap-x-3.5 [&_a]:min-w-6 [&_a]:min-h-6 [&_a]:inline-flex [&_a]:items-center [&_a]:justify-center">
            <a href="/about" className="hover:text-[var(--ink)] transition-colors">
              About
            </a>
            <a href="/developers" className="hover:text-[var(--ink)] transition-colors">
              Developers
            </a>
            <a href="/cli" className="hover:text-[var(--ink)] transition-colors">
              CLI
            </a>
            <a href="/contact" className="hover:text-[var(--ink)] transition-colors">
              Contact
            </a>
            <a href="/accessibility" className="hover:text-[var(--ink)] transition-colors">
              Accessibility
            </a>
            <a href="/privacy" className="hover:text-[var(--ink)] transition-colors">
              Privacy
            </a>
            <a
              href="https://github.com/marcus-yap/agent-ui-library"
              target="_blank"
              rel="noreferrer"
              className="hover:text-[var(--ink)] transition-colors"
            >
              GitHub
            </a>
          </nav>
        </div>
        <span>Press ⌘K or / to search · Respects reduced motion</span>
      </div>
    </footer>
  );
}

/**
 * The same chrome for the server-rendered section pages, so nothing moves when the app starts.
 * Links work at once; the buttons need the app (src/layouts/AppLayout.astro hides them without JavaScript).
 */
export function StaticChrome({ section }: { section: Section }) {
  const idle = () => {};
  const props = {
    section,
    inWorkspace: true,
    onHome: idle,
    onNavigate: idle,
    onOpenSearch: idle,
    onOpenCheckout: idle,
    brandCount: 0,
    dark: false,
    soundEnabled: false,
    toggleTheme: idle,
    toggleSound: idle,
  };
  return (
    <>
      <CornerChrome {...props} />
      <GlassIsland {...props} />
      <MobileDock {...props} />
    </>
  );
}
