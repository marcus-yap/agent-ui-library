import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { ArrowUp, Moon, Search, Sun } from 'lucide-react';
import { CATALOG } from './data/catalog';
import { FOUNDATION_CHAPTERS } from './data/foundations';
import { CATEGORIES, PLATFORMS, USE_CASES } from './data/categories';
import { USE_CASE_CURATED_IDS } from './data/patternEnrichment';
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

const VALID_SECTIONS = new Set<Section>(['patterns', 'foundations', 'prompts', 'ecosystem', 'playbook']);
const VALID_CATS = new Set<CategoryId>(CATEGORIES.map((c) => c.id));
const VALID_USE_CASES = new Set<UseCaseId>(USE_CASES.map((u) => u.id));
const VALID_PLATFORMS = new Set<Platform>(PLATFORMS.map((p) => p.id));

function readInitialParams() {
  try {
    return new URLSearchParams(window.location.search);
  } catch {
    return new URLSearchParams();
  }
}

export function App() {
  const [dark, setDark] = useState(() =>
    document.documentElement.classList.contains('dark'),
  );
  const [section, setSection] = useState<Section>(() => {
    const raw = readInitialParams().get('tab') as Section | null;
    return raw && VALID_SECTIONS.has(raw) ? raw : 'patterns';
  });
  const [catTab, setCatTab] = useState<'all' | CategoryId>(() => {
    const raw = readInitialParams().get('cat') as CategoryId | null;
    return raw && VALID_CATS.has(raw) ? raw : 'all';
  });
  const [useCase, setUseCase] = useState<'all' | UseCaseId>(() => {
    const raw = readInitialParams().get('use') as UseCaseId | null;
    return raw && VALID_USE_CASES.has(raw) ? raw : 'all';
  });
  const [platform, setPlatform] = useState<'all' | Platform>(() => {
    const raw = readInitialParams().get('platform') as Platform | null;
    return raw && VALID_PLATFORMS.has(raw) ? raw : 'all';
  });
  const [query, setQuery] = useState(() => readInitialParams().get('q') ?? '');
  const [selected, setSelected] = useState<CatalogItem | null>(null);
  const [focusedFoundationId, setFocusedFoundationId] = useState<string | null>(null);
  const [focusedPromptId, setFocusedPromptId] = useState<string | null>(null);
  const [cmdOpen, setCmdOpen] = useState(false);

  // Desktop sliding segmented nav indicator
  const navRef = useRef<HTMLElement | null>(null);
  const navBtnRefs = useRef<Partial<Record<Section, HTMLButtonElement | null>>>({});
  const [navPill, setNavPill] = useState<{ left: number; width: number }>({ left: 0, width: 0 });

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

  // Sync shareable filter/tab state into URL query params (preserving base path)
  useEffect(() => {
    try {
      const params = new URLSearchParams();
      if (section !== 'patterns') params.set('tab', section);
      if (catTab !== 'all') params.set('cat', catTab);
      if (useCase !== 'all') params.set('use', useCase);
      if (platform !== 'all') params.set('platform', platform);
      if (query.trim()) params.set('q', query.trim());
      const qs = params.toString();
      const nextUrl = `${window.location.pathname}${qs ? `?${qs}` : ''}${window.location.hash}`;
      const currUrl = `${window.location.pathname}${window.location.search}${window.location.hash}`;
      if (nextUrl !== currUrl) {
        window.history.replaceState(null, '', nextUrl);
      }
    } catch {
      // ignore history errors in restricted environments
    }
  }, [section, catTab, useCase, platform, query]);

  // Measure sliding segmented nav pill cleanly on section/resize/font load
  useLayoutEffect(() => {
    const updatePill = () => {
      const btn = navBtnRefs.current[section];
      if (!btn || btn.offsetWidth === 0) {
        setNavPill({ left: 0, width: 0 });
        return;
      }
      setNavPill({ left: btn.offsetLeft, width: btn.offsetWidth });
    };
    updatePill();
    const ro = new ResizeObserver(updatePill);
    if (navRef.current) ro.observe(navRef.current);
    window.addEventListener('resize', updatePill);
    document.fonts?.ready?.then(updatePill).catch(() => {});
    return () => {
      ro.disconnect();
      window.removeEventListener('resize', updatePill);
    };
  }, [section]);

  const scopedByUseCaseAndQuery = useMemo(() => {
    const q = query.trim().toLowerCase();
    return CATALOG.filter((item) => {
      if (useCase !== 'all' && !(item.useCases ?? []).includes(useCase)) return false;
      if (platform !== 'all' && !(item.platforms ?? []).includes(platform)) return false;
      if (!q) return true;
      return (
        item.title.toLowerCase().includes(q) ||
        item.summary.toLowerCase().includes(q) ||
        item.id.toLowerCase().includes(q) ||
        item.tags.some((tag) => tag.toLowerCase().includes(q)) ||
        (item.realWorldExamples ?? []).some((ex) => ex.toLowerCase().includes(q))
      );
    });
  }, [useCase, platform, query]);

  const filtered = useMemo(() => {
    const base =
      catTab === 'all'
        ? scopedByUseCaseAndQuery
        : scopedByUseCaseAndQuery.filter((item) => item.category === catTab);
    if (useCase === 'all') return base;
    const order = USE_CASE_CURATED_IDS[useCase] ?? [];
    const rank = new Map(order.map((id, idx) => [id, idx]));
    return [...base].sort((a, b) => {
      const ra = rank.has(a.id) ? rank.get(a.id)! : order.length + 1000;
      const rb = rank.has(b.id) ? rank.get(b.id)! : order.length + 1000;
      return ra - rb;
    });
  }, [scopedByUseCaseAndQuery, catTab, useCase]);

  const scopedCategoryCounts = useMemo(() => {
    const byCat: Record<string, number> = {};
    for (const item of scopedByUseCaseAndQuery) {
      byCat[item.category] = (byCat[item.category] ?? 0) + 1;
    }
    return byCat;
  }, [scopedByUseCaseAndQuery]);

  const useCaseCounts = useMemo(() => {
    const countsMap: Record<string, number> = {};
    for (const uc of USE_CASES) {
      countsMap[uc.id] = CATALOG.filter((i) => (i.useCases ?? []).includes(uc.id)).length;
    }
    return countsMap;
  }, []);

  const [scrolled, setScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [showTopBtn, setShowTopBtn] = useState(false);
  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 12);
      setShowTopBtn(y > 900);
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(max > 0 ? Math.min(1, Math.max(0, y / max)) : 0);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [section]);

  const activeCategoryMeta = catTab !== 'all' ? CATEGORIES.find((c) => c.id === catTab) : null;
  const activeUseCaseMeta = useCase !== 'all' ? USE_CASES.find((u) => u.id === useCase) : null;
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
    setQuery('');
  };

  const totalPack = packPatternIds.size + packFoundationIds.size + packPromptIds.size;

  return (
    <div className="min-h-screen flex flex-col">
      {/* Sticky Apple Liquid Glass header */}
      <header
        className={`sticky top-0 z-30 transition-[background-color,box-shadow] duration-200 ${
          scrolled ? 'glass-header' : 'bg-[var(--bg)]'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-14 flex items-center justify-between gap-3">
          <div className="flex items-center gap-5 min-w-0">
            <button
              type="button"
              onClick={() => {
                setSection('patterns');
                setFocusedFoundationId(null);
                setFocusedPromptId(null);
                resetAllFilters();
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="flex items-center gap-2.5 text-left cursor-pointer shrink-0 active:scale-[0.98] transition-transform duration-100"
            >
              <span className="w-6 h-6 rounded-md bg-[var(--ink)] text-[var(--bg)] text-[11px] font-bold flex items-center justify-center">
                UI
              </span>
              <span className="text-sm font-semibold tracking-tight text-[var(--ink)] hidden sm:inline">
                Agent UI Library
              </span>
            </button>

            <nav
              ref={navRef}
              aria-label="Sections"
              className="hidden lg:flex relative items-center p-1 rounded-xl bg-[var(--surface-subtle)]/80 shadow-[inset_0_0_0_1px_var(--ring)]"
            >
              <span
                aria-hidden="true"
                className="pointer-events-none absolute top-1 bottom-1 left-0 rounded-lg bg-[var(--surface)] dark:bg-[var(--surface-elevated)] shadow-[0_0_0_1px_var(--ring),0_1px_2px_rgba(0,0,0,0.06)] transition-[transform,width,opacity] duration-[240ms] ease-[cubic-bezier(0.22,1,0.36,1)]"
                style={{
                  transform: `translateX(${navPill.left}px)`,
                  width: navPill.width,
                  opacity: navPill.width > 0 ? 1 : 0,
                }}
              />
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
                  ref={(el) => {
                    navBtnRefs.current[id] = el;
                  }}
                  type="button"
                  onClick={() => {
                    setSection(id);
                    if (id !== 'foundations') setFocusedFoundationId(null);
                    if (id !== 'prompts') setFocusedPromptId(null);
                  }}
                  className={`relative z-10 px-2.5 py-1 rounded-lg text-xs font-medium transition-colors duration-150 cursor-pointer inline-flex items-center gap-1 whitespace-nowrap ${
                    section === id
                      ? 'text-[var(--ink)]'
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
              className="h-8 px-2.5 sm:px-3 rounded-lg bg-[var(--surface)] shadow-[0_0_0_1px_var(--ring-strong)] hover:bg-[var(--surface-hover)] text-xs text-[var(--ink-muted)] inline-flex items-center gap-2 active:scale-[0.97] transition-[background-color,transform] duration-150 cursor-pointer"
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
              className="hidden sm:inline-flex h-8 px-3 rounded-lg bg-[var(--surface)] shadow-[0_0_0_1px_var(--ring)] hover:bg-[var(--surface-hover)] text-xs font-medium text-[var(--ink)] items-center active:scale-[0.97] transition-[background-color,transform] duration-150"
            >
              GitHub
            </a>

            <button
              type="button"
              onClick={toggleTheme}
              aria-label={dark ? 'Switch to light mode' : 'Switch to dark mode'}
              className="relative w-8 h-8 rounded-lg bg-[var(--surface)] shadow-[0_0_0_1px_var(--ring)] hover:bg-[var(--surface-hover)] flex items-center justify-center text-[var(--ink)] active:scale-[0.95] transition-[background-color,transform] duration-150 cursor-pointer"
            >
              <Sun
                className={`w-4 h-4 absolute transition-[opacity,transform] duration-200 ease-out ${
                  dark ? 'opacity-100 scale-100 rotate-0' : 'opacity-0 scale-50 -rotate-45'
                }`}
              />
              <Moon
                className={`w-4 h-4 absolute transition-[opacity,transform] duration-200 ease-out ${
                  dark ? 'opacity-0 scale-50 rotate-45' : 'opacity-100 scale-100 rotate-0'
                }`}
              />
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
        {/* Reading scroll progress hairline */}
        <div
          aria-hidden="true"
          className="pointer-events-none h-[2px] w-full overflow-hidden"
        >
          <div
            className="h-full bg-[var(--accent)]/85 origin-left transition-opacity duration-200"
            style={{
              transform: `scaleX(${scrollProgress})`,
              opacity: scrolled ? 1 : 0,
            }}
          />
        </div>
      </header>

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 pt-8 pb-24">
        {/* Hero shown on Patterns tab */}
        {section === 'patterns' && (
          <section className="max-w-3xl space-y-3 pb-7">
            <h1 className="text-3xl sm:text-4xl font-semibold tracking-[-0.025em] leading-tight text-[var(--ink)] text-balance">
              Cross-platform UI craft, HIG foundations, and anti-slop reference
            </h1>
            <p className="text-sm sm:text-[15px] leading-relaxed text-[var(--ink-muted)] text-pretty">
              Live CSS and canvas examples across web, mobile (iOS & Android), and desktop (macOS & Windows), paired with {FOUNDATION_CHAPTERS.length} interactive Foundations & HIG chapters, {PROMPT_LIBRARY.length} agent prompts, {ECOSYSTEM_RESOURCES.length} tools & archives, and a 1-click Prompt Pack builder.
            </p>
            <div className="pt-1 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-[var(--ink-subtle)] tabular-nums">
              <button
                type="button"
                onClick={resetAllFilters}
                className="hover:text-[var(--ink)] transition-colors cursor-pointer"
              >
                {CATALOG.length} live patterns
              </button>
              <button
                type="button"
                onClick={() => setSection('foundations')}
                className="hover:text-[var(--accent)] transition-colors cursor-pointer"
              >
                {FOUNDATION_CHAPTERS.length} HIG & foundation chapters
              </button>
              <button
                type="button"
                onClick={() => setSection('prompts')}
                className="hover:text-[var(--accent)] transition-colors cursor-pointer"
              >
                {PROMPT_LIBRARY.length} agent prompts
              </button>
              <button
                type="button"
                onClick={() => setSection('ecosystem')}
                className="hover:text-[var(--accent)] transition-colors cursor-pointer"
              >
                {ECOSYSTEM_RESOURCES.length} tools & archives
              </button>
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
                  className={`px-2.5 py-1 rounded-lg text-xs font-medium transition cursor-pointer inline-flex items-center gap-1 ${
                    useCase === 'all'
                      ? 'bg-[var(--accent-soft)] text-[var(--accent)] ring-1 ring-[var(--accent)]/25'
                      : 'bg-[var(--surface)] text-[var(--ink-muted)] shadow-[0_0_0_1px_var(--ring)] hover:text-[var(--ink)]'
                  }`}
                >
                  <span>Everything</span>
                  <span className="text-[10.5px] opacity-65 tabular-nums">{CATALOG.length}</span>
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
                    className={`px-2.5 py-1 rounded-lg text-xs font-medium transition cursor-pointer inline-flex items-center gap-1 ${
                      useCase === uc.id
                        ? 'bg-[var(--accent-soft)] text-[var(--accent)] ring-1 ring-[var(--accent)]/25'
                        : 'bg-[var(--surface)] text-[var(--ink-muted)] shadow-[0_0_0_1px_var(--ring)] hover:text-[var(--ink)]'
                    }`}
                  >
                    <span>{uc.label}</span>
                    <span className="text-[10.5px] opacity-65 tabular-nums">{useCaseCounts[uc.id] ?? 0}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Category pills (dynamic counts scoped to active preset/platform/search) */}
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
                All <span className="opacity-70 tabular-nums ml-0.5">{scopedByUseCaseAndQuery.length}</span>
              </button>

              {CATEGORIES.map((cat) => {
                const catCount = scopedCategoryCounts[cat.id] ?? 0;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => setCatTab(cat.id)}
                    className={`px-3 py-1.5 rounded-full text-xs font-medium transition cursor-pointer ${
                      catTab === cat.id
                        ? 'bg-[var(--ink)] text-[var(--bg)]'
                        : catCount === 0
                        ? 'bg-[var(--surface)] text-[var(--ink-subtle)] shadow-[0_0_0_1px_var(--ring)] opacity-45 hover:opacity-80'
                        : 'bg-[var(--surface)] text-[var(--ink-muted)] shadow-[0_0_0_1px_var(--ring)] hover:text-[var(--ink)]'
                    }`}
                  >
                    {cat.shortTitle}{' '}
                    <span className="opacity-70 tabular-nums ml-0.5">{catCount}</span>
                  </button>
                );
              })}
            </nav>

            {/* Search and platform filters */}
            <div className="pb-5 flex flex-col lg:flex-row lg:items-center justify-between gap-3">
              <div className="relative flex-1 max-w-sm">
                <Search className="w-3.5 h-3.5 text-[var(--ink-subtle)] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Filter by name, app (Figma, iOS), or tag…"
                  aria-label="Filter patterns"
                  spellCheck={false}
                  className="w-full h-9 pl-8 pr-3 rounded-lg bg-[var(--surface)] shadow-[0_0_0_1px_var(--ring)] text-base sm:text-xs text-[var(--ink)] placeholder:text-[var(--ink-subtle)] outline-none focus:shadow-[0_0_0_2px_var(--accent)]"
                />
              </div>

              <div className="flex flex-wrap items-center gap-1 text-[11px] font-medium">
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
            </div>

            {activeUseCaseMeta && catTab === 'all' && (
              <div className="mb-5 px-4 py-3 rounded-xl bg-[var(--accent-soft)] shadow-[inset_0_0_0_1px_rgba(37,99,235,0.18)] flex flex-wrap items-center justify-between gap-2">
                <div className="min-w-0">
                  <div className="flex flex-wrap items-baseline gap-2">
                    <h2 className="text-sm font-semibold text-[var(--ink)]">
                      Building a {activeUseCaseMeta.label}
                    </h2>
                    <span className="text-[11px] font-medium text-[var(--accent)] tabular-nums">
                      Showing {filtered.length} of {CATALOG.length} patterns
                    </span>
                  </div>
                  <p className="text-xs text-[var(--ink-muted)] mt-0.5">
                    {activeUseCaseMeta.description}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setUseCase('all')}
                  className="px-2.5 py-1 rounded-lg bg-[var(--surface)] shadow-[0_0_0_1px_var(--ring-strong)] text-xs font-medium text-[var(--ink)] hover:bg-[var(--surface-hover)] active:scale-[0.97] transition-[background-color,transform] duration-150 cursor-pointer shrink-0"
                >
                  Clear preset
                </button>
              </div>
            )}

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
        <div className="max-w-7xl mx-auto sm:pr-24 flex flex-wrap items-center justify-between gap-2 text-xs text-[var(--ink-subtle)]">
          <span>Agent UI Library · Open cross-platform reference for humans and AI coding agents</span>
          <span>Live CSS + targeted canvas · Press / to search · Respects prefers-reduced-motion</span>
        </div>
      </footer>

      {showTopBtn && (
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          aria-label="Back to top"
          className={`hidden sm:inline-flex fixed right-5 z-30 h-9 px-3 rounded-full elevated-surface text-xs font-medium text-[var(--ink)] items-center gap-1.5 hover:bg-[var(--surface-hover)] active:scale-[0.96] transition-[background-color,transform] duration-150 cursor-pointer pack-bar-enter ${
            totalPack > 0 ? 'bottom-20' : 'bottom-5'
          }`}
        >
          <ArrowUp className="w-3.5 h-3.5 text-[var(--ink-muted)]" />
          <span>Top</span>
        </button>
      )}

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
          setFocusedPromptId(null);
          window.setTimeout(() => setFocusedPromptId(p.id), 0);
        }}
        onSelectEcosystem={() => setSection('ecosystem')}
      />
    </div>
  );
}

export default App;
