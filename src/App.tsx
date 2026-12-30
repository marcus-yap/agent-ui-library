import { useEffect, useMemo, useState } from 'react';
import { Moon, Search, Sun } from 'lucide-react';
import { CATALOG } from './data/catalog';
import { FOUNDATION_CHAPTERS } from './data/foundations';
import { CATEGORIES, PLATFORMS, USE_CASES } from './data/categories';
import { PROMPT_LIBRARY } from './data/prompts';
import { ECOSYSTEM_RESOURCES } from './data/ecosystem';
import type { CatalogItem, CategoryId, Platform, UseCaseId } from './types/catalog';
import { PatternCard } from './components/PatternCard';
import { DetailDrawer } from './components/DetailDrawer';
import { CommandMenuModal } from './components/CommandMenuModal';
import { PlaybookView } from './components/PlaybookView';
import { FoundationsView } from './components/FoundationsView';
import { PromptLibraryView } from './components/PromptLibraryView';
import { EcosystemView } from './components/EcosystemView';
import { PromptPackBar } from './components/PromptPackBar';
import { UnslopBanner } from './components/UnslopBanner';

type Section = 'patterns' | 'foundations' | 'prompts' | 'ecosystem' | 'playbook';
type SourceFilter = 'all' | 'tiktok' | 'curated' | 'canvas';

export function App() {
  const [dark, setDark] = useState(() =>
    document.documentElement.classList.contains('dark'),
  );
  const [section, setSection] = useState<Section>('patterns');
  const [catTab, setCatTab] = useState<'all' | CategoryId>('all');
  const [useCase, setUseCase] = useState<'all' | UseCaseId>('all');
  const [platform, setPlatform] = useState<'all' | Platform>('all');
  const [sourceFilter, setSourceFilter] = useState<SourceFilter>('all');
  const [query, setQuery] = useState('');
  const [selected, setSelected] = useState<CatalogItem | null>(null);
  const [focusedFoundationId, setFocusedFoundationId] = useState<string | null>(null);
  const [focusedPromptId, setFocusedPromptId] = useState<string | null>(null);
  const [cmdOpen, setCmdOpen] = useState(false);

  // Prompt Pack builder state
  const [packPatternIds, setPackPatternIds] = useState<Set<string>>(new Set());
  const [packFoundationIds, setPackFoundationIds] = useState<Set<string>>(new Set());
  const [packPromptIds, setPackPromptIds] = useState<Set<string>>(new Set());

  const toggleFoundationPack = (id: string) => {
    setPackFoundationIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const toggleTheme = () => {
    const next = !dark;
    setDark(next);
    document.documentElement.classList.toggle('dark', next);
    try {
      localStorage.setItem('agent-ui-theme', next ? 'dark' : 'light');
    } catch {
      // ignore storage error
    }
  };

  const togglePatternPack = (id: string) => {
    setPackPatternIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const togglePromptPack = (id: string) => {
    setPackPromptIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setCmdOpen((open) => !open);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return CATALOG.filter((item) => {
      if (catTab !== 'all' && item.category !== catTab) return false;
      if (useCase !== 'all' && !(item.useCases ?? []).includes(useCase)) return false;
      if (platform !== 'all' && !(item.platforms ?? []).includes(platform)) return false;
      if (sourceFilter === 'tiktok' && item.origin !== 'tiktok') return false;
      if (sourceFilter === 'curated' && item.origin !== 'curated') return false;
      if (sourceFilter === 'canvas' && item.renderMode !== 'canvas') return false;
      if (!q) return true;
      return (
        item.title.toLowerCase().includes(q) ||
        item.summary.toLowerCase().includes(q) ||
        item.id.toLowerCase().includes(q) ||
        item.tags.some((tag) => tag.toLowerCase().includes(q)) ||
        (item.realWorldExamples ?? []).some((ex) => ex.toLowerCase().includes(q))
      );
    });
  }, [catTab, useCase, platform, sourceFilter, query]);

  const counts = useMemo(() => {
    const byCat: Record<string, number> = {};
    for (const item of CATALOG) {
      byCat[item.category] = (byCat[item.category] ?? 0) + 1;
    }
    return {
      byCat,
      tiktok: CATALOG.filter((i) => i.origin === 'tiktok').length,
      curated: CATALOG.filter((i) => i.origin === 'curated').length,
      canvas: CATALOG.filter((i) => i.renderMode === 'canvas').length,
    };
  }, []);

  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const activeCategoryMeta = catTab !== 'all' ? CATEGORIES.find((c) => c.id === catTab) : null;
  const selectedPackPatterns = useMemo(
    () => CATALOG.filter((item) => packPatternIds.has(item.id)),
    [packPatternIds],
  );
  const selectedPackFoundations = useMemo(
    () => FOUNDATION_CHAPTERS.filter((f) => packFoundationIds.has(f.id)),
    [packFoundationIds],
  );
  const selectedPackPrompts = useMemo(
    () => PROMPT_LIBRARY.filter((p) => packPromptIds.has(p.id)),
    [packPromptIds],
  );

  const resetAllFilters = () => {
    setCatTab('all');
    setUseCase('all');
    setPlatform('all');
    setSourceFilter('all');
    setQuery('');
  };

  return (
    <div className="min-h-screen flex flex-col">
      {/* Sticky frosted header */}
      <header
        className={`sticky top-0 z-30 transition-all duration-200 ${
          scrolled
            ? 'bg-[var(--bg)]/84 backdrop-blur-md shadow-[0_1px_0_var(--ring)]'
            : 'bg-[var(--bg)]'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-14 flex items-center justify-between gap-3">
          <div className="flex items-center gap-5 min-w-0">
            <button
              type="button"
              onClick={() => {
                setSection('patterns');
                resetAllFilters();
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="flex items-center gap-2.5 text-left cursor-pointer shrink-0"
            >
              <span className="w-6 h-6 rounded-md bg-[var(--ink)] text-[var(--bg)] text-[11px] font-bold flex items-center justify-center">
                UI
              </span>
              <span className="text-sm font-semibold tracking-tight text-[var(--ink)] hidden sm:inline">
                Agent UI Library
              </span>
            </button>

            <nav aria-label="Sections" className="hidden lg:flex items-center gap-1">
              {(
                [
                  ['patterns', `Patterns`, CATALOG.length],
                  ['foundations', `Foundations`, FOUNDATION_CHAPTERS.length],
                  ['prompts', `Prompts`, PROMPT_LIBRARY.length],
                  ['ecosystem', `Ecosystem`, ECOSYSTEM_RESOURCES.length],
                  ['playbook', `Playbook`, null],
                ] as [Section, string, number | null][]
              ).map(([id, label, count]) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => setSection(id)}
                  className={`px-2.5 py-1.5 rounded-lg text-xs font-medium transition cursor-pointer inline-flex items-center gap-1 whitespace-nowrap ${
                    section === id
                      ? 'bg-[var(--surface-subtle)] text-[var(--ink)]'
                      : 'text-[var(--ink-muted)] hover:text-[var(--ink)]'
                  }`}
                >
                  <span>{label}</span>
                  {count !== null && (
                    <span className="text-[10.5px] opacity-65 tabular-nums">
                      {count}
                    </span>
                  )}
                </button>
              ))}
            </nav>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setCmdOpen(true)}
              className="h-8 px-2.5 sm:px-3 rounded-lg bg-[var(--surface)] shadow-[0_0_0_1px_var(--ring-strong)] hover:bg-[var(--surface-subtle)] text-xs text-[var(--ink-muted)] inline-flex items-center gap-2 cursor-pointer transition"
            >
              <Search className="w-3.5 h-3.5" />
              <span className="hidden md:inline">Search all</span>
              <kbd className="font-mono text-[10px] px-1 rounded bg-[var(--surface-subtle)] text-[var(--ink-subtle)]">
                ⌘K
              </kbd>
            </button>

            <a
              href="https://github.com/marcus-yap/agent-ui-library"
              target="_blank"
              rel="noreferrer"
              className="hidden sm:inline-flex h-8 px-3 rounded-lg bg-[var(--surface)] shadow-[0_0_0_1px_var(--ring)] hover:bg-[var(--surface-subtle)] text-xs font-medium text-[var(--ink)] items-center transition"
            >
              GitHub
            </a>

            <button
              type="button"
              onClick={toggleTheme}
              aria-label={dark ? 'Switch to light mode' : 'Switch to dark mode'}
              className="w-8 h-8 rounded-lg bg-[var(--surface)] shadow-[0_0_0_1px_var(--ring)] hover:bg-[var(--surface-subtle)] flex items-center justify-center text-[var(--ink)] active:scale-95 transition cursor-pointer"
            >
              {dark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>
          </div>
        </div>
        {/* Mobile / tablet compact single-row nav strip */}
        <nav
          aria-label="Mobile sections"
          className="lg:hidden flex items-center justify-between sm:justify-start gap-0.5 sm:gap-1 px-2.5 sm:px-4 pb-2 overflow-x-auto demo-no-scrollbar border-t border-[var(--ring)]/60 pt-1.5"
        >
          {(
            [
              ['patterns', 'Patterns'],
              ['foundations', 'Foundations'],
              ['prompts', 'Prompts'],
              ['ecosystem', 'Ecosystem'],
              ['playbook', 'Playbook'],
            ] as [Section, string][]
          ).map(([id, label]) => (
            <button
              key={id}
              type="button"
              onClick={() => {
                setSection(id);
                if (id !== 'foundations') setFocusedFoundationId(null);
              }}
              className={`px-2 sm:px-2.5 py-1 rounded-lg text-[11px] sm:text-[11.5px] font-medium transition cursor-pointer whitespace-nowrap shrink-0 ${
                section === id
                  ? 'bg-[var(--ink)] text-[var(--bg)]'
                  : 'text-[var(--ink-muted)] hover:text-[var(--ink)]'
              }`}
            >
              {label}
            </button>
          ))}
        </nav>
      </header>

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 pt-8 pb-24">
        {/* Hero shown on Patterns tab */}
        {section === 'patterns' && (
          <section className="max-w-3xl space-y-3 pb-7">
            <h1 className="text-3xl sm:text-4xl font-semibold tracking-[-0.025em] leading-tight text-[var(--ink)] text-balance">
              Cross-platform UI craft, HIG foundations, and anti-slop reference
            </h1>
            <p className="text-sm sm:text-[15px] leading-relaxed text-[var(--ink-muted)] text-pretty">
              Live CSS and canvas examples across web, mobile (iOS & Android), and desktop (macOS & Windows), paired with 8 interactive Foundations & HIG chapters, {PROMPT_LIBRARY.length} agent prompts, {ECOSYSTEM_RESOURCES.length} tools & archives, and a 1-click Prompt Pack builder.
            </p>
            <div className="pt-1 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-[var(--ink-subtle)] tabular-nums">
              <span>{CATALOG.length} live patterns</span>
              <span>{FOUNDATION_CHAPTERS.length} HIG & foundation chapters</span>
              <span>{PROMPT_LIBRARY.length} agent prompts</span>
              <span>{ECOSYSTEM_RESOURCES.length} tools & archives</span>
              <span>{counts.canvas} canvas islands</span>
            </div>
          </section>
        )}

        {section === 'foundations' && (
          <FoundationsView
            chapters={FOUNDATION_CHAPTERS}
            selectedFoundationIds={packFoundationIds}
            onTogglePack={toggleFoundationPack}
            focusedFoundationId={focusedFoundationId}
          />
        )}

        {section === 'prompts' && (
          <PromptLibraryView
            prompts={PROMPT_LIBRARY}
            selectedPromptIds={packPromptIds}
            onTogglePack={togglePromptPack}
            focusedPromptId={focusedPromptId}
          />
        )}

        {section === 'ecosystem' && <EcosystemView resources={ECOSYSTEM_RESOURCES} />}

        {section === 'playbook' && <PlaybookView />}

        {section === 'patterns' && (
          <>
            {/* Use-case presets ("Building a...") */}
            <div className="pb-4 space-y-2">
              <div className="text-[11px] font-medium text-[var(--ink-subtle)]">
                Building a...
              </div>
              <div className="flex flex-wrap gap-1.5">
                <button
                  type="button"
                  onClick={() => {
                    setUseCase('all');
                    setCatTab('all');
                  }}
                  className={`px-2.5 py-1 rounded-lg text-xs font-medium transition cursor-pointer ${
                    useCase === 'all'
                      ? 'bg-[var(--accent-soft)] text-[var(--accent)] ring-1 ring-[var(--accent)]/25'
                      : 'bg-[var(--surface)] text-[var(--ink-muted)] shadow-[0_0_0_1px_var(--ring)] hover:text-[var(--ink)]'
                  }`}
                >
                  Everything
                </button>
                {USE_CASES.map((uc) => (
                  <button
                    key={uc.id}
                    type="button"
                    title={uc.description}
                    onClick={() => {
                      setUseCase(uc.id);
                      setCatTab('all');
                    }}
                    className={`px-2.5 py-1 rounded-lg text-xs font-medium transition cursor-pointer ${
                      useCase === uc.id
                        ? 'bg-[var(--accent-soft)] text-[var(--accent)] ring-1 ring-[var(--accent)]/25'
                        : 'bg-[var(--surface)] text-[var(--ink-muted)] shadow-[0_0_0_1px_var(--ring)] hover:text-[var(--ink)]'
                    }`}
                  >
                    {uc.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Category pills */}
            <nav aria-label="Categories" className="pb-4 flex flex-wrap items-center gap-1.5">
              <button
                type="button"
                onClick={() => setCatTab('all')}
                className={`px-3 py-1.5 rounded-full text-xs font-medium transition cursor-pointer ${
                  catTab === 'all'
                    ? 'bg-[var(--ink)] text-[var(--bg)]'
                    : 'bg-[var(--surface)] text-[var(--ink-muted)] shadow-[0_0_0_1px_var(--ring)] hover:text-[var(--ink)]'
                }`}
              >
                All <span className="opacity-70 tabular-nums ml-0.5">{CATALOG.length}</span>
              </button>

              {CATEGORIES.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => {
                    setCatTab(cat.id);
                    setUseCase('all');
                  }}
                  className={`px-3 py-1.5 rounded-full text-xs font-medium transition cursor-pointer ${
                    catTab === cat.id
                      ? 'bg-[var(--ink)] text-[var(--bg)]'
                      : 'bg-[var(--surface)] text-[var(--ink-muted)] shadow-[0_0_0_1px_var(--ring)] hover:text-[var(--ink)]'
                  }`}
                >
                  {cat.shortTitle}{' '}
                  <span className="opacity-70 tabular-nums ml-0.5">{counts.byCat[cat.id] ?? 0}</span>
                </button>
              ))}
            </nav>

            {/* Search, platform, and source filters */}
            <div className="pb-5 flex flex-col lg:flex-row lg:items-center justify-between gap-3">
              <div className="relative flex-1 max-w-sm">
                <Search className="w-3.5 h-3.5 text-[var(--ink-subtle)] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Filter by name, app (Figma, iOS), or tag..."
                  aria-label="Filter patterns"
                  className="w-full h-9 pl-8 pr-3 rounded-lg bg-[var(--surface)] shadow-[0_0_0_1px_var(--ring)] text-xs text-[var(--ink)] placeholder:text-[var(--ink-subtle)] outline-none focus:shadow-[0_0_0_2px_var(--accent)]"
                />
              </div>

              <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-[11px] font-medium">
                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    onClick={() => setPlatform('all')}
                    className={`px-2 py-1 rounded-md cursor-pointer ${
                      platform === 'all' ? 'bg-[var(--surface-subtle)] text-[var(--ink)]' : 'text-[var(--ink-muted)] hover:text-[var(--ink)]'
                    }`}
                  >
                    All platforms
                  </button>
                  {PLATFORMS.map((p) => (
                    <button
                      key={p.id}
                      type="button"
                      onClick={() => setPlatform(p.id)}
                      className={`px-2 py-1 rounded-md cursor-pointer ${
                        platform === p.id ? 'bg-[var(--surface-subtle)] text-[var(--ink)]' : 'text-[var(--ink-muted)] hover:text-[var(--ink)]'
                      }`}
                    >
                      {p.label}
                    </button>
                  ))}
                </div>

                <div className="flex items-center gap-1">
                  {(
                    [
                      ['all', 'All sources'],
                      ['tiktok', 'TikTok'],
                      ['curated', 'Added'],
                      ['canvas', 'Canvas'],
                    ] as [SourceFilter, string][]
                  ).map(([value, label]) => (
                    <button
                      key={value}
                      type="button"
                      onClick={() => setSourceFilter(value)}
                      className={`px-2 py-1 rounded-md transition cursor-pointer ${
                        sourceFilter === value
                          ? 'bg-[var(--accent-soft)] text-[var(--accent)]'
                          : 'text-[var(--ink-muted)] hover:text-[var(--ink)]'
                      }`}
                    >
                      {label}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {activeCategoryMeta && (
              <div className="mb-5 flex flex-wrap items-baseline justify-between gap-2">
                <div>
                  <h2 className="text-lg font-semibold tracking-tight text-[var(--ink)]">
                    {activeCategoryMeta.title}
                  </h2>
                  <p className="text-xs text-[var(--ink-muted)] mt-0.5">
                    {activeCategoryMeta.description}
                  </p>
                </div>
                <span className="text-xs font-mono text-[var(--ink-subtle)]">
                  {activeCategoryMeta.skillPath}
                </span>
              </div>
            )}

            {catTab === 'anti-patterns' && <UnslopBanner />}

            {filtered.length === 0 ? (
              <div className="card-shell rounded-2xl py-16 text-center space-y-2">
                <p className="text-sm font-medium text-[var(--ink)]">No matching patterns</p>
                <p className="text-xs text-[var(--ink-muted)]">
                  Clear your search, platform, or use-case filter to browse all {CATALOG.length} patterns.
                </p>
                <button
                  type="button"
                  onClick={resetAllFilters}
                  className="mt-2 px-3.5 py-1.5 rounded-lg bg-[var(--ink)] text-[var(--bg)] text-xs font-medium cursor-pointer"
                >
                  Reset filters
                </button>
              </div>
            ) : (
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {filtered.map((item) => (
                  <PatternCard
                    key={item.id}
                    item={item}
                    inPack={packPatternIds.has(item.id)}
                    onTogglePack={togglePatternPack}
                    onOpenDetail={setSelected}
                  />
                ))}
              </div>
            )}
          </>
        )}
      </main>

      <footer className="border-t border-[var(--ring)] py-6 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2 text-xs text-[var(--ink-subtle)]">
          <span>Agent UI Library · Open cross-platform reference for humans and AI coding agents</span>
          <span>Live CSS + targeted canvas · Respects prefers-reduced-motion</span>
        </div>
      </footer>

      <PromptPackBar
        selectedPatterns={selectedPackPatterns}
        selectedFoundations={selectedPackFoundations}
        selectedPrompts={selectedPackPrompts}
        onRemovePattern={togglePatternPack}
        onRemoveFoundation={toggleFoundationPack}
        onRemovePrompt={togglePromptPack}
        onClearAll={() => {
          setPackPatternIds(new Set());
          setPackFoundationIds(new Set());
          setPackPromptIds(new Set());
        }}
      />

      <DetailDrawer
        item={selected}
        inPack={selected ? packPatternIds.has(selected.id) : false}
        onTogglePack={togglePatternPack}
        onClose={() => setSelected(null)}
      />

      <CommandMenuModal
        open={cmdOpen}
        items={CATALOG}
        foundations={FOUNDATION_CHAPTERS}
        prompts={PROMPT_LIBRARY}
        ecosystem={ECOSYSTEM_RESOURCES}
        onClose={() => setCmdOpen(false)}
        onSelectPattern={(item) => setSelected(item)}
        onSelectFoundation={(f) => {
          setSection('foundations');
          setFocusedFoundationId(null);
          window.setTimeout(() => setFocusedFoundationId(f.id), 0);
        }}
        onSelectPrompt={(p) => {
          setSection('prompts');
          setFocusedPromptId(p.id);
        }}
        onSelectEcosystem={() => setSection('ecosystem')}
      />
    </div>
  );
}

export default App;
