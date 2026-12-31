import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { ArrowRight, ArrowUp, ChevronDown, Moon, Search, Sun, X } from 'lucide-react';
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
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);
  const [selected, setSelected] = useState<CatalogItem | null>(null);
  const [focusedFoundationId, setFocusedFoundationId] = useState<string | null>(null);
  const [focusedPromptId, setFocusedPromptId] = useState<string | null>(null);
  const [cmdOpen, setCmdOpen] = useState(false);

  // Desktop sliding underline nav indicator
  const navRef = useRef<HTMLElement | null>(null);
  const navBtnRefs = useRef<Partial<Record<Section, HTMLButtonElement | null>>>({});
  const [navLine, setNavLine] = useState<{ left: number; width: number }>({ left: 0, width: 0 });

  // Platform sliding segmented toggle indicator
  const platformRef = useRef<HTMLDivElement | null>(null);
  const platformBtnRefs = useRef<Partial<Record<'all' | Platform, HTMLButtonElement | null>>>({});
  const [platformPill, setPlatformPill] = useState<{ left: number; width: number }>({ left: 0, width: 0 });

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

  // Atomic theme switch to eliminate staggered CSS color flashes
  const toggleTheme = () => {
    const root = document.documentElement;
    const next = !dark;
    root.classList.add('theme-switching');
    root.classList.toggle('dark', next);
    setDark(next);
    try {
      localStorage.setItem('agent-ui-theme', next ? 'dark' : 'light');
    } catch {
      // ignore storage error
    }
    window.requestAnimationFrame(() => {
      window.requestAnimationFrame(() => {
        root.classList.remove('theme-switching');
      });
    });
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

  // Measure sliding bottom hairline nav indicator cleanly on section/resize/font load
  useLayoutEffect(() => {
    const updateLine = () => {
      const btn = navBtnRefs.current[section];
      if (!btn || btn.offsetWidth === 0) {
        setNavLine({ left: 0, width: 0 });
        return;
      }
      setNavLine({ left: btn.offsetLeft + 10, width: Math.max(0, btn.offsetWidth - 20) });
    };
    updateLine();
    const ro = new ResizeObserver(updateLine);
    if (navRef.current) ro.observe(navRef.current);
    window.addEventListener('resize', updateLine);
    document.fonts?.ready?.then(updateLine).catch(() => {});
    return () => {
      ro.disconnect();
      window.removeEventListener('resize', updateLine);
    };
  }, [section]);

  // Measure sliding platform segmented control pill
  useLayoutEffect(() => {
    const updatePill = () => {
      const btn = platformBtnRefs.current[platform];
      if (!btn || btn.offsetWidth === 0) {
        setPlatformPill({ left: 0, width: 0 });
        return;
      }
      setPlatformPill({ left: btn.offsetLeft, width: btn.offsetWidth });
    };
    updatePill();
    const ro = new ResizeObserver(updatePill);
    if (platformRef.current) ro.observe(platformRef.current);
    window.addEventListener('resize', updatePill);
    document.fonts?.ready?.then(updatePill).catch(() => {});
    return () => {
      ro.disconnect();
      window.removeEventListener('resize', updatePill);
    };
  }, [platform, section]);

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

  const hasActiveFilters =
    catTab !== 'all' || useCase !== 'all' || platform !== 'all' || query.trim().length > 0;
  const mobileActiveFilterCount = (useCase !== 'all' ? 1 : 0) + (platform !== 'all' ? 1 : 0);
  const totalPack = packPatternIds.size + packFoundationIds.size + packPromptIds.size;

  const streamHeading = activeCategoryMeta && activeUseCaseMeta
    ? `${activeCategoryMeta.title} · ${activeUseCaseMeta.label}`
    : activeCategoryMeta
    ? activeCategoryMeta.title
    : activeUseCaseMeta
    ? `Building a ${activeUseCaseMeta.label}`
    : 'All patterns';

  const streamDescription = activeCategoryMeta
    ? activeCategoryMeta.description
    : activeUseCaseMeta
    ? activeUseCaseMeta.description
    : 'Live CSS and canvas specimens sorted across controls, motion, native surfaces, and anti-slop checks.';

  const navigateSection = (id: Section) => {
    setSection(id);
    if (id !== 'foundations') setFocusedFoundationId(null);
    if (id !== 'prompts') setFocusedPromptId(null);
  };

  return (
    <div className="min-h-screen flex flex-col">
      {/* Calm Editorial Sticky Header */}
      <header
        className={`sticky top-0 z-30 transition-[background-color,box-shadow] duration-200 ${
          scrolled ? 'glass-header' : 'bg-[var(--bg)] shadow-[0_1px_0_var(--ring)]'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-14 flex items-center justify-between gap-4">
          <div className="flex items-center gap-7 min-w-0">
            <button
              type="button"
              onClick={() => {
                navigateSection('patterns');
                resetAllFilters();
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="font-display text-[19px] font-medium tracking-[-0.02em] text-[var(--ink)] hover:text-[var(--accent-text)] transition-colors duration-150 cursor-pointer shrink-0 whitespace-nowrap"
            >
              Agent UI Library
            </button>

            <nav
              ref={navRef}
              aria-label="Sections"
              className="hidden lg:flex relative items-stretch h-14 gap-0.5"
            >
              {(
                [
                  ['patterns', 'Patterns', CATALOG.length],
                  ['foundations', 'Foundations', FOUNDATION_CHAPTERS.length],
                  ['prompts', 'Prompts', PROMPT_LIBRARY.length],
                  ['ecosystem', 'Ecosystem', ECOSYSTEM_RESOURCES.length],
                  ['playbook', 'Playbook', null],
                ] as [Section, string, number | null][]
              ).map(([id, label, count]) => (
                <button
                  key={id}
                  ref={(el) => {
                    navBtnRefs.current[id] = el;
                  }}
                  type="button"
                  onClick={() => navigateSection(id)}
                  className={`relative px-2.5 inline-flex items-center gap-1.5 text-[13px] transition-colors duration-150 cursor-pointer whitespace-nowrap ${
                    section === id
                      ? 'text-[var(--ink)] font-medium'
                      : 'text-[var(--ink-muted)] hover:text-[var(--ink)]'
                  }`}
                >
                  <span>{label}</span>
                  {count !== null && (
                    <span className="font-mono text-[10.5px] text-[var(--ink-subtle)] tabular-nums">
                      {count}
                    </span>
                  )}
                </button>
              ))}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute bottom-0 left-0 h-[2px] bg-[var(--ink)] transition-[transform,width,opacity] duration-[240ms] ease-[cubic-bezier(0.22,1,0.36,1)]"
                style={{
                  transform: `translateX(${navLine.left}px)`,
                  width: navLine.width,
                  opacity: navLine.width > 0 ? 1 : 0,
                }}
              />
            </nav>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setCmdOpen(true)}
              className="h-8 px-2.5 rounded-lg hover:bg-[var(--surface-hover)] text-xs text-[var(--ink-muted)] hover:text-[var(--ink)] inline-flex items-center gap-2 active:scale-[0.97] transition-[background-color,color,transform] duration-150 cursor-pointer"
            >
              <Search className="w-3.5 h-3.5" />
              <span className="hidden md:inline">Search</span>
              <kbd className="font-mono text-[10px] px-1 py-0.5 rounded bg-[var(--surface-subtle)] text-[var(--ink-subtle)]">
                ⌘K
              </kbd>
            </button>

            <span aria-hidden="true" className="hidden sm:block h-3.5 w-px bg-[var(--ring-strong)]" />

            <a
              href="https://github.com/marcus-yap/agent-ui-library"
              target="_blank"
              rel="noreferrer"
              className="hidden sm:inline-flex h-8 px-2 items-center text-xs font-medium text-[var(--ink-muted)] hover:text-[var(--ink)] transition-colors duration-150"
            >
              GitHub
            </a>

            <button
              type="button"
              onClick={toggleTheme}
              aria-label={dark ? 'Switch to light mode' : 'Switch to dark mode'}
              className="relative w-8 h-8 rounded-full hover:bg-[var(--surface-hover)] flex items-center justify-center text-[var(--ink-muted)] hover:text-[var(--ink)] active:scale-[0.95] transition-[background-color,color,transform] duration-150 cursor-pointer"
            >
              <Sun
                className={`w-4 h-4 absolute transition-[opacity,transform,filter] duration-200 ease-out ${
                  dark
                    ? 'opacity-100 scale-100 rotate-0 blur-0'
                    : 'opacity-0 scale-75 -rotate-45 blur-[3px]'
                }`}
              />
              <Moon
                className={`w-4 h-4 absolute transition-[opacity,transform,filter] duration-200 ease-out ${
                  dark
                    ? 'opacity-0 scale-75 rotate-45 blur-[3px]'
                    : 'opacity-100 scale-100 rotate-0 blur-0'
                }`}
              />
            </button>
          </div>
        </div>

        {/* Mobile / tablet clean underline nav strip */}
        <nav
          aria-label="Mobile sections"
          className="lg:hidden flex items-center gap-4 px-4 sm:px-6 overflow-x-auto demo-no-scrollbar border-t border-[var(--ring)]/60"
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
              onClick={() => navigateSection(id)}
              className={`py-2 text-[12px] border-b-2 transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                section === id
                  ? 'border-[var(--ink)] text-[var(--ink)] font-medium'
                  : 'border-transparent text-[var(--ink-muted)] hover:text-[var(--ink)]'
              }`}
            >
              {label}
            </button>
          ))}
        </nav>

        {/* Reading scroll progress hairline */}
        <div aria-hidden="true" className="pointer-events-none h-[2px] w-full overflow-hidden">
          <div
            className="h-full bg-[var(--accent)] origin-left transition-opacity duration-200"
            style={{
              transform: `scaleX(${scrollProgress})`,
              opacity: scrolled ? 1 : 0,
            }}
          />
        </div>
      </header>

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-24">
        {/* Asymmetric Editorial Masthead on Patterns tab */}
        {section === 'patterns' && (
          <section className="grid lg:grid-cols-[minmax(0,1fr)_288px] gap-8 lg:gap-12 items-end pt-4 sm:pt-8 pb-8 border-b border-[var(--ring)]">
            <div className="space-y-3.5 max-w-2xl">
              <h1 className="font-display text-[34px] sm:text-[46px] font-normal leading-[1.06] tracking-[-0.025em] text-[var(--ink)] text-balance">
                Cross-platform UI craft, HIG foundations, and anti-slop patterns
              </h1>
              <p className="text-[14.5px] leading-[1.6] text-[var(--ink-muted)] max-w-[56ch] text-pretty">
                Live CSS and canvas references for web, mobile, and desktop interfaces. Copy individual specs into your prompt or combine patterns, HIG chapters, and agent rules into one brief.
              </p>
            </div>

            {/* Swiss Editorial Inventory Ledger */}
            <div
              aria-label="Library inventory"
              className="divide-y divide-[var(--ring)] border-t border-b border-[var(--ring)] text-[13px]"
            >
              {(
                [
                  [CATALOG.length, 'Live patterns', () => resetAllFilters()],
                  [FOUNDATION_CHAPTERS.length, 'Foundations & HIG', () => navigateSection('foundations')],
                  [PROMPT_LIBRARY.length, 'Agent prompts', () => navigateSection('prompts')],
                  [ECOSYSTEM_RESOURCES.length, 'Tools & archives', () => navigateSection('ecosystem')],
                ] as [number, string, () => void][]
              ).map(([count, label, onClick]) => (
                <button
                  key={label}
                  type="button"
                  onClick={onClick}
                  className="group w-full py-2 flex items-center justify-between gap-3 text-left hover:text-[var(--accent-text)] transition-colors duration-150 cursor-pointer"
                >
                  <span className="flex items-baseline gap-3">
                    <span className="font-mono text-[12px] tabular-nums text-[var(--ink)] group-hover:text-[var(--accent-text)] w-7">
                      {count}
                    </span>
                    <span className="text-[var(--ink-muted)] group-hover:text-[var(--ink)] transition-colors">
                      {label}
                    </span>
                  </span>
                  <ArrowRight className="w-3.5 h-3.5 text-[var(--ink-subtle)] group-hover:text-[var(--accent-text)] group-hover:translate-x-0.5 transition-[transform,color] duration-150" />
                </button>
              ))}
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
          <div className="lg:grid lg:grid-cols-[216px_minmax(0,1fr)] lg:gap-10 xl:gap-12 pt-5 lg:pt-8 items-start">
            {/* Desktop Sticky Left Index Rail (zero-gap hover lists, aligned to 3 clean rails) */}
            <aside
              aria-label="Pattern index filters"
              className="hidden lg:block sticky top-[74px] max-h-[calc(100vh-92px)] overflow-y-auto demo-no-scrollbar pr-2 pb-10 space-y-6"
            >
              {/* Bottom-hairline search */}
              <div className="border-b border-[var(--ring-strong)] focus-within:border-[var(--accent)] pb-1.5 flex items-center gap-2 transition-colors duration-150">
                <Search className="w-3.5 h-3.5 text-[var(--ink-subtle)] shrink-0" />
                <input
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Filter name, app, tag…"
                  aria-label="Filter patterns"
                  spellCheck={false}
                  className="w-full bg-transparent text-[12.5px] text-[var(--ink)] placeholder:text-[var(--ink-subtle)] outline-none"
                />
              </div>

              {/* Building a... vertical index */}
              <div>
                <div className="font-mono text-[10.5px] uppercase tracking-[0.09em] text-[var(--ink-subtle)] px-2 mb-1.5">
                  Building a
                </div>
                <div className="flex flex-col">
                  <button
                    type="button"
                    onClick={() => {
                      setUseCase('all');
                      setCatTab('all');
                    }}
                    className={`relative px-2 py-1.5 rounded-md flex items-center justify-between gap-2 text-left text-[12.5px] transition-colors duration-150 cursor-pointer ${
                      useCase === 'all'
                        ? 'bg-[var(--surface-subtle)]/85 text-[var(--ink)] font-medium'
                        : 'text-[var(--ink-muted)] hover:bg-[var(--surface-subtle)]/50 hover:text-[var(--ink)]'
                    }`}
                  >
                    {useCase === 'all' && (
                      <span
                        aria-hidden="true"
                        className="absolute left-0 top-1.5 bottom-1.5 w-[2px] rounded-full bg-[var(--accent)]"
                      />
                    )}
                    <span className="truncate pl-1">Everything</span>
                    <span className="font-mono text-[11px] text-[var(--ink-subtle)] tabular-nums">
                      {CATALOG.length}
                    </span>
                  </button>
                  {USE_CASES.map((uc) => {
                    const active = useCase === uc.id;
                    return (
                      <button
                        key={uc.id}
                        type="button"
                        title={uc.description}
                        onClick={() => {
                          setUseCase(uc.id);
                          setCatTab('all');
                        }}
                        className={`relative px-2 py-1.5 rounded-md flex items-center justify-between gap-2 text-left text-[12.5px] transition-colors duration-150 cursor-pointer ${
                          active
                            ? 'bg-[var(--surface-subtle)]/85 text-[var(--ink)] font-medium'
                            : 'text-[var(--ink-muted)] hover:bg-[var(--surface-subtle)]/50 hover:text-[var(--ink)]'
                        }`}
                      >
                        {active && (
                          <span
                            aria-hidden="true"
                            className="absolute left-0 top-1.5 bottom-1.5 w-[2px] rounded-full bg-[var(--accent)]"
                          />
                        )}
                        <span className="truncate pl-1">{uc.label}</span>
                        <span className="font-mono text-[11px] text-[var(--ink-subtle)] tabular-nums">
                          {useCaseCounts[uc.id] ?? 0}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Categories vertical index */}
              <div>
                <div className="font-mono text-[10.5px] uppercase tracking-[0.09em] text-[var(--ink-subtle)] px-2 mb-1.5">
                  Categories
                </div>
                <nav aria-label="Categories" className="flex flex-col">
                  <button
                    type="button"
                    onClick={() => setCatTab('all')}
                    className={`relative px-2 py-1.5 rounded-md flex items-center justify-between gap-2 text-left text-[12.5px] transition-colors duration-150 cursor-pointer ${
                      catTab === 'all'
                        ? 'bg-[var(--surface-subtle)]/85 text-[var(--ink)] font-medium'
                        : 'text-[var(--ink-muted)] hover:bg-[var(--surface-subtle)]/50 hover:text-[var(--ink)]'
                    }`}
                  >
                    {catTab === 'all' && (
                      <span
                        aria-hidden="true"
                        className="absolute left-0 top-1.5 bottom-1.5 w-[2px] rounded-full bg-[var(--accent)]"
                      />
                    )}
                    <span className="truncate pl-1">All</span>
                    <span className="font-mono text-[11px] text-[var(--ink-subtle)] tabular-nums">
                      {scopedByUseCaseAndQuery.length}
                    </span>
                  </button>
                  {CATEGORIES.map((cat) => {
                    const catCount = scopedCategoryCounts[cat.id] ?? 0;
                    const active = catTab === cat.id;
                    return (
                      <button
                        key={cat.id}
                        type="button"
                        onClick={() => setCatTab(cat.id)}
                        className={`relative px-2 py-1.5 rounded-md flex items-center justify-between gap-2 text-left text-[12.5px] transition-[background-color,color,opacity] duration-150 cursor-pointer ${
                          active
                            ? 'bg-[var(--surface-subtle)]/85 text-[var(--ink)] font-medium'
                            : catCount === 0
                            ? 'text-[var(--ink-subtle)] opacity-40 hover:opacity-80'
                            : 'text-[var(--ink-muted)] hover:bg-[var(--surface-subtle)]/50 hover:text-[var(--ink)]'
                        }`}
                      >
                        {active && (
                          <span
                            aria-hidden="true"
                            className="absolute left-0 top-1.5 bottom-1.5 w-[2px] rounded-full bg-[var(--accent)]"
                          />
                        )}
                        <span className="truncate pl-1">{cat.shortTitle}</span>
                        <span className="font-mono text-[11px] text-[var(--ink-subtle)] tabular-nums">
                          {catCount}
                        </span>
                      </button>
                    );
                  })}
                </nav>
              </div>
            </aside>

            {/* Mobile & Tablet Compact Filter Controls */}
            <div className="lg:hidden pb-4 mb-6 border-b border-[var(--ring)] space-y-3">
              <div className="flex items-center gap-2.5">
                <div className="relative flex-1">
                  <Search className="w-3.5 h-3.5 text-[var(--ink-subtle)] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    type="search"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Filter name, app, tag…"
                    aria-label="Filter patterns"
                    spellCheck={false}
                    className="w-full h-10 pl-8 pr-3 rounded-lg bg-[var(--surface)] shadow-[0_0_0_1px_var(--ring)] text-base text-[var(--ink)] placeholder:text-[var(--ink-subtle)] outline-none focus:shadow-[0_0_0_2px_var(--accent)]"
                  />
                </div>
                <button
                  type="button"
                  onClick={() => setMobileFiltersOpen((o) => !o)}
                  aria-expanded={mobileFiltersOpen}
                  className="h-10 px-3 rounded-lg bg-[var(--surface)] shadow-[0_0_0_1px_var(--ring)] text-xs font-medium text-[var(--ink)] inline-flex items-center gap-1.5 shrink-0 cursor-pointer"
                >
                  <span>Filters</span>
                  {mobileActiveFilterCount > 0 && (
                    <span className="font-mono text-[10px] px-1.5 py-0.5 rounded bg-[var(--accent-soft)] text-[var(--accent-text)] tabular-nums">
                      {mobileActiveFilterCount}
                    </span>
                  )}
                  <ChevronDown
                    className={`w-3.5 h-3.5 text-[var(--ink-muted)] transition-transform duration-200 ${
                      mobileFiltersOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>
              </div>

              {/* Smooth grid-rows disclosure for Building a + Platform */}
              <div
                className="grid transition-[grid-template-rows] duration-[220ms] ease-out"
                style={{ gridTemplateRows: mobileFiltersOpen ? '1fr' : '0fr' }}
                aria-hidden={!mobileFiltersOpen}
              >
                <div
                  className="overflow-hidden"
                  style={{ visibility: mobileFiltersOpen ? 'visible' : 'hidden' }}
                >
                  <div className="pt-2 pb-1 space-y-4">
                    <div className="space-y-1.5">
                      <div className="font-mono text-[10.5px] uppercase tracking-[0.08em] text-[var(--ink-subtle)]">
                        Building a
                      </div>
                      <div className="flex flex-wrap gap-1.5">
                        <button
                          type="button"
                          onClick={() => {
                            setUseCase('all');
                            setCatTab('all');
                          }}
                          className={`px-2.5 py-1 rounded-md text-xs transition-colors cursor-pointer ${
                            useCase === 'all'
                              ? 'bg-[var(--accent-soft)] text-[var(--accent-text)] font-medium'
                              : 'bg-[var(--surface-subtle)] text-[var(--ink-muted)]'
                          }`}
                        >
                          Everything
                        </button>
                        {USE_CASES.map((uc) => (
                          <button
                            key={uc.id}
                            type="button"
                            onClick={() => {
                              setUseCase(uc.id);
                              setCatTab('all');
                            }}
                            className={`px-2.5 py-1 rounded-md text-xs transition-colors cursor-pointer ${
                              useCase === uc.id
                                ? 'bg-[var(--accent-soft)] text-[var(--accent-text)] font-medium'
                                : 'bg-[var(--surface-subtle)] text-[var(--ink-muted)]'
                            }`}
                          >
                            {uc.label}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="space-y-1.5">
                      <div className="font-mono text-[10.5px] uppercase tracking-[0.08em] text-[var(--ink-subtle)]">
                        Platform
                      </div>
                      <div className="flex flex-wrap gap-1.5">
                        <button
                          type="button"
                          onClick={() => setPlatform('all')}
                          className={`px-2.5 py-1 rounded-md text-xs cursor-pointer ${
                            platform === 'all'
                              ? 'bg-[var(--ink)] text-[var(--bg)] font-medium'
                              : 'bg-[var(--surface-subtle)] text-[var(--ink-muted)]'
                          }`}
                        >
                          All
                        </button>
                        {PLATFORMS.map((p) => (
                          <button
                            key={p.id}
                            type="button"
                            onClick={() => setPlatform(p.id)}
                            className={`px-2.5 py-1 rounded-md text-xs cursor-pointer ${
                              platform === p.id
                                ? 'bg-[var(--ink)] text-[var(--bg)] font-medium'
                                : 'bg-[var(--surface-subtle)] text-[var(--ink-muted)]'
                            }`}
                          >
                            {p.label}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Single clean horizontal underline category strip */}
              <div className="overflow-x-auto demo-no-scrollbar flex items-center gap-4 border-t border-[var(--ring)]/70 pt-2.5">
                <button
                  type="button"
                  onClick={() => setCatTab('all')}
                  className={`pb-1.5 border-b-2 text-xs whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                    catTab === 'all'
                      ? 'border-[var(--ink)] text-[var(--ink)] font-medium'
                      : 'border-transparent text-[var(--ink-muted)]'
                  }`}
                >
                  All <span className="font-mono text-[10.5px] opacity-65 tabular-nums ml-0.5">{scopedByUseCaseAndQuery.length}</span>
                </button>
                {CATEGORIES.map((cat) => {
                  const catCount = scopedCategoryCounts[cat.id] ?? 0;
                  return (
                    <button
                      key={cat.id}
                      type="button"
                      onClick={() => setCatTab(cat.id)}
                      className={`pb-1.5 border-b-2 text-xs whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                        catTab === cat.id
                          ? 'border-[var(--ink)] text-[var(--ink)] font-medium'
                          : catCount === 0
                          ? 'border-transparent text-[var(--ink-subtle)] opacity-45'
                          : 'border-transparent text-[var(--ink-muted)]'
                      }`}
                    >
                      {cat.shortTitle}{' '}
                      <span className="font-mono text-[10.5px] opacity-65 tabular-nums ml-0.5">{catCount}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Right Main Specimen Stream */}
            <div className="min-w-0">
              <div className="pb-5 mb-7 border-b border-[var(--ring)] flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                <div className="space-y-1 min-w-0">
                  <div className="flex flex-wrap items-baseline gap-2.5">
                    <h2 className="font-display text-2xl sm:text-[28px] font-normal tracking-[-0.02em] leading-tight text-[var(--ink)]">
                      {streamHeading}
                    </h2>
                    <span className="font-mono text-[12px] text-[var(--ink-subtle)] tabular-nums">
                      {hasActiveFilters ? `${filtered.length} of ${CATALOG.length}` : CATALOG.length}
                    </span>
                    {hasActiveFilters && (
                      <button
                        type="button"
                        onClick={resetAllFilters}
                        className="inline-flex items-center gap-0.5 text-xs font-medium text-[var(--accent-text)] hover:underline cursor-pointer"
                      >
                        <X className="w-3 h-3" />
                        Reset
                      </button>
                    )}
                  </div>
                  <p className="text-[13px] text-[var(--ink-muted)] leading-relaxed max-w-[60ch]">
                    {streamDescription}
                  </p>
                </div>

                {/* Desktop sliding platform segmented control */}
                <div
                  ref={platformRef}
                  role="group"
                  aria-label="Filter by platform"
                  className="hidden sm:inline-flex relative items-center p-0.5 rounded-lg bg-[var(--surface-subtle)] shadow-[inset_0_0_0_1px_var(--ring)] shrink-0"
                >
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute top-0.5 bottom-0.5 left-0 rounded-md bg-[var(--surface)] shadow-[0_0_0_1px_var(--ring),0_1px_2px_rgba(0,0,0,0.06)] transition-[transform,width,opacity] duration-[220ms] ease-[cubic-bezier(0.22,1,0.36,1)]"
                    style={{
                      transform: `translateX(${platformPill.left}px)`,
                      width: platformPill.width,
                      opacity: platformPill.width > 0 ? 1 : 0,
                    }}
                  />
                  {(
                    [
                      ['all', 'All'],
                      ...PLATFORMS.map((p) => [p.id, p.label]),
                    ] as ['all' | Platform, string][]
                  ).map(([id, label]) => (
                    <button
                      key={id}
                      ref={(el) => {
                        platformBtnRefs.current[id] = el;
                      }}
                      type="button"
                      onClick={() => setPlatform(id)}
                      className={`relative z-10 px-2.5 py-1 text-[11.5px] font-medium transition-colors duration-150 cursor-pointer whitespace-nowrap ${
                        platform === id
                          ? 'text-[var(--ink)]'
                          : 'text-[var(--ink-muted)] hover:text-[var(--ink)]'
                      }`}
                    >
                      {label}
                    </button>
                  ))}
                </div>
              </div>

              {catTab === 'anti-patterns' && <UnslopBanner />}

              {filtered.length === 0 ? (
                <div className="border-t border-b border-[var(--ring)] py-16 text-center space-y-2.5">
                  <p className="font-display text-xl text-[var(--ink)]">No matching patterns</p>
                  <p className="text-xs text-[var(--ink-muted)]">
                    Clear your search, platform, or preset filter to browse all {CATALOG.length} patterns.
                  </p>
                  <button
                    type="button"
                    onClick={resetAllFilters}
                    className="mt-2 px-4 py-1.5 rounded-lg bg-[var(--ink)] text-[var(--bg)] text-xs font-medium cursor-pointer"
                  >
                    Reset filters
                  </button>
                </div>
              ) : (
                <div className="grid sm:grid-cols-2 gap-x-7 gap-y-10">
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
            </div>
          </div>
        )}
      </main>

      <footer className="border-t border-[var(--ring)] py-7 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto sm:pr-24 flex flex-wrap items-center justify-between gap-2 text-xs text-[var(--ink-subtle)]">
          <span>Agent UI Library · Open cross-platform reference for humans and AI coding agents</span>
          <span className="font-mono text-[11px]">Live CSS + canvas · / to search · reduced-motion ready</span>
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
