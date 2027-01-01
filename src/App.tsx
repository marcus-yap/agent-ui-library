import { Suspense, useEffect, useMemo, useState } from 'react';
import { ArrowUp } from 'lucide-react';
import { SECTION_ORDER, hasInitialDeepLink, resolveInitialSection, type Section } from './app/routing';
import type { StylesSubView } from './components/StylesView';
import type { ExploreSubTab } from './components/ExploreView';
import type { CatalogItem } from './types/catalog';
import { Hero } from './components/Hero';
import { LoadBoundary } from './components/LoadBoundary';
import { CornerChrome, GlassIsland, MobileDock } from './components/SiteChrome';
import {
  LazyBrandCheckoutDrawer,
  LazyCommandMenu,
  LazyDetailDrawer,
  LazyDictionaryView,
  LazyExploreView,
  LazyFoundationsView,
  LazyPatternsView,
  LazyPromptLibraryView,
  LazySoundView,
  LazyStylesView,
  preloadSection,
} from './components/lazyViews';
import { PromptPackBar } from './components/PromptPackBar';
import { UndoToast } from './components/UndoToast';
import { useBrandBag } from './hooks/useBrandBag';
import { useHeroScrollSnap } from './hooks/useHeroScrollSnap';
import { addFilterParams, usePatternFilters } from './hooks/usePatternFilters';
import { useScrollProgress } from './hooks/useScrollProgress';
import { useSiteSound } from './hooks/useSiteSound';
import { useTheme } from './hooks/useTheme';
import { useToasts } from './hooks/useToasts';
import { computeBrandTintVars } from './utils/brandExport';

/** A kind of entry that search or a cross-link can scroll to. */
type EntryKind =
  | 'pattern'
  | 'dictionary'
  | 'sound'
  | 'style'
  | 'font'
  | 'foundation'
  | 'prompt'
  | 'website'
  | 'ecosystem';

// Start the first tab's download right away instead of waiting for the first render.
preloadSection[resolveInitialSection().section]();

function SectionFallback() {
  return (
    <div role="status" className="min-h-[100dvh]">
      <span className="sr-only">Loading</span>
    </div>
  );
}

function OverlayLoading({ label }: { label: string }) {
  return (
    <div role="status" className="fixed inset-0 z-50 flex items-start justify-center pt-[14vh] bg-black/20">
      <span className="px-4 py-2 rounded-full elevated-surface text-[13px] font-medium text-[var(--ink-muted)]">{label}</span>
    </div>
  );
}

function LoadFailed() {
  return (
    <div role="alert" className="min-h-[100dvh] py-16 text-center space-y-2.5">
      <p className="font-display text-lg font-semibold text-[var(--ink)]">This section did not load</p>
      <p className="text-[13px] text-[var(--ink-muted)]">Check your connection, then reload the page.</p>
      <button
        type="button"
        onClick={() => window.location.reload()}
        className="mt-2 px-4 py-1.5 rounded-full bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-[var(--on-accent)] text-xs font-medium cursor-pointer"
      >
        Reload
      </button>
    </div>
  );
}

export function App() {
  const initialRoute = useMemo(resolveInitialSection, []);
  const [section, setSection] = useState<Section>(initialRoute.section);
  const [exploreSub, setExploreSub] = useState<ExploreSubTab>(initialRoute.exploreSub);
  const [stylesSub, setStylesSub] = useState<StylesSubView>(initialRoute.stylesSub);
  const [tabMotion, setTabMotion] = useState<{ dir: -1 | 0 | 1; seq: number }>({ dir: 0, seq: 0 });
  const [startAtWorkspace] = useState(hasInitialDeepLink);
  const [selected, setSelected] = useState<CatalogItem | null>(null);
  const [cmdOpen, setCmdOpen] = useState(false);
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  // Overlays mount on first open and then stay mounted so their close animation can run.
  const [overlaysUsed, setOverlaysUsed] = useState({ cmd: false, checkout: false, detail: false });
  if (cmdOpen && !overlaysUsed.cmd) setOverlaysUsed((u) => ({ ...u, cmd: true }));
  if (checkoutOpen && !overlaysUsed.checkout) setOverlaysUsed((u) => ({ ...u, checkout: true }));
  if (selected && !overlaysUsed.detail) setOverlaysUsed((u) => ({ ...u, detail: true }));

  const { toasts, pushToast, dismissToast } = useToasts();
  const { soundEnabled, toggleSound, playSiteSound } = useSiteSound();
  const { dark, toggleTheme } = useTheme(playSiteSound);
  const { filters, setters, hasActiveFilters, resetAllFilters } = usePatternFilters();
  const { scrollProgress, showTopBtn } = useScrollProgress(section);
  const { brandBag, total, resolved, libraryLoaded, picked, toggleItem, toggleSlot, saveAccent, clearSlot, clearAll, applyPreset, updateMeta } =
    useBrandBag({ checkoutOpen, playSiteSound, pushToast });
  const { heroPull, upPull, inWorkspace, scrollToWorkspace, scrollToHero } = useHeroScrollSnap({
    disabled: cmdOpen || checkoutOpen || selected !== null,
    startAtWorkspace,
    headerHeight: 0,
  });

  // The entry to scroll to and highlight. Views react when their ID changes, so clear it first
  // to let the same entry be focused twice in a row.
  const [focus, setFocus] = useState<{ kind: EntryKind; id: string } | null>(null);
  const focusedId = (kind: EntryKind) => (focus?.kind === kind ? focus.id : null);
  const focusEntry = (kind: EntryKind, id: string) => {
    setFocus(null);
    window.setTimeout(() => setFocus({ kind, id }), 0);
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setCmdOpen((open) => !open);
        return;
      }
      if (e.key === '/' && !e.metaKey && !e.ctrlKey && !e.altKey) {
        const el = e.target as HTMLElement | null;
        const tag = el?.tagName?.toLowerCase();
        if (tag === 'input' || tag === 'textarea' || tag === 'select' || el?.isContentEditable) return;
        e.preventDefault();
        setCmdOpen(true);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);


  // Sync shareable filter/tab state into URL query params
  useEffect(() => {
    try {
      const params = new URLSearchParams();
      if (section !== 'patterns') params.set('tab', section);
      if (section === 'styles' && stylesSub !== 'kits') params.set('sub', stylesSub);
      if (section === 'explore' && exploreSub !== 'websites') params.set('sub', exploreSub);
      addFilterParams(filters, params);
      const qs = params.toString();
      const { pathname, search, hash } = window.location;
      const nextUrl = `${pathname}${qs ? `?${qs}` : ''}${hash}`;
      if (nextUrl !== `${pathname}${search}${hash}`) window.history.replaceState(null, '', nextUrl);
    } catch {
      // ignore
    }
  }, [section, stylesSub, exploreSub, filters]);

  const openPatternById = (id: string) => {
    import('./data/catalog').then(
      ({ CATALOG }) => {
        const match = CATALOG.find((item) => item.id === id);
        if (match) setSelected(match);
      },
      () => pushToast('Pattern did not load. Check your connection.'),
    );
  };

  const siteTintStyle = useMemo(() => {
    if (!brandBag.previewTintOnSite) return undefined;
    return computeBrandTintVars(resolved.styleKit, brandBag.customAccent, dark);
  }, [brandBag.previewTintOnSite, brandBag.customAccent, resolved.styleKit, dark]);

  const jumpToPatternCard = (item: CatalogItem) => {
    resetAllFilters();
    navigateSection('patterns', !inWorkspace);
    focusEntry('pattern', item.id);
  };

  const navigateSection = (id: Section, fromBannerTile = false) => {
    if (id === section) {
      if (fromBannerTile) {
        window.requestAnimationFrame(() => scrollToWorkspace(true));
        return;
      }
      const tabsEl = document.getElementById('workspace-tabs');
      if (tabsEl) {
        const tabsTop = Math.max(0, Math.round(tabsEl.getBoundingClientRect().top + window.scrollY));
        if (window.scrollY > tabsTop + 24) {
          scrollToWorkspace(true);
        }
      }
      return;
    }

    const prevIdx = SECTION_ORDER.indexOf(section);
    const nextIdx = SECTION_ORDER.indexOf(id);
    const dir: -1 | 0 | 1 = fromBannerTile ? 0 : nextIdx > prevIdx ? 1 : -1;
    setTabMotion((m) => ({ dir, seq: m.seq + 1 }));
    setSection(id);
    playSiteSound('micro-click', { volume: 0.24, pitchJitter: true });
    setFocus(null);

    if (fromBannerTile) {
      window.requestAnimationFrame(() => scrollToWorkspace(true));
      return;
    }
    const tabsEl = document.getElementById('workspace-tabs');
    if (tabsEl) {
      const tabsTop = Math.max(0, Math.round(tabsEl.getBoundingClientRect().top + window.scrollY));
      if (window.scrollY > tabsTop + 24) {
        window.scrollTo({ top: tabsTop, behavior: 'auto' });
      } else if (window.scrollY < tabsTop - 24) {
        scrollToWorkspace(true);
      }
    }
  };

  return (
    <div data-section={section} style={siteTintStyle} className="relative min-h-[100dvh] flex flex-col">
      {/* Option B: Subtle per-studio radial ambient wash */}
      <div aria-hidden="true" className="studio-ambient-wash" />
      {/* Subtle 2px top scroll progress hairline */}
      <div aria-hidden="true" className="pointer-events-none fixed top-0 inset-x-0 z-40 h-[2px] overflow-hidden">
        <div
          className="h-full bg-[var(--accent)] origin-left transition-[transform,opacity] duration-[180ms] ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none will-change-transform"
          style={{
            transform: `scaleX(${scrollProgress})`,
            opacity: inWorkspace ? 1 : 0,
          }}
        />
      </div>

      <CornerChrome
        inWorkspace={inWorkspace}
        dark={dark}
        soundEnabled={soundEnabled}
        toggleTheme={toggleTheme}
        toggleSound={toggleSound}
        onHome={() => {
          resetAllFilters();
          scrollToHero(true);
        }}
        onOpenSearch={() => setCmdOpen(true)}
      />
      <GlassIsland
        section={section}
        inWorkspace={inWorkspace}
        onNavigate={navigateSection}
        onOverview={() => scrollToHero(true)}
        onOpenSearch={() => setCmdOpen(true)}
        onOpenCheckout={() => setCheckoutOpen(true)}
        brandCount={total}
        dark={dark}
        soundEnabled={soundEnabled}
        toggleTheme={toggleTheme}
        toggleSound={toggleSound}
      />
      <MobileDock
        section={section}
        inWorkspace={inWorkspace}
        onNavigate={navigateSection}
        onOpenSearch={() => setCmdOpen(true)}
      />

      <main className="relative z-10 flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8">
        <Hero
          section={section}
          heroPull={heroPull}
          onOpenSection={(id) => navigateSection(id, true)}
          onOpenPatterns={() => {
            resetAllFilters();
            navigateSection('patterns', true);
          }}
          onEnterWorkspace={() => scrollToWorkspace(true)}
        />

        {/* Workspace Section Container */}
        <div
          id="workspace-tabs"
          className="relative pt-16 md:pt-20 pb-28 md:pb-24 border-t border-[var(--ring)] scroll-mt-0 overflow-x-clip"
        >
          {/* Subtle upward-pull indicator when pushing back to Hero */}
          {upPull > 0.04 && (
            <div
              aria-hidden="true"
              className="pointer-events-none fixed top-0 inset-x-0 z-50 h-[3px] bg-[var(--accent)] origin-center"
              style={{ transform: `scaleX(${upPull})`, opacity: Math.min(1, upPull * 1.4) }}
            />
          )}

          <div
            key={`${section}-${tabMotion.seq}`}
            className={
              tabMotion.seq === 0
                ? undefined
                : tabMotion.dir > 0
                ? 'page-scroll-next'
                : tabMotion.dir < 0
                ? 'page-scroll-prev'
                : 'page-scroll-enter'
            }
          >
          <LoadBoundary fallback={<LoadFailed />}>
          <Suspense fallback={<SectionFallback />}>
          {section === 'dictionary' && (
            <LazyDictionaryView
              focusedTermId={focusedId('dictionary')}
              onOpenPattern={openPatternById}
              onOpenFoundation={(id) => {
                navigateSection('guidelines', !inWorkspace);
                focusEntry('foundation', id);
              }}
            />
          )}

          {section === 'sound' && (
            <LazySoundView
              focusedSoundId={focusedId('sound')}
              selectedSoundIds={picked.soundIds}
              onToggleBrandSound={(id) => toggleItem('soundIds', id)}
            />
          )}

          {section === 'styles' && (
            <LazyStylesView
              initialSubView={stylesSub}
              onSubViewChange={setStylesSub}
              focusedStyleId={focusedId('style')}
              focusedFontId={focusedId('font')}
              selectedStyleKitId={brandBag.styleKitId}
              selectedFontId={brandBag.fontPairingId}
              selectedBlueprintId={brandBag.blueprintId}
              savedAccent={brandBag.customAccent}
              onSelectStyleKit={(id) => toggleSlot('styleKitId', id)}
              onSelectFont={(id) => toggleSlot('fontPairingId', id)}
              onSelectBlueprint={(id) => toggleSlot('blueprintId', id)}
              onSaveAccent={saveAccent}
            />
          )}

          {section === 'guidelines' && (
            <LazyFoundationsView
              selectedFoundationIds={picked.foundationIds}
              onTogglePack={(id) => toggleItem('foundationIds', id)}
              focusedFoundationId={focusedId('foundation')}
            />
          )}

          {section === 'prompts' && (
            <LazyPromptLibraryView
              selectedPromptIds={picked.promptIds}
              onTogglePack={(id) => toggleItem('promptIds', id)}
              focusedPromptId={focusedId('prompt')}
            />
          )}

          {section === 'explore' && (
            <LazyExploreView
              initialSubTab={exploreSub}
              onSubTabChange={setExploreSub}
              focusedWebsiteId={focusedId('website')}
              focusedEcosystemId={focusedId('ecosystem')}
              selectedWebsiteIds={picked.websiteIds}
              onToggleBrandWebsite={(id) => toggleItem('websiteIds', id)}
              onOpenPattern={openPatternById}
            />
          )}

          {section === 'patterns' && (
            <LazyPatternsView
              {...filters}
              {...setters}
              hasActiveFilters={hasActiveFilters}
              resetAllFilters={resetAllFilters}
              packPatternSet={picked.patternIds}
              togglePatternPack={(id) => toggleItem('patternIds', id)}
              onOpenDetail={setSelected}
              focusedPatternId={focusedId('pattern')}
              onFocusHandled={(id) => setFocus((curr) => (curr?.kind === 'pattern' && curr.id === id ? null : curr))}
            />
          )}
          </Suspense>
          </LoadBoundary>
          </div>
        </div>
      </main>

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
            <nav aria-label="Site information" className="inline-flex flex-wrap items-center gap-3.5">
              <a href={`${import.meta.env.BASE_URL}about`} className="hover:text-[var(--ink)] transition-colors">
                About
              </a>
              <a href={`${import.meta.env.BASE_URL}developers`} className="hover:text-[var(--ink)] transition-colors">
                Developers
              </a>
              <a href={`${import.meta.env.BASE_URL}cli`} className="hover:text-[var(--ink)] transition-colors">
                CLI
              </a>
              <a href={`${import.meta.env.BASE_URL}contact`} className="hover:text-[var(--ink)] transition-colors">
                Contact
              </a>
              <a href={`${import.meta.env.BASE_URL}privacy`} className="hover:text-[var(--ink)] transition-colors">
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

      {showTopBtn && (
        <button
          type="button"
          onClick={() => scrollToHero(true)}
          aria-label="Back to overview"
          className={`hidden md:inline-flex fixed right-5 z-30 h-9 px-3 rounded-full elevated-surface text-xs font-medium text-[var(--ink)] items-center gap-1.5 hover:bg-[var(--surface-hover)] active:scale-[0.96] transition-[background-color,transform] duration-150 cursor-pointer pack-bar-enter ${
            total > 0 ? 'bottom-20' : 'bottom-5'
          }`}
        >
          <ArrowUp className="w-3.5 h-3.5 text-[var(--ink-muted)]" />
          <span>Overview</span>
        </button>
      )}

      {libraryLoaded && (
        <PromptPackBar
          resolved={resolved}
          onOpenCheckout={() => setCheckoutOpen(true)}
          onCopySound={() => playSiteSound('confirm-chime', { volume: 0.22 })}
          aboveMobileDock={inWorkspace}
        />
      )}

      {overlaysUsed.checkout && libraryLoaded && (
        <LoadBoundary fallback={null}>
          <Suspense fallback={null}>
            <LazyBrandCheckoutDrawer
              open={checkoutOpen}
              resolved={resolved}
              onClose={() => setCheckoutOpen(false)}
              onUpdateMeta={updateMeta}
              onClearSlot={clearSlot}
              onRemoveItem={(kind, id) => toggleItem(kind, id, true)}
              onClearAll={clearAll}
              onApplyPreset={applyPreset}
              onCopySound={() => playSiteSound('confirm-chime', { volume: 0.22 })}
              onJumpToTab={(tab) => {
                if (tab === 'fonts' || tab === 'colors' || tab === 'blueprints') {
                  setStylesSub(tab);
                  navigateSection('styles', !inWorkspace);
                } else if (tab === 'styles') {
                  setStylesSub('kits');
                  navigateSection('styles', !inWorkspace);
                } else {
                  navigateSection(tab, !inWorkspace);
                }
              }}
            />
          </Suspense>
        </LoadBoundary>
      )}

      {overlaysUsed.detail && (
        <LoadBoundary fallback={null}>
          <Suspense fallback={null}>
            <LazyDetailDrawer
              item={selected}
              inPack={selected ? picked.patternIds.has(selected.id) : false}
              onTogglePack={(id) => toggleItem('patternIds', id)}
              onClose={() => setSelected(null)}
            />
          </Suspense>
        </LoadBoundary>
      )}

      <UndoToast toasts={toasts} onDismiss={dismissToast} />

      {overlaysUsed.cmd && (
        <LoadBoundary fallback={null}>
          <Suspense fallback={cmdOpen ? <OverlayLoading label="Loading search" /> : null}>
            <LazyCommandMenu
              open={cmdOpen}
              brandBag={brandBag}
              onClose={() => setCmdOpen(false)}
              onJumpToPattern={jumpToPatternCard}
              onInspectPattern={(item) => setSelected(item)}
              onSelectDictionary={(d) => {
                navigateSection('dictionary', !inWorkspace);
                focusEntry('dictionary', d.id);
              }}
              onSelectSound={(s) => {
                navigateSection('sound', !inWorkspace);
                focusEntry('sound', s.id);
              }}
              onSelectStyle={(kit) => {
                setStylesSub('kits');
                navigateSection('styles', !inWorkspace);
                focusEntry('style', kit.id);
              }}
              onSelectFont={(font) => {
                setStylesSub('fonts');
                navigateSection('styles', !inWorkspace);
                focusEntry('font', font.id);
              }}
              onSelectFoundation={(f) => {
                navigateSection('guidelines', !inWorkspace);
                focusEntry('foundation', f.id);
              }}
              onSelectPrompt={(p) => {
                navigateSection('prompts', !inWorkspace);
                focusEntry('prompt', p.id);
              }}
              onSelectWebsite={(w) => {
                setExploreSub('websites');
                navigateSection('explore', !inWorkspace);
                focusEntry('website', w.id);
              }}
              onSelectEcosystem={(e) => {
                setExploreSub('ecosystem');
                navigateSection('explore', !inWorkspace);
                focusEntry('ecosystem', e.id);
              }}
              onToggleBrandPattern={(id) => toggleItem('patternIds', id)}
              onToggleBrandSound={(id) => toggleItem('soundIds', id)}
              onSelectBrandStyle={(id) => toggleSlot('styleKitId', id)}
              onSelectBrandFont={(id) => toggleSlot('fontPairingId', id)}
              onToggleBrandFoundation={(id) => toggleItem('foundationIds', id)}
              onToggleBrandPrompt={(id) => toggleItem('promptIds', id)}
              onToggleBrandWebsite={(id) => toggleItem('websiteIds', id)}
            />
          </Suspense>
        </LoadBoundary>
      )}
    </div>
  );
}

export default App;
