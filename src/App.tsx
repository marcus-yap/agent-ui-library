import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { ArrowUp, ChevronDown, Moon, Search, Sun, X } from 'lucide-react';
import { CATALOG } from './data/catalog';
import { FOUNDATION_CHAPTERS } from './data/foundations';
import { CATEGORIES, PLATFORMS, USE_CASES } from './data/categories';
import { USE_CASE_CURATED_IDS } from './data/patternEnrichment';
import { PROMPT_LIBRARY } from './data/prompts';
import { ECOSYSTEM_RESOURCES } from './data/ecosystem';
import { WEBSITES_LIBRARY } from './data/websites';
import type { CatalogItem, CategoryId, Platform, UseCaseId } from './types/catalog';
import { PatternCard } from './components/PatternCard';
import { DetailDrawer } from './components/DetailDrawer';
import { CommandMenuModal } from './components/CommandMenuModal';
import { PlaybookView } from './components/PlaybookView';
import { FoundationsView } from './components/FoundationsView';
import { PromptLibraryView } from './components/PromptLibraryView';
import { WebsitesView } from './components/WebsitesView';
import { EcosystemView } from './components/EcosystemView';
import { PromptPackBar } from './components/PromptPackBar';
import { UnslopBanner } from './components/UnslopBanner';

type Section = 'patterns' | 'foundations' | 'prompts' | 'websites' | 'ecosystem' | 'playbook';

const VALID_SECTIONS = new Set<Section>(['patterns', 'foundations', 'prompts', 'websites', 'ecosystem', 'playbook']);
const VALID_CATS = new Set<CategoryId>(CATEGORIES.map((c) => c.id));
const VALID_USE_CASES = new Set<UseCaseId>(USE_CASES.map((u) => u.id));
const VALID_PLATFORMS = new Set<Platform>(PLATFORMS.map((p) => p.id));

const NAV_SECTIONS: [Section, string][] = [
  ['patterns', 'Patterns'],
  ['foundations', 'Foundations'],
  ['prompts', 'Prompts'],
  ['websites', 'Websites'],
  ['ecosystem', 'Ecosystem'],
  ['playbook', 'Playbook'],
];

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

  // Sticky below-banner Apple pill segmented nav indicator
  const navRef = useRef<HTMLElement | null>(null);
  const navBtnRefs = useRef<Partial<Record<Section, HTMLButtonElement | null>>>({});
  const [navThumb, setNavThumb] = useState<{ left: number; width: number }>({ left: 0, width: 0 });

  // iOS / macOS UISegmentedControl sliding pill thumb for platform filter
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

  // Measure sliding capsule thumb inside sticky below-banner tab bar
  useLayoutEffect(() => {
    const updateThumb = () => {
      const btn = navBtnRefs.current[section];
      if (!btn || btn.offsetWidth === 0) {
        setNavThumb({ left: 0, width: 0 });
        return;
      }
      setNavThumb({ left: btn.offsetLeft, width: btn.offsetWidth });
    };
    updateThumb();
    const ro = new ResizeObserver(updateThumb);
    if (navRef.current) ro.observe(navRef.current);
    window.addEventListener('resize', updateThumb);
    document.fonts?.ready?.then(updateThumb).catch(() => {});
    return () => {
      ro.disconnect();
      window.removeEventListener('resize', updateThumb);
    };
  }, [section]);

  // Measure sliding platform segmented control thumb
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
    : 'Live CSS and canvas references organized across controls, motion, native surfaces, and anti-slop checks.';

  const navigateSection = (id: Section, fromBannerTile = false) => {
    setSection(id);
    if (id !== 'foundations') setFocusedFoundationId(null);
    if (id !== 'prompts') setFocusedPromptId(null);
    if (fromBannerTile) {
      window.setTimeout(() => {
        const tabsEl = document.getElementById('workspace-tabs');
        if (!tabsEl) return;
        const rect = tabsEl.getBoundingClientRect();
        if (rect.top > window.innerHeight * 0.65) {
          tabsEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 0);
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      {/* Ultra-Clean Slim Apple Top Bar (single row on all viewports) */}
      <header
        className={`sticky top-0 z-30 transition-[background-color,box-shadow] duration-200 ${
          scrolled ? 'glass-header' : 'bg-[var(--bg)]/95 shadow-[0_1px_0_var(--ring)]'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-12 flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => {
              navigateSection('patterns');
              resetAllFilters();
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="font-display text-[15px] font-semibold tracking-[-0.02em] text-[var(--ink)] hover:text-[var(--accent-text)] transition-colors duration-150 cursor-pointer shrink-0 whitespace-nowrap"
          >
            Agent UI Library
          </button>

          <div className="flex items-center justify-end gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setCmdOpen(true)}
              className="h-7 px-3 rounded-full bg-[var(--surface-subtle)] hover:bg-[var(--surface-hover)] text-[12px] text-[var(--ink-muted)] hover:text-[var(--ink)] inline-flex items-center gap-2 active:scale-[0.97] transition-[background-color,color,transform] duration-150 cursor-pointer"
            >
              <Search className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Search</span>
              <kbd className="font-mono text-[10px] text-[var(--ink-subtle)]">
                ⌘K
              </kbd>
            </button>

            <a
              href="https://github.com/marcus-yap/agent-ui-library"
              target="_blank"
              rel="noreferrer"
              className="hidden sm:inline-flex h-7 px-2 items-center text-[12.5px] font-medium text-[var(--ink-muted)] hover:text-[var(--ink)] transition-colors duration-150"
            >
              GitHub
            </a>

            <button
              type="button"
              onClick={toggleTheme}
              aria-label={dark ? 'Switch to light mode' : 'Switch to dark mode'}
              className="relative w-7 h-7 rounded-full hover:bg-[var(--surface-hover)] flex items-center justify-center text-[var(--ink-muted)] hover:text-[var(--ink)] active:scale-[0.95] transition-[background-color,color,transform] duration-150 cursor-pointer"
            >
              <Sun
                className={`w-3.5 h-3.5 absolute transition-[opacity,transform,filter] duration-200 ease-out ${
                  dark
                    ? 'opacity-100 scale-100 rotate-0 blur-0'
                    : 'opacity-0 scale-75 -rotate-45 blur-[3px]'
                }`}
              />
              <Moon
                className={`w-3.5 h-3.5 absolute transition-[opacity,transform,filter] duration-200 ease-out ${
                  dark
                    ? 'opacity-0 scale-75 rotate-45 blur-[3px]'
                    : 'opacity-100 scale-100 rotate-0 blur-0'
                }`}
              />
            </button>
          </div>
        </div>

        {/* Subtle reading scroll progress hairline */}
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

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 pb-24">
        {/* Persistent Home Banner Group (always above section tabs) */}
        <section className="pt-7 sm:pt-9 pb-7 text-center">
          <h1 className="font-display text-[32px] sm:text-[44px] font-semibold tracking-[-0.034em] leading-[1.06] text-[var(--ink)] max-w-3xl mx-auto text-balance">
            UI craft, platform HIGs, and anti-slop patterns.
          </h1>
          <p className="mt-2.5 text-[15px] sm:text-[16.5px] leading-[1.47] tracking-[-0.011em] text-[var(--ink-muted)] max-w-[54ch] mx-auto text-pretty">
            Interactive references for web, mobile, and desktop interfaces — ready to inspect visually or copy into your next agent prompt.
          </p>

          {/* 4-Column Visual Bento Strip */}
          <div
            aria-label="Library overview"
            className="mt-6 grid sm:grid-cols-2 lg:grid-cols-4 gap-3 text-left"
          >
            {/* Tile 1: Live Patterns */}
            <button
              type="button"
              onClick={() => {
                resetAllFilters();
                navigateSection('patterns', true);
              }}
              aria-pressed={section === 'patterns'}
              className={`group rounded-[18px] p-4 flex flex-col justify-between gap-3.5 text-left transition-[background-color,box-shadow,transform] duration-200 active:scale-[0.99] cursor-pointer ${
                section === 'patterns'
                  ? 'bg-[var(--accent-soft)]/55 shadow-[inset_0_0_0_1.5px_var(--accent)]'
                  : 'bg-[var(--surface-subtle)] hover:bg-[var(--surface-hover)]/80'
              }`}
            >
              <div className="h-11 flex items-center justify-between gap-3" aria-hidden="true">
                <div className="w-11 h-6 rounded-full bg-[var(--accent)] p-[2px] flex items-center shadow-inner">
                  <span className="w-5 h-5 rounded-full bg-white shadow-sm translate-x-[18px] group-hover:translate-x-[20px] transition-transform duration-200 ease-out" />
                </div>
                <div className="flex-1 space-y-1.5 max-w-[96px]">
                  <div className="h-1.5 rounded-full bg-[var(--ring-strong)] overflow-hidden">
                    <div className="h-full w-3/4 rounded-full bg-[var(--ink)]/65 group-hover:w-full transition-[width] duration-300 ease-out" />
                  </div>
                  <div className="h-1.5 rounded-full bg-[var(--ring-strong)] overflow-hidden">
                    <div className="h-full w-1/2 rounded-full bg-[var(--accent)]/75 group-hover:w-4/5 transition-[width] duration-300 ease-out" />
                  </div>
                </div>
              </div>
              <div className="space-y-0.5">
                <div className="flex items-baseline justify-between gap-2">
                  <span className="font-display text-[14.5px] font-semibold tracking-[-0.015em] text-[var(--ink)]">
                    Live Patterns
                  </span>
                  <span className="text-[12px] font-semibold tabular-nums text-[var(--accent-text)]">
                    {CATALOG.length}
                  </span>
                </div>
                <p className="text-[12px] text-[var(--ink-muted)]">
                  Controls, motion &amp; anti-slop
                </p>
              </div>
            </button>

            {/* Tile 2: Foundations & HIG */}
            <button
              type="button"
              onClick={() => navigateSection('foundations', true)}
              aria-pressed={section === 'foundations'}
              className={`group rounded-[18px] p-4 flex flex-col justify-between gap-3.5 text-left transition-[background-color,box-shadow,transform] duration-200 active:scale-[0.99] cursor-pointer ${
                section === 'foundations'
                  ? 'bg-[var(--accent-soft)]/55 shadow-[inset_0_0_0_1.5px_var(--accent)]'
                  : 'bg-[var(--surface-subtle)] hover:bg-[var(--surface-hover)]/80'
              }`}
            >
              <div className="h-11 flex items-center gap-2.5" aria-hidden="true">
                <span className="w-11 h-10 rounded-[11px] bg-[var(--surface)] shadow-[0_1px_3px_rgba(0,0,0,0.08),0_0_0_0.5px_var(--ring)] flex items-center justify-center font-display text-[19px] font-semibold tracking-[-0.03em] text-[var(--ink)] group-hover:scale-[1.04] transition-transform duration-200">
                  Aa
                </span>
                <span className="px-2.5 py-1 rounded-full bg-[var(--surface)]/85 backdrop-blur-md shadow-[0_1px_3px_rgba(0,0,0,0.06),0_0_0_0.5px_var(--ring)] text-[10.5px] font-medium text-[var(--ink-muted)]">
                  44×44pt · AA
                </span>
              </div>
              <div className="space-y-0.5">
                <div className="flex items-baseline justify-between gap-2">
                  <span className="font-display text-[14.5px] font-semibold tracking-[-0.015em] text-[var(--ink)]">
                    Foundations &amp; HIG
                  </span>
                  <span className="text-[12px] font-semibold tabular-nums text-[var(--accent-text)]">
                    {FOUNDATION_CHAPTERS.length}
                  </span>
                </div>
                <p className="text-[12px] text-[var(--ink-muted)]">
                  Apple HIG, M3, Fluent &amp; WCAG
                </p>
              </div>
            </button>

            {/* Tile 3: Agent Prompts */}
            <button
              type="button"
              onClick={() => navigateSection('prompts', true)}
              aria-pressed={section === 'prompts'}
              className={`group rounded-[18px] p-4 flex flex-col justify-between gap-3.5 text-left transition-[background-color,box-shadow,transform] duration-200 active:scale-[0.99] cursor-pointer ${
                section === 'prompts'
                  ? 'bg-[var(--accent-soft)]/55 shadow-[inset_0_0_0_1.5px_var(--accent)]'
                  : 'bg-[var(--surface-subtle)] hover:bg-[var(--surface-hover)]/80'
              }`}
            >
              <div className="h-11 flex items-center" aria-hidden="true">
                <div className="w-full px-3 py-2 rounded-[10px] bg-[#1d1d1f] text-[#f5f5f7] font-mono text-[10.5px] flex items-center gap-1.5 shadow-[inset_0_0_0_1px_rgba(255,255,255,0.08)]">
                  <span className="text-[#2997ff]">›</span>
                  <span className="truncate">STE100 · Root Bug First</span>
                </div>
              </div>
              <div className="space-y-0.5">
                <div className="flex items-baseline justify-between gap-2">
                  <span className="font-display text-[14.5px] font-semibold tracking-[-0.015em] text-[var(--ink)]">
                    Agent Prompts
                  </span>
                  <span className="text-[12px] font-semibold tabular-nums text-[var(--accent-text)]">
                    {PROMPT_LIBRARY.length}
                  </span>
                </div>
                <p className="text-[12px] text-[var(--ink-muted)]">
                  Copy-ready agent workflows
                </p>
              </div>
            </button>

            {/* Tile 4: Great Websites */}
            <button
              type="button"
              onClick={() => navigateSection('websites', true)}
              aria-pressed={section === 'websites'}
              className={`group rounded-[18px] p-4 flex flex-col justify-between gap-3.5 text-left transition-[background-color,box-shadow,transform] duration-200 active:scale-[0.99] cursor-pointer ${
                section === 'websites'
                  ? 'bg-[var(--accent-soft)]/55 shadow-[inset_0_0_0_1.5px_var(--accent)]'
                  : 'bg-[var(--surface-subtle)] hover:bg-[var(--surface-hover)]/80'
              }`}
            >
              <div className="h-11 flex items-center" aria-hidden="true">
                <div className="w-full h-9 rounded-[9px] bg-[var(--surface)] shadow-[0_1px_3px_rgba(0,0,0,0.06),0_0_0_0.5px_var(--ring)] px-2.5 flex flex-col justify-center gap-1.5 group-hover:-translate-y-0.5 transition-transform duration-200">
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
                <div className="flex items-baseline justify-between gap-2">
                  <span className="font-display text-[14.5px] font-semibold tracking-[-0.015em] text-[var(--ink)]">
                    Great Websites
                  </span>
                  <span className="text-[12px] font-semibold tabular-nums text-[var(--accent-text)]">
                    {WEBSITES_LIBRARY.length}
                  </span>
                </div>
                <p className="text-[12px] text-[var(--ink-muted)]">
                  Curated sites &amp; style prompts
                </p>
              </div>
            </button>
          </div>
        </section>

        {/* Sticky Below-Banner Section Tab Bar */}
        <div
          id="workspace-tabs"
          className="sticky top-[48px] z-20 -mx-4 sm:-mx-6 lg:-mx-8 px-4 sm:px-6 lg:px-8 py-2.5 border-t border-b border-[var(--ring)] backdrop-blur-xl bg-[var(--header-glass)] flex justify-center scroll-mt-12"
        >
          <nav
            ref={navRef}
            aria-label="Sections"
            className="max-w-full overflow-x-auto demo-no-scrollbar rounded-full bg-[var(--surface-subtle)] p-[3px]"
          >
            <div className="relative inline-flex items-center">
              <span
                aria-hidden="true"
                className="pointer-events-none absolute top-0 bottom-0 left-0 rounded-full bg-[var(--surface)] dark:bg-[#3a3a3c] shadow-[0_1px_3px_rgba(0,0,0,0.08),0_0_0_0.5px_rgba(0,0,0,0.05)] transition-[transform,width,opacity] duration-[240ms] ease-[cubic-bezier(0.22,1,0.36,1)]"
                style={{
                  transform: `translateX(${navThumb.left}px)`,
                  width: navThumb.width,
                  opacity: navThumb.width > 0 ? 1 : 0,
                }}
              />
              {NAV_SECTIONS.map(([id, label]) => (
                <button
                  key={id}
                  ref={(el) => {
                    navBtnRefs.current[id] = el;
                  }}
                  type="button"
                  onClick={() => navigateSection(id)}
                  className={`relative z-10 px-[7px] sm:px-3.5 py-1 sm:py-1.5 rounded-full text-[10.5px] sm:text-[13px] transition-colors duration-150 cursor-pointer whitespace-nowrap shrink-0 ${
                    section === id
                      ? 'text-[var(--ink)] font-medium'
                      : 'text-[var(--ink-muted)] hover:text-[var(--ink)]'
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
          </nav>
        </div>

        {/* Active View Content */}
        <div className="pt-7">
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

          {section === 'websites' && (
            <WebsitesView
              websites={WEBSITES_LIBRARY}
              onOpenPattern={(id) => {
                const match = CATALOG.find((item) => item.id === id);
                if (match) setSelected(match);
              }}
            />
          )}

          {section === 'ecosystem' && <EcosystemView resources={ECOSYSTEM_RESOURCES} />}

          {section === 'playbook' && <PlaybookView />}

          {section === 'patterns' && (
            <div
              id="patterns-gallery"
              className="scroll-mt-32 lg:grid lg:grid-cols-[224px_minmax(0,1fr)] lg:gap-10 xl:gap-12 items-start"
            >
              {/* macOS Source-List Sticky Left Sidebar */}
              <aside
                aria-label="Pattern index filters"
                className="hidden lg:block sticky top-[116px] max-h-[calc(100vh-132px)] overflow-y-auto demo-no-scrollbar pr-1 pb-10 space-y-6"
              >
                {/* Recessed Apple rounded search field */}
                <div className="h-8 px-2.5 rounded-[9px] bg-[var(--surface-subtle)] focus-within:ring-2 focus-within:ring-[var(--accent)]/40 flex items-center gap-2 transition-shadow duration-150">
                  <Search className="w-3.5 h-3.5 text-[var(--ink-subtle)] shrink-0" />
                  <input
                    type="search"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Filter name, app, tag…"
                    aria-label="Filter patterns"
                    spellCheck={false}
                    className="w-full bg-transparent text-[13px] text-[var(--ink)] placeholder:text-[var(--ink-subtle)] outline-none"
                  />
                </div>

                {/* Building a section */}
                <div>
                  <div className="text-[11px] font-semibold text-[var(--ink-subtle)] px-2.5 mb-1.5">
                    Building a
                  </div>
                  <div className="flex flex-col">
                    <button
                      type="button"
                      onClick={() => {
                        setUseCase('all');
                        setCatTab('all');
                      }}
                      className={`px-2.5 py-[6px] rounded-[8px] flex items-center justify-between gap-2 text-left text-[13px] transition-colors duration-150 cursor-pointer ${
                        useCase === 'all'
                          ? 'bg-[var(--accent-soft)] text-[var(--accent-text)] font-medium'
                          : 'text-[var(--ink-muted)] hover:bg-[var(--surface-subtle)] hover:text-[var(--ink)]'
                      }`}
                    >
                      <span className="truncate">Everything</span>
                      <span className={`text-[11.5px] tabular-nums ${useCase === 'all' ? 'text-[var(--accent-text)]' : 'text-[var(--ink-subtle)]'}`}>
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
                          className={`px-2.5 py-[6px] rounded-[8px] flex items-center justify-between gap-2 text-left text-[13px] transition-colors duration-150 cursor-pointer ${
                            active
                              ? 'bg-[var(--accent-soft)] text-[var(--accent-text)] font-medium'
                              : 'text-[var(--ink-muted)] hover:bg-[var(--surface-subtle)] hover:text-[var(--ink)]'
                          }`}
                        >
                          <span className="truncate">{uc.label}</span>
                          <span className={`text-[11.5px] tabular-nums ${active ? 'text-[var(--accent-text)]' : 'text-[var(--ink-subtle)]'}`}>
                            {useCaseCounts[uc.id] ?? 0}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Categories section */}
                <div>
                  <div className="text-[11px] font-semibold text-[var(--ink-subtle)] px-2.5 mb-1.5">
                    Categories
                  </div>
                  <nav aria-label="Categories" className="flex flex-col">
                    <button
                      type="button"
                      onClick={() => setCatTab('all')}
                      className={`px-2.5 py-[6px] rounded-[8px] flex items-center justify-between gap-2 text-left text-[13px] transition-colors duration-150 cursor-pointer ${
                        catTab === 'all'
                          ? 'bg-[var(--accent-soft)] text-[var(--accent-text)] font-medium'
                          : 'text-[var(--ink-muted)] hover:bg-[var(--surface-subtle)] hover:text-[var(--ink)]'
                      }`}
                    >
                      <span className="truncate">All</span>
                      <span className={`text-[11.5px] tabular-nums ${catTab === 'all' ? 'text-[var(--accent-text)]' : 'text-[var(--ink-subtle)]'}`}>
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
                          className={`px-2.5 py-[6px] rounded-[8px] flex items-center justify-between gap-2 text-left text-[13px] transition-[background-color,color,opacity] duration-150 cursor-pointer ${
                            active
                              ? 'bg-[var(--accent-soft)] text-[var(--accent-text)] font-medium'
                              : catCount === 0
                              ? 'text-[var(--ink-subtle)] opacity-40 hover:opacity-80'
                              : 'text-[var(--ink-muted)] hover:bg-[var(--surface-subtle)] hover:text-[var(--ink)]'
                          }`}
                        >
                          <span className="truncate">{cat.shortTitle}</span>
                          <span className={`text-[11.5px] tabular-nums ${active ? 'text-[var(--accent-text)]' : 'text-[var(--ink-subtle)]'}`}>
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
                      className="w-full h-10 pl-8 pr-3 rounded-[10px] bg-[var(--surface-subtle)] text-base text-[var(--ink)] placeholder:text-[var(--ink-subtle)] outline-none focus:ring-2 focus:ring-[var(--accent)]/40"
                    />
                  </div>
                  <button
                    type="button"
                    onClick={() => setMobileFiltersOpen((o) => !o)}
                    aria-expanded={mobileFiltersOpen}
                    className="h-10 px-3.5 rounded-full bg-[var(--surface-subtle)] text-xs font-medium text-[var(--ink)] inline-flex items-center gap-1.5 shrink-0 cursor-pointer"
                  >
                    <span>Filters</span>
                    {mobileActiveFilterCount > 0 && (
                      <span className="text-[10.5px] font-semibold px-1.5 py-0.5 rounded-full bg-[var(--accent-soft)] text-[var(--accent-text)] tabular-nums">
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
                        <div className="text-[11px] font-semibold text-[var(--ink-subtle)]">
                          Building a
                        </div>
                        <div className="flex flex-wrap gap-1.5">
                          <button
                            type="button"
                            onClick={() => {
                              setUseCase('all');
                              setCatTab('all');
                            }}
                            className={`px-3 py-1 rounded-full text-xs transition-colors cursor-pointer ${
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
                              className={`px-3 py-1 rounded-full text-xs transition-colors cursor-pointer ${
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
                        <div className="text-[11px] font-semibold text-[var(--ink-subtle)]">
                          Platform
                        </div>
                        <div className="flex flex-wrap gap-1.5">
                          <button
                            type="button"
                            onClick={() => setPlatform('all')}
                            className={`px-3 py-1 rounded-full text-xs cursor-pointer ${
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
                              className={`px-3 py-1 rounded-full text-xs cursor-pointer ${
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

                {/* Single clean horizontal capsule category strip */}
                <div className="overflow-x-auto demo-no-scrollbar flex items-center gap-1.5 border-t border-[var(--ring)]/70 pt-2.5">
                  <button
                    type="button"
                    onClick={() => setCatTab('all')}
                    className={`px-3 py-1 rounded-full text-xs font-medium whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                      catTab === 'all'
                        ? 'bg-[var(--ink)] text-[var(--bg)]'
                        : 'bg-[var(--surface-subtle)] text-[var(--ink-muted)]'
                    }`}
                  >
                    All <span className="text-[10.5px] opacity-70 tabular-nums ml-0.5">{scopedByUseCaseAndQuery.length}</span>
                  </button>
                  {CATEGORIES.map((cat) => {
                    const catCount = scopedCategoryCounts[cat.id] ?? 0;
                    return (
                      <button
                        key={cat.id}
                        type="button"
                        onClick={() => setCatTab(cat.id)}
                        className={`px-3 py-1 rounded-full text-xs font-medium whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                          catTab === cat.id
                            ? 'bg-[var(--ink)] text-[var(--bg)]'
                            : catCount === 0
                            ? 'bg-[var(--surface-subtle)] text-[var(--ink-subtle)] opacity-45'
                            : 'bg-[var(--surface-subtle)] text-[var(--ink-muted)]'
                        }`}
                      >
                        {cat.shortTitle}{' '}
                        <span className="text-[10.5px] opacity-70 tabular-nums ml-0.5">{catCount}</span>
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
                      <h2 className="font-display text-[22px] sm:text-[26px] font-semibold tracking-[-0.025em] leading-tight text-[var(--ink)]">
                        {streamHeading}
                      </h2>
                      <span className="text-[13px] text-[var(--ink-subtle)] tabular-nums">
                        {hasActiveFilters ? `${filtered.length} of ${CATALOG.length}` : CATALOG.length}
                      </span>
                      {hasActiveFilters && (
                        <button
                          type="button"
                          onClick={resetAllFilters}
                          className="inline-flex items-center gap-0.5 text-[12.5px] font-medium text-[var(--accent-text)] hover:underline cursor-pointer"
                        >
                          <X className="w-3 h-3" />
                          Reset
                        </button>
                      )}
                    </div>
                    <p className="text-[13.5px] text-[var(--ink-muted)] leading-[1.47] max-w-[60ch]">
                      {streamDescription}
                    </p>
                  </div>

                  {/* Capsule Platform Segmented Control */}
                  <div
                    ref={platformRef}
                    role="group"
                    aria-label="Filter by platform"
                    className="hidden sm:inline-flex relative items-center p-[3px] rounded-full bg-[var(--surface-subtle)] shrink-0"
                  >
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute top-[3px] bottom-[3px] left-0 rounded-full bg-[var(--surface)] dark:bg-[#3a3a3c] shadow-[0_1px_3px_rgba(0,0,0,0.08),0_0_0_0.5px_rgba(0,0,0,0.04)] transition-[transform,width,opacity] duration-[220ms] ease-[cubic-bezier(0.22,1,0.36,1)]"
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
                        className={`relative z-10 px-3 py-1 rounded-full text-[12px] font-medium transition-colors duration-150 cursor-pointer whitespace-nowrap ${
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
                  <div className="rounded-[18px] bg-[var(--surface-subtle)] py-16 text-center space-y-2.5">
                    <p className="font-display text-lg font-semibold text-[var(--ink)]">No matching patterns</p>
                    <p className="text-[13px] text-[var(--ink-muted)]">
                      Clear your search, platform, or preset filter to browse all {CATALOG.length} patterns.
                    </p>
                    <button
                      type="button"
                      onClick={resetAllFilters}
                      className="mt-2 px-4 py-1.5 rounded-full bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-white text-xs font-medium cursor-pointer"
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
        </div>
      </main>

      <footer className="border-t border-[var(--ring)] py-7 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto sm:pr-24 flex flex-wrap items-center justify-between gap-3 text-[12px] text-[var(--ink-subtle)]">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
            <span>Agent UI Library · Cross-platform UI craft &amp; HIG reference</span>
            <nav aria-label="Site information" className="inline-flex items-center gap-3.5">
              <a
                href={`${import.meta.env.BASE_URL}about`}
                className="hover:text-[var(--ink)] transition-colors duration-150"
              >
                About
              </a>
              <a
                href={`${import.meta.env.BASE_URL}contact`}
                className="hover:text-[var(--ink)] transition-colors duration-150"
              >
                Contact
              </a>
              <a
                href={`${import.meta.env.BASE_URL}privacy`}
                className="hover:text-[var(--ink)] transition-colors duration-150"
              >
                Privacy
              </a>
            </nav>
          </div>
          <span>Press ⌘K or / to search · Respects reduced motion</span>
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
        websites={WEBSITES_LIBRARY}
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
        onSelectWebsite={() => setSection('websites')}
        onSelectEcosystem={() => setSection('ecosystem')}
      />
    </div>
  );
}

export default App;
