import { Suspense, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { ArrowUp } from 'lucide-react';
import { inApp } from './app/inApp';
import { industryKit } from './brand/industry';
import { SECTIONS, type Section } from './collections';
import { loadLibrary } from './data/library';
import type { CatalogItem, Industry, IndustryLookId } from './types/catalog';
import { Hero } from './components/Hero';
import { LoadBoundary } from './components/LoadBoundary';
import { CornerChrome, GlassIsland, MobileDock, SiteFooter } from './components/SiteChrome';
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
  preloadSectionsWhenIdle,
} from './components/lazyViews';
import { PromptPackBar } from './components/PromptPackBar';
import { UndoToast } from './components/UndoToast';
import { useBrandBag } from './hooks/useBrandBag';
import { useAnyDialogOpen } from './hooks/useDialog';
import { usePatternFilters, writeFilterParams } from './hooks/usePatternFilters';
import { useRoute } from './hooks/useRoute';
import { useScrollProgress } from './hooks/useScrollProgress';
import { useSiteSound } from './hooks/useSiteSound';
import { useStableCallback } from './hooks/useStableCallback';
import { useTheme } from './hooks/useTheme';
import { useToasts } from './hooks/useToasts';
import { useWorkspaceScroll } from './hooks/useWorkspaceScroll';
import { computeBrandTintVars } from './utils/brandExport';
import { scrollBehavior } from './utils/motion';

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
  | 'industry'
  | 'ecosystem';

function SectionFallback() {
  return (
    <div role="status" className="min-h-[100dvh]">
      <span className="sr-only">Loading</span>
    </div>
  );
}

/** Shown while an overlay downloads. A click or Escape stops the wait. */
function OverlayLoading({ label, onCancel }: { label: string; onCancel: () => void }) {
  const cancel = useStableCallback(onCancel);
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') cancel();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [cancel]);
  return (
    <div role="status" onClick={cancel} className="fixed inset-0 z-50 flex items-start justify-center pt-[14vh] bg-black/20">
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
  const { filters, setters, hasActiveFilters, resetAllFilters, restoreFilters } = usePatternFilters();
  const { route, isOpen, openSection, openHome, setStylesSub, setExploreSub, pageHeadingRef } = useRoute((next) => {
    if (next.section === 'patterns') restoreFilters();
    setFocus(null);
    setSelected(null);
    setCmdOpen(false);
    setCheckoutOpen(false);
  });
  const { home, section, stylesSub, exploreSub } = route;
  const covered = useAnyDialogOpen();
  const mainRef = useRef<HTMLElement | null>(null);
  const closeCheckout = useCallback(() => setCheckoutOpen(false), []);
  const { barRef, showTopBtn } = useScrollProgress(section);
  const { brandBag, total, resolved, libraryLoaded, picked, toggleItem, toggleSlot, saveAccent, clearSlot, clearAll, applyPreset, applyIndustry, setIndustryLook, updateMeta } =
    useBrandBag({ checkoutOpen, onLoadFailed: closeCheckout, playSiteSound, pushToast });
  const { inWorkspace, upBarRef, scrollToWorkspace, scrollToHero } = useWorkspaceScroll({
    home,
    paused: cmdOpen || checkoutOpen || selected !== null,
    onPass: () => playSiteSound('detent-dial-tick', { volume: 0.2 }),
  });
  const togglePattern = useStableCallback((id: string) => toggleItem('patternIds', id));

  // The entry to scroll to and highlight. Views react when their ID changes, so clear it first
  // to let the same entry be focused twice in a row.
  const [focus, setFocus] = useState<{ kind: EntryKind; id: string } | null>(null);
  const focusedId = (kind: EntryKind) => (focus?.kind === kind ? focus.id : null);
  const focusEntry = (kind: EntryKind, id: string) => {
    setFocus(null);
    window.setTimeout(() => setFocus({ kind, id }), 0);
  };

  useEffect(preloadSectionsWhenIdle, []);

  // The search closes itself, so that its exit animation runs and focus returns. It is null while it still loads.
  const closeSearch = useRef<(() => void) | null>(null);
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        if (closeSearch.current) closeSearch.current();
        else setCmdOpen((open) => !open);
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

  // Keep the open sub-view and the pattern filters in the address bar, so that a copied link restores them.
  useEffect(() => {
    const url = new URL(window.location.href);
    const sub =
      section === 'styles' && stylesSub !== 'kits' ? stylesSub
      : section === 'explore' && exploreSub !== 'industries' ? exploreSub
      : null;
    if (sub) url.searchParams.set('sub', sub);
    else url.searchParams.delete('sub');
    if (section === 'patterns') writeFilterParams(filters, url.searchParams);
    if (url.href !== window.location.href) window.history.replaceState(window.history.state, '', url);
  }, [section, stylesSub, exploreSub, filters]);

  /** Load a template into the brand bag and show the result. */
  const loadTemplate = (item: Industry, look: IndustryLookId) => {
    loadLibrary().then(
      (library) => applyIndustry(item, look, library),
      () => {}, // useBrandBag loads the same records and reports the failure
    );
    setCheckoutOpen(true);
  };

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
    return computeBrandTintVars(
      resolved.styleKit ?? (resolved.industry ? industryKit(resolved.industry) : null),
      brandBag.customAccent,
      dark,
    );
  }, [brandBag.previewTintOnSite, brandBag.customAccent, resolved.styleKit, resolved.industry, dark]);

  const goToSection = (id: Section, subViews?: Parameters<typeof openSection>[1]) => {
    if (!isOpen(id)) {
      playSiteSound('micro-click', { volume: 0.24, pitchJitter: true });
      setFocus(null);
    }
    // Search can open over a drawer, which would cover the page that it leads to.
    setSelected(null);
    setCheckoutOpen(false);
    openSection(id, subViews);
  };

  /** Open a section and scroll to one of its entries. */
  const goToEntry = (id: Section, kind: EntryKind, entryId: string, subViews?: Parameters<typeof openSection>[1]) => {
    goToSection(id, subViews);
    focusEntry(kind, entryId);
  };

  const scrollToTop = () => window.scrollTo({ top: 0, behavior: scrollBehavior() });

  const followNavLink = (id: Section) => (isOpen(id) ? scrollToTop() : goToSection(id));

  const goHome = () => {
    resetAllFilters();
    if (home) scrollToHero();
    else openHome();
  };

  return (
    <div data-section={section} style={siteTintStyle} className="relative min-h-[100dvh] flex flex-col">
      {/* `contents`: this wrapper only makes the page inert behind a dialog. It does not change the layout. */}
      <div className="contents" inert={covered}>
      <a href="#content" onClick={inApp(() => mainRef.current?.focus())} className="skip-link">
        Skip to content
      </a>
      {/* Option B: Subtle per-studio radial ambient wash */}
      <div aria-hidden="true" className="studio-ambient-wash" />
      {/* Subtle 2px top scroll progress hairline */}
      <div aria-hidden="true" className="pointer-events-none fixed top-0 inset-x-0 z-40 h-[2px] overflow-hidden">
        <div
          ref={barRef}
          className={`h-full bg-[var(--accent)] origin-left transition-opacity duration-[180ms] will-change-transform ${inWorkspace ? '' : 'opacity-0'}`}
        />
      </div>
      {/* Fills while the visitor pushes up from the patterns to the hero */}
      <div ref={upBarRef} aria-hidden="true" className="pull-up-bar" />

      <CornerChrome
        inWorkspace={inWorkspace}
        dark={dark}
        soundEnabled={soundEnabled}
        toggleTheme={toggleTheme}
        toggleSound={toggleSound}
        onHome={goHome}
      />
      <GlassIsland
        section={section}
        inWorkspace={inWorkspace}
        onNavigate={followNavLink}
        onHome={goHome}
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
        onNavigate={followNavLink}
        onOpenSearch={() => setCmdOpen(true)}
      />

      <main ref={mainRef} id="content" tabIndex={-1} className="outline-none scroll-mt-16 site-main relative z-10 flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8">
        {home ? (
          <Hero
            onOpenSection={(id) => {
              if (id === 'patterns') resetAllFilters();
              goToSection(id);
            }}
            onOpenSearch={() => setCmdOpen(true)}
            onOpenPattern={openPatternById}
            onEnterWorkspace={scrollToWorkspace}
          />
        ) : (
          <h1 ref={pageHeadingRef} tabIndex={-1} className="sr-only">
            {SECTIONS[section].title}
          </h1>
        )}

        {/* Workspace Section Container */}
        <div
          id="workspace-tabs"
          className={`relative pt-16 md:pt-20 pb-28 md:pb-24 overflow-x-clip ${home ? 'border-t border-[var(--ring)]' : ''}`}
        >
          <div
            key={`${section}-${route.seq}`}
            className={
              route.seq === 0
                ? undefined
                : route.dir > 0
                ? 'page-scroll-next'
                : route.dir < 0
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
              onOpenFoundation={(id) => goToEntry('guidelines', 'foundation', id)}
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
              focusedIndustryId={focusedId('industry')}
              brandIndustryId={brandBag.industryId}
              brandLook={brandBag.industryLook}
              onUseIndustry={loadTemplate}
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
              togglePatternPack={togglePattern}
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

      <SiteFooter />

      {showTopBtn && (
        <button
          type="button"
          onClick={home ? scrollToHero : scrollToTop}
          aria-label={home ? 'Back to overview' : 'Back to top'}
          className={`hidden md:inline-flex fixed right-5 z-30 h-9 px-3 rounded-full elevated-surface text-xs font-medium text-[var(--ink)] items-center gap-1.5 hover:bg-[var(--surface-hover)] active:scale-[0.96] transition-[background-color,transform] duration-150 cursor-pointer pack-bar-enter ${
            total > 0 ? 'bottom-20' : 'bottom-5'
          }`}
        >
          <ArrowUp className="w-3.5 h-3.5 text-[var(--ink-muted)]" />
          <span>{home ? 'Overview' : 'Top'}</span>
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
      </div>

      {checkoutOpen && !libraryLoaded && <OverlayLoading label="Loading your brand" onCancel={closeCheckout} />}
      {overlaysUsed.checkout && libraryLoaded && (
        <LoadBoundary
          fallback={null}
          retryKey={checkoutOpen}
          onFail={() => {
            setCheckoutOpen(false);
            pushToast('Brand checkout did not load. Check your connection, then try again.');
          }}
        >
          <Suspense fallback={checkoutOpen ? <OverlayLoading label="Loading your brand" onCancel={closeCheckout} /> : null}>
            <LazyBrandCheckoutDrawer
              open={checkoutOpen}
              resolved={resolved}
              onClose={closeCheckout}
              onUpdateMeta={updateMeta}
              onClearSlot={clearSlot}
              onRemoveItem={(kind, id) => toggleItem(kind, id, true)}
              onClearAll={clearAll}
              onApplyPreset={applyPreset}
              onApplyIndustry={loadTemplate}
              onIndustryLook={setIndustryLook}
              onCopySound={() => playSiteSound('confirm-chime', { volume: 0.22 })}
              onJumpToTab={(tab) => {
                if (tab === 'fonts' || tab === 'colors' || tab === 'blueprints') goToSection('styles', { stylesSub: tab });
                else goToSection(tab, tab === 'styles' ? { stylesSub: 'kits' } : undefined);
              }}
            />
          </Suspense>
        </LoadBoundary>
      )}

      {overlaysUsed.detail && (
        <LoadBoundary
          fallback={null}
          retryKey={selected?.id}
          onFail={() => {
            setSelected(null);
            pushToast('Details did not load. Check your connection, then try again.');
          }}
        >
          <Suspense fallback={selected ? <OverlayLoading label="Loading details" onCancel={() => setSelected(null)} /> : null}>
            <LazyDetailDrawer
              item={selected}
              inPack={selected ? picked.patternIds.has(selected.id) : false}
              onTogglePack={togglePattern}
              onClose={() => setSelected(null)}
            />
          </Suspense>
        </LoadBoundary>
      )}

      <UndoToast toasts={toasts} onDismiss={dismissToast} />

      {overlaysUsed.cmd && (
        <LoadBoundary
          fallback={null}
          retryKey={cmdOpen}
          onFail={() => {
            setCmdOpen(false);
            pushToast('Search did not load. Check your connection, then try again.');
          }}
        >
          <Suspense fallback={cmdOpen ? <OverlayLoading label="Loading search" onCancel={() => setCmdOpen(false)} /> : null}>
            <LazyCommandMenu
              open={cmdOpen}
              closeRef={closeSearch}
              brandBag={brandBag}
              onClose={() => setCmdOpen(false)}
              onJumpToPattern={(item) => {
                resetAllFilters();
                goToEntry('patterns', 'pattern', item.id);
              }}
              onInspectPattern={(item) => setSelected(item)}
              onSelectDictionary={(d) => goToEntry('dictionary', 'dictionary', d.id)}
              onSelectSound={(s) => goToEntry('sound', 'sound', s.id)}
              onSelectStyle={(kit) => goToEntry('styles', 'style', kit.id, { stylesSub: 'kits' })}
              onSelectFont={(font) => goToEntry('styles', 'font', font.id, { stylesSub: 'fonts' })}
              onSelectFoundation={(f) => goToEntry('guidelines', 'foundation', f.id)}
              onSelectPrompt={(p) => goToEntry('prompts', 'prompt', p.id)}
              onSelectWebsite={(w) => goToEntry('explore', 'website', w.id, { exploreSub: 'websites' })}
              onSelectIndustry={(i) => goToEntry('explore', 'industry', i.id, { exploreSub: 'industries' })}
              onSelectEcosystem={(e) => goToEntry('explore', 'ecosystem', e.id, { exploreSub: 'ecosystem' })}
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
