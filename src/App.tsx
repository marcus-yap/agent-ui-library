import { useEffect, useLayoutEffect, useMemo, useRef, useState, type KeyboardEvent as ReactKeyboardEvent, type MutableRefObject } from 'react';
import {
  ArrowUp,
  BookOpen,
  ChevronDown,
  Compass,
  Layers,
  Moon,
  Palette,
  Search,
  Sun,
  Terminal,
  Volume2,
  X,
} from 'lucide-react';
import { CATALOG } from './data/catalog';
import { FOUNDATION_CHAPTERS } from './data/foundations';
import { CATEGORIES, PLATFORMS, USE_CASES } from './data/categories';
import { USE_CASE_CURATED_IDS } from './data/patternEnrichment';
import { PROMPT_LIBRARY } from './data/prompts';
import { ECOSYSTEM_RESOURCES } from './data/ecosystem';
import { WEBSITES_LIBRARY } from './data/websites';
import { SOUND_LIBRARY } from './data/sounds';
import { LAYOUT_BLUEPRINTS, STYLE_KITS } from './data/styles';
import type { CatalogItem, CategoryId, Platform, UseCaseId } from './types/catalog';
import { PatternCard } from './components/PatternCard';
import { DetailDrawer } from './components/DetailDrawer';
import { CommandMenuModal } from './components/CommandMenuModal';
import { SoundView } from './components/SoundView';
import { StylesView, type StylesSubView } from './components/StylesView';
import { FoundationsView } from './components/FoundationsView';
import { PromptLibraryView } from './components/PromptLibraryView';
import { ExploreView, type ExploreSubTab } from './components/ExploreView';
import { PromptPackBar } from './components/PromptPackBar';
import { UnslopBanner } from './components/UnslopBanner';
import { useHeroScrollSnap } from './hooks/useHeroScrollSnap';
import {
  PATTERN_QUICK_TOPICS,
  matchesQuickTopic,
  rankPatterns,
  type QuickTopicId,
} from './utils/smartSearch';

type Section = 'patterns' | 'sound' | 'styles' | 'guidelines' | 'prompts' | 'explore';
type RenderFilter = 'all' | 'css' | 'canvas';
type SortMode = 'default' | 'az';

const SECTION_ORDER: Section[] = ['patterns', 'sound', 'styles', 'guidelines', 'prompts', 'explore'];
const VALID_SECTIONS = new Set<Section>(SECTION_ORDER);
const VALID_STYLES_SUBS = new Set<StylesSubView>(['kits', 'colors', 'blueprints', 'motion']);
const VALID_CATS = new Set<CategoryId>(CATEGORIES.map((c) => c.id));
const VALID_USE_CASES = new Set<UseCaseId>(USE_CASES.map((u) => u.id));
const VALID_PLATFORMS = new Set<Platform>(PLATFORMS.map((p) => p.id));
const VALID_TOPICS = new Set<QuickTopicId>(PATTERN_QUICK_TOPICS.map((t) => t.id));
const VALID_RENDERS = new Set<RenderFilter>(['all', 'css', 'canvas']);
const VALID_SORTS = new Set<SortMode>(['default', 'az']);

const NAV_ITEMS: { id: Section; label: string; mobileLabel: string; Icon: typeof Layers }[] = [
  { id: 'patterns', label: 'Patterns', mobileLabel: 'Patterns', Icon: Layers },
  { id: 'sound', label: 'Sound', mobileLabel: 'Sound', Icon: Volume2 },
  { id: 'styles', label: 'Styles', mobileLabel: 'Styles', Icon: Palette },
  { id: 'guidelines', label: 'Guidelines', mobileLabel: 'Guides', Icon: BookOpen },
  { id: 'prompts', label: 'Prompts', mobileLabel: 'Prompts', Icon: Terminal },
  { id: 'explore', label: 'Explore', mobileLabel: 'Explore', Icon: Compass },
];

function readInitialParams() {
  try {
    return new URLSearchParams(window.location.search);
  } catch {
    return new URLSearchParams();
  }
}

function resolveInitialSection(): { section: Section; exploreSub: ExploreSubTab; stylesSub: StylesSubView } {
  const params = readInitialParams();
  const raw = params.get('tab');
  const rawSub = params.get('sub');
  if (raw === 'foundations') return { section: 'guidelines', exploreSub: 'websites', stylesSub: 'kits' };
  if (raw === 'playbook') return { section: 'styles', exploreSub: 'websites', stylesSub: 'motion' };
  if (raw === 'websites') return { section: 'explore', exploreSub: 'websites', stylesSub: 'kits' };
  if (raw === 'ecosystem') return { section: 'explore', exploreSub: 'ecosystem', stylesSub: 'kits' };
  if (raw && VALID_SECTIONS.has(raw as Section)) {
    const exploreSub: ExploreSubTab = rawSub === 'ecosystem' ? 'ecosystem' : 'websites';
    const stylesSub: StylesSubView =
      raw === 'styles' && rawSub && VALID_STYLES_SUBS.has(rawSub as StylesSubView)
        ? (rawSub as StylesSubView)
        : 'kits';
    return { section: raw as Section, exploreSub, stylesSub };
  }
  return { section: 'patterns', exploreSub: 'websites', stylesSub: 'kits' };
}

function hasInitialDeepLink(): boolean {
  const p = readInitialParams();
  return ['tab', 'sub', 'cat', 'use', 'platform', 'q', 'render', 'topic', 'sort'].some((k) => p.has(k));
}

function formatPatternHint(matchedIn: string | null, matchedVia: 'exact' | 'synonym' | 'fuzzy' | null): string | null {
  if (matchedIn && matchedVia === 'synonym') return `Matched in ${matchedIn} · synonym`;
  if (matchedIn && matchedVia === 'fuzzy') return `Matched in ${matchedIn} · fuzzy`;
  if (matchedIn) return `Matched in ${matchedIn}`;
  if (matchedVia === 'synonym') return 'Synonym match';
  if (matchedVia === 'fuzzy') return 'Fuzzy match';
  return null;
}

export function App() {
  const initialRoute = useMemo(resolveInitialSection, []);
  const [dark, setDark] = useState(() => document.documentElement.classList.contains('dark'));
  const [section, setSection] = useState<Section>(initialRoute.section);
  const [exploreSub, setExploreSub] = useState<ExploreSubTab>(initialRoute.exploreSub);
  const [stylesSub, setStylesSub] = useState<StylesSubView>(initialRoute.stylesSub);
  const [tabMotion, setTabMotion] = useState<{ dir: -1 | 0 | 1; seq: number }>({ dir: 0, seq: 0 });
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
  const [renderModeFilter, setRenderModeFilter] = useState<RenderFilter>(() => {
    const raw = readInitialParams().get('render') as RenderFilter | null;
    return raw && VALID_RENDERS.has(raw) ? raw : 'all';
  });
  const [topicFilter, setTopicFilter] = useState<'all' | QuickTopicId>(() => {
    const raw = readInitialParams().get('topic') as QuickTopicId | null;
    return raw && VALID_TOPICS.has(raw) ? raw : 'all';
  });
  const [sortMode, setSortMode] = useState<SortMode>(() => {
    const raw = readInitialParams().get('sort') as SortMode | null;
    return raw && VALID_SORTS.has(raw) ? raw : 'default';
  });
  const [query, setQuery] = useState(() => readInitialParams().get('q') ?? '');
  const [startAtWorkspace] = useState(() => hasInitialDeepLink());
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);
  const [selected, setSelected] = useState<CatalogItem | null>(null);
  const [focusedSoundId, setFocusedSoundId] = useState<string | null>(null);
  const [focusedStyleId, setFocusedStyleId] = useState<string | null>(null);
  const [focusedFoundationId, setFocusedFoundationId] = useState<string | null>(null);
  const [focusedPromptId, setFocusedPromptId] = useState<string | null>(null);
  const [focusedWebsiteId, setFocusedWebsiteId] = useState<string | null>(null);
  const [focusedEcosystemId, setFocusedEcosystemId] = useState<string | null>(null);
  const [cmdOpen, setCmdOpen] = useState(false);

  const { heroPull, upPull, inWorkspace, scrollToWorkspace, scrollToHero } = useHeroScrollSnap({
    disabled: cmdOpen || selected !== null,
    startAtWorkspace,
    headerHeight: 0,
  });

  // Desktop Floating Glass Island sliding active pill
  const islandInnerRef = useRef<HTMLDivElement | null>(null);
  const navBtnRefs = useRef<Partial<Record<Section, HTMLButtonElement | null>>>({});
  const [navThumb, setNavThumb] = useState<{ left: number; width: number }>({ left: 0, width: 0 });

  // Mobile Bottom Liquid Glass Dock sliding active pill
  const mobileDockRef = useRef<HTMLElement | null>(null);
  const mobileNavBtnRefs = useRef<Partial<Record<Section, HTMLButtonElement | null>>>({});
  const [mobileNavThumb, setMobileNavThumb] = useState<{ left: number; width: number }>({ left: 0, width: 0 });

  // Platform segmented control sliding thumb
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

  const toggleTheme = () => {
    const root = document.documentElement;
    const next = !dark;
    root.classList.add('theme-switching');
    root.classList.toggle('dark', next);
    setDark(next);
    try {
      localStorage.setItem('agent-ui-theme', next ? 'dark' : 'light');
    } catch {
      // ignore
    }
    window.requestAnimationFrame(() => {
      window.requestAnimationFrame(() => {
        root.classList.remove('theme-switching');
      });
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

  // Sync shareable filter/tab state into URL query params
  useEffect(() => {
    try {
      const params = new URLSearchParams();
      if (section !== 'patterns') params.set('tab', section);
      if (section === 'styles' && stylesSub !== 'kits') params.set('sub', stylesSub);
      if (section === 'explore' && exploreSub !== 'websites') params.set('sub', exploreSub);
      if (catTab !== 'all') params.set('cat', catTab);
      if (useCase !== 'all') params.set('use', useCase);
      if (platform !== 'all') params.set('platform', platform);
      if (renderModeFilter !== 'all') params.set('render', renderModeFilter);
      if (topicFilter !== 'all') params.set('topic', topicFilter);
      if (sortMode !== 'default') params.set('sort', sortMode);
      if (query.trim()) params.set('q', query.trim());
      const qs = params.toString();
      const nextUrl = `${window.location.pathname}${qs ? `?${qs}` : ''}${window.location.hash}`;
      const currUrl = `${window.location.pathname}${window.location.search}${window.location.hash}`;
      if (nextUrl !== currUrl) {
        window.history.replaceState(null, '', nextUrl);
      }
    } catch {
      // ignore
    }
  }, [section, stylesSub, exploreSub, catTab, useCase, platform, renderModeFilter, topicFilter, sortMode, query]);

  // Measure sliding capsule thumb inside Desktop Floating Glass Island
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
    if (islandInnerRef.current) ro.observe(islandInnerRef.current);
    window.addEventListener('resize', updateThumb);
    document.fonts?.ready?.then(updateThumb).catch(() => {});
    return () => {
      ro.disconnect();
      window.removeEventListener('resize', updateThumb);
    };
  }, [section, inWorkspace]);

  // Measure sliding capsule thumb inside Mobile Bottom Liquid Glass Dock
  useLayoutEffect(() => {
    const updateMobileThumb = () => {
      const btn = mobileNavBtnRefs.current[section];
      if (!btn || btn.offsetWidth === 0) {
        setMobileNavThumb({ left: 0, width: 0 });
        return;
      }
      setMobileNavThumb({ left: btn.offsetLeft, width: btn.offsetWidth });
    };
    updateMobileThumb();
    const ro = new ResizeObserver(updateMobileThumb);
    if (mobileDockRef.current) ro.observe(mobileDockRef.current);
    window.addEventListener('resize', updateMobileThumb);
    document.fonts?.ready?.then(updateMobileThumb).catch(() => {});
    return () => {
      ro.disconnect();
      window.removeEventListener('resize', updateMobileThumb);
    };
  }, [section, inWorkspace]);

  // Measure platform segmented pill thumb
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

  const scopedRanked = useMemo(() => {
    const q = query.trim();
    const prefiltered = CATALOG.filter((item) => {
      if (useCase !== 'all' && !(item.useCases ?? []).includes(useCase)) return false;
      if (platform !== 'all' && !(item.platforms ?? []).includes(platform)) return false;
      if (renderModeFilter !== 'all' && item.renderMode !== renderModeFilter) return false;
      if (topicFilter !== 'all' && !matchesQuickTopic(item, topicFilter)) return false;
      return true;
    });
    return rankPatterns(prefiltered, q);
  }, [useCase, platform, renderModeFilter, topicFilter, query]);

  const scopedByUseCaseAndQuery = useMemo(() => scopedRanked.map((m) => m.item), [scopedRanked]);

  const matchHintById = useMemo(() => {
    const map: Record<string, string | null> = {};
    if (!query.trim()) return map;
    for (const m of scopedRanked) {
      map[m.item.id] = formatPatternHint(m.matchedIn, m.matchedVia);
    }
    return map;
  }, [scopedRanked, query]);

  const filtered = useMemo(() => {
    const base =
      catTab === 'all'
        ? scopedByUseCaseAndQuery
        : scopedByUseCaseAndQuery.filter((item) => item.category === catTab);
    if (query.trim()) return base;
    if (sortMode === 'az') {
      return [...base].sort((a, b) => a.title.localeCompare(b.title));
    }
    if (useCase === 'all') return base;
    const order = USE_CASE_CURATED_IDS[useCase] ?? [];
    const rank = new Map(order.map((id, idx) => [id, idx]));
    return [...base].sort((a, b) => {
      const ra = rank.has(a.id) ? rank.get(a.id)! : order.length + 1000;
      const rb = rank.has(b.id) ? rank.get(b.id)! : order.length + 1000;
      return ra - rb;
    });
  }, [scopedByUseCaseAndQuery, catTab, useCase, query, sortMode]);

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

  const [scrollProgress, setScrollProgress] = useState(0);
  const [showTopBtn, setShowTopBtn] = useState(false);
  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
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
    setRenderModeFilter('all');
    setTopicFilter('all');
    setSortMode('default');
    setQuery('');
  };

  const hasActiveFilters =
    catTab !== 'all' ||
    useCase !== 'all' ||
    platform !== 'all' ||
    renderModeFilter !== 'all' ||
    topicFilter !== 'all' ||
    sortMode !== 'default' ||
    query.trim().length > 0;
  const mobileActiveFilterCount =
    (useCase !== 'all' ? 1 : 0) +
    (platform !== 'all' ? 1 : 0) +
    (renderModeFilter !== 'all' ? 1 : 0) +
    (topicFilter !== 'all' ? 1 : 0);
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
    if (id !== 'sound') setFocusedSoundId(null);
    if (id !== 'styles') setFocusedStyleId(null);
    if (id !== 'guidelines') setFocusedFoundationId(null);
    if (id !== 'prompts') setFocusedPromptId(null);
    if (id !== 'explore') {
      setFocusedWebsiteId(null);
      setFocusedEcosystemId(null);
    }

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

  const handleTabKeyDown = (
    e: ReactKeyboardEvent<HTMLButtonElement>,
    currentId: Section,
    focusRefs: MutableRefObject<Partial<Record<Section, HTMLButtonElement | null>>>,
  ) => {
    const idx = SECTION_ORDER.indexOf(currentId);
    let nextIdx = -1;
    if (e.key === 'ArrowRight') nextIdx = (idx + 1) % SECTION_ORDER.length;
    else if (e.key === 'ArrowLeft') nextIdx = (idx - 1 + SECTION_ORDER.length) % SECTION_ORDER.length;
    else if (e.key === 'Home') nextIdx = 0;
    else if (e.key === 'End') nextIdx = SECTION_ORDER.length - 1;
    if (nextIdx === -1) return;
    e.preventDefault();
    const nextId = SECTION_ORDER[nextIdx];
    navigateSection(nextId);
    focusRefs.current[nextId]?.focus();
  };

  const ThemeGlyph = (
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

  return (
    <div className="min-h-screen flex flex-col">
      {/* Subtle 2px top scroll progress hairline */}
      <div aria-hidden="true" className="pointer-events-none fixed top-0 inset-x-0 z-40 h-[2px] overflow-hidden">
        <div
          className="h-full bg-[var(--accent)] origin-left transition-opacity duration-200"
          style={{
            transform: `scaleX(${scrollProgress})`,
            opacity: inWorkspace ? 1 : 0,
          }}
        />
      </div>

      {/* Borderless Hero Corner Chrome (visible while on full-screen Hero, and minimal top corners on mobile workspace) */}
      <div
        className={`fixed top-0 inset-x-0 z-30 h-14 px-4 sm:px-6 lg:px-8 flex items-center justify-between pointer-events-none transition-[opacity,transform] duration-200 ${
          inWorkspace ? 'md:opacity-0 md:-translate-y-2 md:pointer-events-none' : 'opacity-100 translate-y-0'
        }`}
      >
        <button
          type="button"
          onClick={() => {
            resetAllFilters();
            scrollToHero(true);
          }}
          className={`pointer-events-auto font-display text-[14.5px] font-semibold tracking-[-0.02em] text-[var(--ink)] hover:text-[var(--accent-text)] transition-all cursor-pointer whitespace-nowrap ${
            inWorkspace
              ? 'px-3 py-1.5 rounded-full glass-chrome shadow-[0_2px_12px_-4px_rgba(0,0,0,0.16),0_0_0_1px_var(--ring)]'
              : ''
          }`}
        >
          Agent UI Library
        </button>

        <div className="pointer-events-auto flex items-center gap-1.5">
          {!inWorkspace && (
            <button
              type="button"
              onClick={() => setCmdOpen(true)}
              aria-label="Search library"
              className="w-8 h-8 rounded-full bg-[var(--surface-subtle)] hover:bg-[var(--surface-hover)] text-[var(--ink-muted)] hover:text-[var(--ink)] flex items-center justify-center active:scale-95 transition cursor-pointer"
            >
              <Search className="w-3.5 h-3.5" />
            </button>
          )}
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={dark ? 'Switch to light mode' : 'Switch to dark mode'}
            className={`relative w-8 h-8 rounded-full flex items-center justify-center text-[var(--ink-muted)] hover:text-[var(--ink)] active:scale-95 transition cursor-pointer ${
              inWorkspace
                ? 'glass-chrome shadow-[0_2px_12px_-4px_rgba(0,0,0,0.16),0_0_0_1px_var(--ring)]'
                : 'bg-[var(--surface-subtle)] hover:bg-[var(--surface-hover)]'
            }`}
          >
            {ThemeGlyph}
          </button>
        </div>
      </div>

      {/* Desktop/Tablet Single Floating Glass Island (replaces stacked double bar in Workspace) */}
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
          onClick={() => scrollToHero(true)}
          title="Back to overview"
          aria-label="Back to overview"
          className="pr-2.5 mr-0.5 border-r border-[var(--ring)] text-[14px] font-semibold text-[var(--accent-text)] hover:opacity-75 transition-opacity cursor-pointer"
        >
          ◆
        </button>

        <div ref={islandInnerRef} role="tablist" aria-label="Primary sections" className="relative flex items-center gap-0.5">
          <span
            aria-hidden="true"
            className="pointer-events-none absolute top-0 bottom-0 left-0 rounded-full bg-[var(--surface)] dark:bg-[#3a3a3c] shadow-[0_1px_3px_rgba(0,0,0,0.1),0_0_0_0.5px_rgba(0,0,0,0.05)] transition-[transform,width,opacity] duration-[260ms] ease-[cubic-bezier(0.22,1,0.36,1)]"
            style={{
              transform: `translateX(${navThumb.left}px)`,
              width: navThumb.width,
              opacity: navThumb.width > 0 ? 1 : 0,
            }}
          />
          {NAV_ITEMS.map(({ id, label }) => (
            <button
              key={id}
              ref={(el) => {
                navBtnRefs.current[id] = el;
              }}
              type="button"
              role="tab"
              aria-selected={section === id}
              tabIndex={section === id ? 0 : -1}
              onClick={() => navigateSection(id)}
              onKeyDown={(e) => handleTabKeyDown(e, id, navBtnRefs)}
              className={`relative z-10 px-3.5 py-1.5 rounded-full text-[12.5px] whitespace-nowrap transition-colors duration-150 cursor-pointer ${
                section === id
                  ? 'text-[var(--ink)] font-semibold'
                  : 'text-[var(--ink-muted)] hover:text-[var(--ink)] font-medium'
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-1 pl-1.5 ml-0.5 border-l border-[var(--ring)]">
          <button
            type="button"
            onClick={() => setCmdOpen(true)}
            aria-label="Search library"
            title="Search (⌘K)"
            className="w-7 h-7 rounded-full hover:bg-[var(--surface-subtle)] flex items-center justify-center text-[var(--ink-muted)] hover:text-[var(--ink)] active:scale-95 transition cursor-pointer"
          >
            <Search className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={dark ? 'Switch to light mode' : 'Switch to dark mode'}
            className="relative w-7 h-7 rounded-full hover:bg-[var(--surface-subtle)] flex items-center justify-center text-[var(--ink-muted)] hover:text-[var(--ink)] active:scale-95 transition cursor-pointer"
          >
            {ThemeGlyph}
          </button>
        </div>
      </nav>

      {/* Mobile Floating Bottom Liquid Glass Dock + Detached Search Orb */}
      <div
        className={`md:hidden fixed bottom-[max(12px,env(safe-area-inset-bottom))] inset-x-2.5 z-30 flex items-center justify-center gap-2 transition-[opacity,transform] duration-[260ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
          inWorkspace
            ? 'opacity-100 translate-y-0 pointer-events-auto'
            : 'opacity-0 translate-y-6 pointer-events-none'
        }`}
      >
        <nav
          ref={mobileDockRef}
          role="tablist"
          aria-label="Mobile sections"
          className="relative flex-1 max-w-[322px] flex items-center justify-between px-1 py-1 rounded-full glass-chrome shadow-[var(--shadow-elevated)]"
        >
          <span
            aria-hidden="true"
            className="pointer-events-none absolute top-1 bottom-1 left-0 rounded-full bg-[var(--surface)] dark:bg-[#3a3a3c] shadow-sm transition-[transform,width,opacity] duration-[260ms] ease-[cubic-bezier(0.22,1,0.36,1)]"
            style={{
              transform: `translateX(${mobileNavThumb.left}px)`,
              width: mobileNavThumb.width,
              opacity: mobileNavThumb.width > 0 ? 1 : 0,
            }}
          />
          {NAV_ITEMS.map(({ id, mobileLabel, Icon }) => {
            const active = section === id;
            return (
              <button
                key={id}
                ref={(el) => {
                  mobileNavBtnRefs.current[id] = el;
                }}
                type="button"
                role="tab"
                aria-selected={active}
                tabIndex={active ? 0 : -1}
                onClick={() => navigateSection(id)}
                onKeyDown={(e) => handleTabKeyDown(e, id, mobileNavBtnRefs)}
                className={`relative z-10 flex-1 min-w-0 py-1.5 rounded-full flex flex-col items-center justify-center gap-0.5 transition-colors duration-150 cursor-pointer ${
                  active
                    ? 'text-[var(--accent-text)]'
                    : 'text-[var(--ink-muted)]'
                }`}
              >
                <Icon className="w-[15px] h-[15px] shrink-0" />
                <span className="text-[9.5px] font-medium leading-none truncate max-w-full px-0.5">
                  {mobileLabel}
                </span>
              </button>
            );
          })}
        </nav>

        <button
          type="button"
          onClick={() => setCmdOpen(true)}
          aria-label="Search library"
          className="w-11 h-11 rounded-full shrink-0 glass-chrome shadow-[var(--shadow-elevated)] flex items-center justify-center text-[var(--ink)] active:scale-95 transition-transform cursor-pointer"
        >
          <Search className="w-4 h-4" />
        </button>
      </div>

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8">
        {/* Full-Viewport 6-Card Studio Hero */}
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
            <p className="mt-2.5 sm:mt-3.5 text-[14.5px] sm:text-[17px] leading-[1.47] tracking-[-0.011em] text-[var(--ink-muted)] max-w-[56ch] mx-auto text-pretty">
              Visual, tactile, and audio references for web, mobile, and desktop interfaces — ready to experience live or copy into your next agent prompt.
            </p>

            {/* 6-Card Studio Bento Grid */}
            <div
              aria-label="Library overview"
              className="mt-7 sm:mt-9 grid grid-cols-2 lg:grid-cols-3 gap-2.5 sm:gap-3.5 max-w-5xl mx-auto w-full text-left"
            >
              {/* 1. Patterns */}
              <button
                type="button"
                onClick={() => {
                  resetAllFilters();
                  navigateSection('patterns', true);
                }}
                aria-pressed={section === 'patterns'}
                className={`group rounded-[16px] sm:rounded-[18px] p-3 sm:p-4 flex flex-col justify-between gap-2.5 sm:gap-3.5 text-left transition-[background-color,box-shadow,transform] duration-200 active:scale-[0.99] cursor-pointer ${
                  section === 'patterns'
                    ? 'bg-[var(--accent-soft)]/55 shadow-[inset_0_0_0_1.5px_var(--accent)]'
                    : 'bg-[var(--surface-subtle)] hover:bg-[var(--surface-hover)]/80'
                }`}
              >
                <div className="h-9 sm:h-11 flex items-center justify-between gap-3" aria-hidden="true">
                  <div className="w-10 sm:w-11 h-5 sm:h-6 rounded-full bg-[var(--accent)] p-[2px] flex items-center shadow-inner shrink-0">
                    <span className="w-4 sm:w-5 h-4 sm:h-5 rounded-full bg-white shadow-sm translate-x-[18px] group-hover:translate-x-[20px] transition-transform duration-200 ease-out" />
                  </div>
                  <div className="hidden sm:block flex-1 space-y-1.5 max-w-[104px]">
                    <div className="h-1.5 rounded-full bg-[var(--ring-strong)] overflow-hidden">
                      <div className="h-full w-3/4 rounded-full bg-[var(--ink)]/65 group-hover:w-full transition-[width] duration-300 ease-out" />
                    </div>
                    <div className="h-1.5 rounded-full bg-[var(--ring-strong)] overflow-hidden">
                      <div className="h-full w-1/2 rounded-full bg-[var(--accent)]/75 group-hover:w-4/5 transition-[width] duration-300 ease-out" />
                    </div>
                  </div>
                </div>
                <div className="space-y-0.5">
                  <div className="flex items-baseline justify-between gap-1.5">
                    <span className="font-display text-[13.5px] sm:text-[15px] font-semibold tracking-[-0.015em] text-[var(--ink)] truncate">
                      Patterns
                    </span>
                    <span className="text-[11.5px] sm:text-[12px] font-semibold tabular-nums text-[var(--accent-text)] shrink-0">
                      {CATALOG.length}
                    </span>
                  </div>
                  <p className="text-[11.5px] sm:text-[12.5px] text-[var(--ink-muted)] truncate">
                    Controls, motion &amp; anti-slop
                  </p>
                </div>
              </button>

              {/* 2. Sound */}
              <button
                type="button"
                onClick={() => navigateSection('sound', true)}
                aria-pressed={section === 'sound'}
                className={`group rounded-[16px] sm:rounded-[18px] p-3 sm:p-4 flex flex-col justify-between gap-2.5 sm:gap-3.5 text-left transition-[background-color,box-shadow,transform] duration-200 active:scale-[0.99] cursor-pointer ${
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
                        className="w-[3px] rounded-full bg-[var(--accent)] group-hover:scale-y-125 transition-transform duration-200"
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
                    <span className="text-[11.5px] sm:text-[12px] font-semibold tabular-nums text-[var(--accent-text)] shrink-0">
                      {SOUND_LIBRARY.length}
                    </span>
                  </div>
                  <p className="text-[11.5px] sm:text-[12.5px] text-[var(--ink-muted)] truncate">
                    Clicks, pops, ticks &amp; chimes
                  </p>
                </div>
              </button>

              {/* 3. Styles */}
              <button
                type="button"
                onClick={() => navigateSection('styles', true)}
                aria-pressed={section === 'styles'}
                className={`group rounded-[16px] sm:rounded-[18px] p-3 sm:p-4 flex flex-col justify-between gap-2.5 sm:gap-3.5 text-left transition-[background-color,box-shadow,transform] duration-200 active:scale-[0.99] cursor-pointer ${
                  section === 'styles'
                    ? 'bg-[var(--accent-soft)]/55 shadow-[inset_0_0_0_1.5px_var(--accent)]'
                    : 'bg-[var(--surface-subtle)] hover:bg-[var(--surface-hover)]/80'
                }`}
              >
                <div className="h-9 sm:h-11 flex items-center gap-2" aria-hidden="true">
                  <div className="flex items-center -space-x-1">
                    {['#0071E3', '#1D1D1F', '#FF5500', '#F4F1EA'].map((hex, idx) => (
                      <span
                        key={hex}
                        className="w-5 h-5 sm:w-6 sm:h-6 rounded-full shadow-[0_0_0_1.5px_var(--surface-subtle)] transition-transform duration-200 group-hover:translate-x-0.5"
                        style={{ backgroundColor: hex, transitionDelay: `${idx * 25}ms` }}
                      />
                    ))}
                  </div>
                  <svg viewBox="0 0 36 18" className="hidden sm:block w-9 h-4 ml-1 overflow-visible">
                    <path d="M1,16 C10,16 10,2 35,2" fill="none" stroke="var(--accent)" strokeWidth="2.2" strokeLinecap="round" />
                  </svg>
                </div>
                <div className="space-y-0.5">
                  <div className="flex items-baseline justify-between gap-1.5">
                    <span className="font-display text-[13.5px] sm:text-[15px] font-semibold tracking-[-0.015em] text-[var(--ink)] truncate">
                      Styles
                    </span>
                    <span className="text-[11px] sm:text-[12px] font-semibold tabular-nums text-[var(--accent-text)] shrink-0">
                      {STYLE_KITS.length} Kits
                    </span>
                  </div>
                  <p className="text-[11.5px] sm:text-[12.5px] text-[var(--ink-muted)] truncate">
                    Brands, OKLCH, layouts &amp; lab
                  </p>
                </div>
              </button>

              {/* 4. Guidelines */}
              <button
                type="button"
                onClick={() => navigateSection('guidelines', true)}
                aria-pressed={section === 'guidelines'}
                className={`group rounded-[16px] sm:rounded-[18px] p-3 sm:p-4 flex flex-col justify-between gap-2.5 sm:gap-3.5 text-left transition-[background-color,box-shadow,transform] duration-200 active:scale-[0.99] cursor-pointer ${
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
                    <span className="text-[11.5px] sm:text-[12px] font-semibold tabular-nums text-[var(--accent-text)] shrink-0">
                      {FOUNDATION_CHAPTERS.length}
                    </span>
                  </div>
                  <p className="text-[11.5px] sm:text-[12.5px] text-[var(--ink-muted)] truncate">
                    Apple HIG, M3, Fluent &amp; WCAG
                  </p>
                </div>
              </button>

              {/* 5. Prompts */}
              <button
                type="button"
                onClick={() => navigateSection('prompts', true)}
                aria-pressed={section === 'prompts'}
                className={`group rounded-[16px] sm:rounded-[18px] p-3 sm:p-4 flex flex-col justify-between gap-2.5 sm:gap-3.5 text-left transition-[background-color,box-shadow,transform] duration-200 active:scale-[0.99] cursor-pointer ${
                  section === 'prompts'
                    ? 'bg-[var(--accent-soft)]/55 shadow-[inset_0_0_0_1.5px_var(--accent)]'
                    : 'bg-[var(--surface-subtle)] hover:bg-[var(--surface-hover)]/80'
                }`}
              >
                <div className="h-9 sm:h-11 flex items-center" aria-hidden="true">
                  <div className="w-full px-2.5 sm:px-3 py-1.5 sm:py-2 rounded-[9px] sm:rounded-[10px] bg-[#1d1d1f] text-[#f5f5f7] font-mono text-[9.5px] sm:text-[10.5px] flex items-center gap-1.5 shadow-[inset_0_0_0_1px_rgba(255,255,255,0.08)]">
                    <span className="text-[#2997ff]">›</span>
                    <span className="truncate">STE100 · Root Bug First</span>
                  </div>
                </div>
                <div className="space-y-0.5">
                  <div className="flex items-baseline justify-between gap-1.5">
                    <span className="font-display text-[13.5px] sm:text-[15px] font-semibold tracking-[-0.015em] text-[var(--ink)] truncate">
                      Prompts
                    </span>
                    <span className="text-[11.5px] sm:text-[12px] font-semibold tabular-nums text-[var(--accent-text)] shrink-0">
                      {PROMPT_LIBRARY.length}
                    </span>
                  </div>
                  <p className="text-[11.5px] sm:text-[12.5px] text-[var(--ink-muted)] truncate">
                    Self-contained workflows
                  </p>
                </div>
              </button>

              {/* 6. Explore */}
              <button
                type="button"
                onClick={() => navigateSection('explore', true)}
                aria-pressed={section === 'explore'}
                className={`group rounded-[16px] sm:rounded-[18px] p-3 sm:p-4 flex flex-col justify-between gap-2.5 sm:gap-3.5 text-left transition-[background-color,box-shadow,transform] duration-200 active:scale-[0.99] cursor-pointer ${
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
                    <span className="text-[11.5px] sm:text-[12px] font-semibold tabular-nums text-[var(--accent-text)] shrink-0">
                      {WEBSITES_LIBRARY.length + ECOSYSTEM_RESOURCES.length}
                    </span>
                  </div>
                  <p className="text-[11.5px] sm:text-[12.5px] text-[var(--ink-muted)] truncate">
                    Great sites &amp; ecosystem tools
                  </p>
                </div>
              </button>
            </div>
          </div>

          <div className="pt-5 sm:pt-7 flex flex-col items-center gap-2">
            <button
              type="button"
              onClick={() => scrollToWorkspace(true)}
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
          {section === 'sound' && (
            <SoundView sounds={SOUND_LIBRARY} focusedSoundId={focusedSoundId} />
          )}

          {section === 'styles' && (
            <StylesView
              styleKits={STYLE_KITS}
              blueprints={LAYOUT_BLUEPRINTS}
              initialSubView={stylesSub}
              onSubViewChange={setStylesSub}
              focusedStyleId={focusedStyleId}
            />
          )}

          {section === 'guidelines' && (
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

          {section === 'explore' && (
            <ExploreView
              websites={WEBSITES_LIBRARY}
              ecosystem={ECOSYSTEM_RESOURCES}
              initialSubTab={exploreSub}
              onSubTabChange={setExploreSub}
              focusedWebsiteId={focusedWebsiteId}
              focusedEcosystemId={focusedEcosystemId}
              onOpenPattern={(id) => {
                const match = CATALOG.find((item) => item.id === id);
                if (match) setSelected(match);
              }}
            />
          )}

          {section === 'patterns' && (
            <div
              id="patterns-gallery"
              className="scroll-mt-24 lg:grid lg:grid-cols-[224px_minmax(0,1fr)] lg:gap-10 xl:gap-12 items-start"
            >
              {/* macOS Source-List Sticky Left Sidebar */}
              <aside
                aria-label="Pattern index filters"
                className="hidden lg:block sticky top-[76px] max-h-[calc(100vh-96px)] overflow-y-auto demo-no-scrollbar pr-1 pb-10 space-y-6"
              >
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

                <div>
                  <div className="text-[11px] font-semibold text-[var(--ink-subtle)] px-2.5 mb-1.5">
                    Render
                  </div>
                  <div className="flex items-center p-[3px] rounded-full bg-[var(--surface-subtle)]">
                    {([['all', 'All'], ['css', 'CSS'], ['canvas', 'Canvas']] as [RenderFilter, string][]).map(
                      ([id, label]) => (
                        <button
                          key={id}
                          type="button"
                          onClick={() => setRenderModeFilter(id)}
                          className={`flex-1 py-1 rounded-full text-[11.5px] font-medium transition-colors cursor-pointer ${
                            renderModeFilter === id
                              ? 'bg-[var(--surface)] text-[var(--ink)] shadow-sm'
                              : 'text-[var(--ink-muted)] hover:text-[var(--ink)]'
                          }`}
                        >
                          {label}
                        </button>
                      ),
                    )}
                  </div>
                </div>

                <div>
                  <div className="text-[11px] font-semibold text-[var(--ink-subtle)] px-2.5 mb-1.5">
                    Focus
                  </div>
                  <div className="flex flex-wrap gap-1.5 px-1">
                    {PATTERN_QUICK_TOPICS.map((t) => {
                      const active = topicFilter === t.id;
                      return (
                        <button
                          key={t.id}
                          type="button"
                          onClick={() => setTopicFilter(active ? 'all' : t.id)}
                          className={`px-2.5 py-1 rounded-full text-[11px] font-medium transition-colors cursor-pointer ${
                            active
                              ? 'bg-[var(--accent-soft)] text-[var(--accent-text)]'
                              : 'bg-[var(--surface-subtle)] text-[var(--ink-muted)] hover:text-[var(--ink)]'
                          }`}
                        >
                          {t.label}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="flex items-center justify-between px-2.5 text-[11.5px]">
                  <span className="font-semibold text-[var(--ink-subtle)]">Sort</span>
                  {query.trim() ? (
                    <span className="text-[var(--accent-text)] font-medium">Relevance</span>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setSortMode((s) => (s === 'default' ? 'az' : 'default'))}
                      className="text-[var(--ink-muted)] hover:text-[var(--ink)] font-medium cursor-pointer"
                    >
                      {sortMode === 'az' ? 'A–Z' : 'Curated'}
                    </button>
                  )}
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
                        <div className="text-[11px] font-semibold text-[var(--ink-subtle)]">Building a</div>
                        <div className="flex flex-wrap gap-1.5">
                          <button
                            type="button"
                            onClick={() => {
                              setUseCase('all');
                              setCatTab('all');
                            }}
                            className={`px-3 py-1 rounded-full text-xs cursor-pointer ${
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
                              className={`px-3 py-1 rounded-full text-xs cursor-pointer ${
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
                        <div className="text-[11px] font-semibold text-[var(--ink-subtle)]">Platform</div>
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

                      <div className="space-y-1.5">
                        <div className="text-[11px] font-semibold text-[var(--ink-subtle)]">Render &amp; Focus</div>
                        <div className="flex flex-wrap gap-1.5">
                          {([['all', 'All render'], ['css', 'CSS'], ['canvas', 'Canvas']] as [RenderFilter, string][]).map(
                            ([id, label]) => (
                              <button
                                key={id}
                                type="button"
                                onClick={() => setRenderModeFilter(id)}
                                className={`px-3 py-1 rounded-full text-xs cursor-pointer ${
                                  renderModeFilter === id
                                    ? 'bg-[var(--ink)] text-[var(--bg)] font-medium'
                                    : 'bg-[var(--surface-subtle)] text-[var(--ink-muted)]'
                                }`}
                              >
                                {label}
                              </button>
                            ),
                          )}
                          {PATTERN_QUICK_TOPICS.map((t) => {
                            const active = topicFilter === t.id;
                            return (
                              <button
                                key={t.id}
                                type="button"
                                onClick={() => setTopicFilter(active ? 'all' : t.id)}
                                className={`px-3 py-1 rounded-full text-xs cursor-pointer ${
                                  active
                                    ? 'bg-[var(--accent-soft)] text-[var(--accent-text)] font-medium'
                                    : 'bg-[var(--surface-subtle)] text-[var(--ink-muted)]'
                                }`}
                              >
                                {t.label}
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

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
                        matchHint={matchHintById[item.id] ?? null}
                      />
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}
          </div>
        </div>
      </main>

      <footer className="border-t border-[var(--ring)] pt-7 pb-24 md:pb-7 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto sm:pr-24 flex flex-wrap items-center justify-between gap-3 text-[12px] text-[var(--ink-subtle)]">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
            <span>Agent UI Library · Cross-platform UI craft &amp; HIG reference</span>
            <nav aria-label="Site information" className="inline-flex items-center gap-3.5">
              <a href={`${import.meta.env.BASE_URL}about`} className="hover:text-[var(--ink)] transition-colors">
                About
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
          className={`hidden md:inline-flex fixed right-5 z-30 h-9 px-3 rounded-full elevated-surface text-xs font-medium text-[var(--ink)] items-center gap-1.5 hover:bg-[var(--surface-hover)] active:scale-[0.96] transition cursor-pointer pack-bar-enter ${
            totalPack > 0 ? 'bottom-20' : 'bottom-5'
          }`}
        >
          <ArrowUp className="w-3.5 h-3.5 text-[var(--ink-muted)]" />
          <span>Overview</span>
        </button>
      )}

      <PromptPackBar
        selectedPatterns={selectedPackPatterns}
        selectedFoundations={selectedPackFoundations}
        selectedPrompts={selectedPackPrompts}
        onRemovePattern={togglePatternPack}
        onRemoveFoundation={toggleFoundationPack}
        onRemovePrompt={togglePromptPack}
        aboveMobileDock={inWorkspace}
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
        sounds={SOUND_LIBRARY}
        styleKits={STYLE_KITS}
        foundations={FOUNDATION_CHAPTERS}
        prompts={PROMPT_LIBRARY}
        websites={WEBSITES_LIBRARY}
        ecosystem={ECOSYSTEM_RESOURCES}
        onClose={() => setCmdOpen(false)}
        onSelectPattern={(item) => setSelected(item)}
        onSelectSound={(s) => {
          navigateSection('sound', !inWorkspace);
          setFocusedSoundId(null);
          window.setTimeout(() => setFocusedSoundId(s.id), 0);
        }}
        onSelectStyle={(kit) => {
          setStylesSub('kits');
          navigateSection('styles', !inWorkspace);
          setFocusedStyleId(null);
          window.setTimeout(() => setFocusedStyleId(kit.id), 0);
        }}
        onSelectFoundation={(f) => {
          navigateSection('guidelines', !inWorkspace);
          setFocusedFoundationId(null);
          window.setTimeout(() => setFocusedFoundationId(f.id), 0);
        }}
        onSelectPrompt={(p) => {
          navigateSection('prompts', !inWorkspace);
          setFocusedPromptId(null);
          window.setTimeout(() => setFocusedPromptId(p.id), 0);
        }}
        onSelectWebsite={(w) => {
          setExploreSub('websites');
          navigateSection('explore', !inWorkspace);
          setFocusedWebsiteId(null);
          window.setTimeout(() => setFocusedWebsiteId(w.id), 0);
        }}
        onSelectEcosystem={(e) => {
          setExploreSub('ecosystem');
          navigateSection('explore', !inWorkspace);
          setFocusedEcosystemId(null);
          window.setTimeout(() => setFocusedEcosystemId(e.id), 0);
        }}
      />
    </div>
  );
}

export default App;
