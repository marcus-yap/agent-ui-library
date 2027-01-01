import { useEffect, useLayoutEffect, useMemo, useRef, useState, type KeyboardEvent as ReactKeyboardEvent, type MutableRefObject } from 'react';
import {
  ArrowUp,
  BookA,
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
  VolumeX,
} from 'lucide-react';
import { ClearableSearchInput } from './components/ClearableSearchInput';
import { CATALOG } from './data/catalog';
import { DICTIONARY_ENTRIES } from './data/dictionary';
import { FOUNDATION_CHAPTERS } from './data/foundations';
import { CATEGORIES, PLATFORMS, USE_CASES } from './data/categories';
import { USE_CASE_CURATED_IDS } from './data/patternEnrichment';
import { PROMPT_LIBRARY } from './data/prompts';
import { ECOSYSTEM_RESOURCES } from './data/ecosystem';
import { WEBSITES_LIBRARY } from './data/websites';
import { SOUND_LIBRARY } from './data/sounds';
import { LAYOUT_BLUEPRINTS, STYLE_KITS } from './data/styles';
import { FONT_PAIRINGS } from './data/fonts';
import type { BrandBagState, CatalogItem, CategoryId, CustomAccentSelection, Platform, UseCaseId } from './types/catalog';
import { PatternCard } from './components/PatternCard';
import { DetailDrawer } from './components/DetailDrawer';
import { CommandMenuModal } from './components/CommandMenuModal';
import { BrandCheckoutDrawer, type BrandPresetId } from './components/BrandCheckoutDrawer';
import { DictionaryView } from './components/DictionaryView';
import { SoundView } from './components/SoundView';
import { StylesView, type StylesSubView } from './components/StylesView';
import { FoundationsView } from './components/FoundationsView';
import { PromptLibraryView } from './components/PromptLibraryView';
import { ExploreView, type ExploreSubTab } from './components/ExploreView';
import { PromptPackBar } from './components/PromptPackBar';
import { UndoToast, type ToastNotice } from './components/UndoToast';
import { GlassIslandActionGroup } from './components/GlassIslandActionGroup';
import { playUiSound, type PlaySoundOptions } from './utils/uiSoundEngine';
import type { SoundPresetId } from './types/catalog';
import { UnslopBanner } from './components/UnslopBanner';
import { useHeroScrollSnap } from './hooks/useHeroScrollSnap';
import {
  EMPTY_BRAND_BAG,
  computeBrandTintVars,
  countBrandBagItems,
  type ResolvedBrandBag,
} from './utils/brandExport';
import {
  PATTERN_QUICK_TOPICS,
  matchesQuickTopic,
  rankPatterns,
  type QuickTopicId,
} from './utils/smartSearch';

type Section = 'patterns' | 'dictionary' | 'sound' | 'styles' | 'guidelines' | 'prompts' | 'explore';
type RenderFilter = 'all' | 'css' | 'canvas';
type SortMode = 'default' | 'az';

const SECTION_ORDER: Section[] = ['patterns', 'dictionary', 'sound', 'styles', 'guidelines', 'prompts', 'explore'];
const VALID_SECTIONS = new Set<Section>(SECTION_ORDER);
const VALID_STYLES_SUBS = new Set<StylesSubView>(['kits', 'fonts', 'colors', 'blueprints']);
const BRAND_BAG_STORAGE_KEY = 'agent-ui-brand-bag-v1';

function loadInitialBrandBag(): BrandBagState {
  try {
    const raw = window.localStorage.getItem(BRAND_BAG_STORAGE_KEY);
    if (!raw) return EMPTY_BRAND_BAG;
    const parsed = JSON.parse(raw) as Partial<BrandBagState>;
    return {
      ...EMPTY_BRAND_BAG,
      ...parsed,
      patternIds: Array.isArray(parsed.patternIds) ? parsed.patternIds : [],
      soundIds: Array.isArray(parsed.soundIds) ? parsed.soundIds : [],
      foundationIds: Array.isArray(parsed.foundationIds) ? parsed.foundationIds : [],
      websiteIds: Array.isArray(parsed.websiteIds) ? parsed.websiteIds : [],
      promptIds: Array.isArray(parsed.promptIds) ? parsed.promptIds : [],
    };
  } catch {
    return EMPTY_BRAND_BAG;
  }
}
const VALID_CATS = new Set<CategoryId>(CATEGORIES.map((c) => c.id));
const VALID_USE_CASES = new Set<UseCaseId>(USE_CASES.map((u) => u.id));
const VALID_PLATFORMS = new Set<Platform>(PLATFORMS.map((p) => p.id));
const VALID_TOPICS = new Set<QuickTopicId>(PATTERN_QUICK_TOPICS.map((t) => t.id));
const VALID_RENDERS = new Set<RenderFilter>(['all', 'css', 'canvas']);
const VALID_SORTS = new Set<SortMode>(['default', 'az']);

const NAV_ITEMS: { id: Section; label: string; mobileLabel: string; Icon: typeof Layers }[] = [
  { id: 'patterns', label: 'Patterns', mobileLabel: 'Patterns', Icon: Layers },
  { id: 'dictionary', label: 'Dictionary', mobileLabel: 'Dict', Icon: BookA },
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
  if (raw === 'playbook') return { section: 'styles', exploreSub: 'websites', stylesSub: 'colors' };
  if (raw === 'websites') return { section: 'explore', exploreSub: 'websites', stylesSub: 'kits' };
  if (raw === 'ecosystem') return { section: 'explore', exploreSub: 'ecosystem', stylesSub: 'kits' };
  if (raw && VALID_SECTIONS.has(raw as Section)) {
    const exploreSub: ExploreSubTab = rawSub === 'ecosystem' ? 'ecosystem' : 'websites';
    const stylesSub: StylesSubView =
      raw === 'styles' && rawSub && VALID_STYLES_SUBS.has(rawSub as StylesSubView)
        ? (rawSub as StylesSubView)
        : raw === 'styles' && rawSub === 'motion'
        ? 'colors'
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
  const [focusedPatternId, setFocusedPatternId] = useState<string | null>(null);
  const [focusedDictId, setFocusedDictId] = useState<string | null>(null);
  const [focusedSoundId, setFocusedSoundId] = useState<string | null>(null);
  const [focusedStyleId, setFocusedStyleId] = useState<string | null>(null);
  const [focusedFontId, setFocusedFontId] = useState<string | null>(null);
  const [focusedFoundationId, setFocusedFoundationId] = useState<string | null>(null);
  const [focusedPromptId, setFocusedPromptId] = useState<string | null>(null);
  const [focusedWebsiteId, setFocusedWebsiteId] = useState<string | null>(null);
  const [focusedEcosystemId, setFocusedEcosystemId] = useState<string | null>(null);
  const [cmdOpen, setCmdOpen] = useState(false);
  const [checkoutOpen, setCheckoutOpen] = useState(false);

  const { heroPull, upPull, inWorkspace, scrollToWorkspace, scrollToHero } = useHeroScrollSnap({
    disabled: cmdOpen || checkoutOpen || selected !== null,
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

  // Unified Brand Bag builder state (persisted to localStorage)
  const [brandBag, setBrandBag] = useState<BrandBagState>(loadInitialBrandBag);
  const [soundEnabled, setSoundEnabled] = useState<boolean>(() => {
    try {
      return window.localStorage.getItem('agent-ui-sound-enabled') === '1';
    } catch {
      return false;
    }
  });
  const [toasts, setToasts] = useState<ToastNotice[]>([]);
  const toastIdRef = useRef(0);

  const dismissToast = (id: number) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  const pushToast = (message: string, onAction?: () => void, actionLabel = 'Undo') => {
    const id = ++toastIdRef.current;
    setToasts((prev) => [...prev.slice(-2), { id, message, actionLabel, onAction }]);
  };

  const playSiteSound = (preset: SoundPresetId, opts?: PlaySoundOptions) => {
    if (!soundEnabled) return;
    if (
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return;
    }
    playUiSound(preset, opts);
  };

  const toggleSound = () => {
    setSoundEnabled((prev) => {
      const next = !prev;
      try {
        window.localStorage.setItem('agent-ui-sound-enabled', next ? '1' : '0');
      } catch {
        // ignore storage errors
      }
      if (next) {
        playUiSound('detent-dial-tick', { volume: 0.3 });
      }
      return next;
    });
  };

  useEffect(() => {
    try {
      window.localStorage.setItem(BRAND_BAG_STORAGE_KEY, JSON.stringify(brandBag));
    } catch {
      // ignore storage errors
    }
  }, [brandBag]);

  const toggleBrandMulti = (
    key: 'patternIds' | 'soundIds' | 'foundationIds' | 'websiteIds' | 'promptIds',
    id: string,
    withUndo = false,
  ) => {
    const snapshot = brandBag;
    const list = snapshot[key];
    const removing = list.includes(id);
    if (!removing) {
      playSiteSound('checkbox-snap', { volume: 0.28, pitchJitter: true });
    }
    const next = removing ? list.filter((x) => x !== id) : [...list, id];
    setBrandBag({ ...snapshot, [key]: next });
    if (withUndo && removing) {
      pushToast('Removed from brand bag', () => setBrandBag(snapshot));
    }
  };

  const selectBrandSingle = (
    key: 'styleKitId' | 'fontPairingId' | 'blueprintId',
    id: string,
  ) => {
    const adding = brandBag[key] !== id;
    if (adding) {
      playSiteSound('checkbox-snap', { volume: 0.28, pitchJitter: true });
    }
    setBrandBag((prev) => ({ ...prev, [key]: prev[key] === id ? null : id }));
  };

  const saveBrandAccent = (accent: CustomAccentSelection) => {
    playSiteSound('checkbox-snap', { volume: 0.24 });
    setBrandBag((prev) => ({ ...prev, customAccent: accent }));
  };

  const clearBrandSlot = (slot: 'styleKitId' | 'fontPairingId' | 'customAccent' | 'blueprintId') => {
    const snapshot = brandBag;
    setBrandBag((prev) => ({ ...prev, [slot]: null }));
    if (snapshot[slot] !== null) {
      pushToast('Removed from brand bag', () => setBrandBag(snapshot));
    }
  };

  const PRESET_DEFAULT_NAMES = new Set([
    '',
    'Native Studio',
    'Editorial Press',
    'Obsidian Console',
    'Braun System',
    'Bento Consumer',
    'Atelier Maison',
  ]);

  const applyBrandPreset = (preset: BrandPresetId) => {
    const snapshot = brandBag;
    const hadItems = countBrandBagItems(snapshot) > 0;
    const labels: Record<BrandPresetId, string> = {
      'apple-native': 'Apple Native',
      'warm-editorial': 'Warm Editorial',
      'dark-devtool': 'Dark Devtool',
      'swiss-minimal': 'Swiss Industrial',
      'playful-consumer': 'Playful Consumer',
      'luxury-atelier': 'Luxury Atelier',
    };
    playSiteSound('confirm-chime', { volume: 0.22 });
    const nextName = (prevName: string, fallback: string) =>
      PRESET_DEFAULT_NAMES.has(prevName.trim()) ? fallback : prevName;

    if (preset === 'apple-native') {
      setBrandBag((prev) => ({
        ...prev,
        projectName: nextName(prev.projectName, 'Native Studio'),
        targetPlatform: 'ios',
        colorMode: 'both',
        styleKitId: 'apple-hig-clean',
        fontPairingId: 'sf-pro-native',
        customAccent: null,
        blueprintId: 'mobile-bottom-dock',
        patternIds: ['liquid-glass-control-layer', 'apple-carousel-progress-pill', 'sliding-segmented-control'],
        soundIds: ['micro-click', 'soft-toggle-pop'],
        foundationIds: ['apple-hig-liquid-glass'],
        websiteIds: ['apple-dot-com'],
        promptIds: ['asd-ste100-plain-technical-english'],
      }));
    } else if (preset === 'warm-editorial') {
      setBrandBag((prev) => ({
        ...prev,
        projectName: nextName(prev.projectName, 'Editorial Press'),
        targetPlatform: 'web',
        colorMode: 'light',
        styleKitId: 'stripe-editorial',
        fontPairingId: 'newsreader-inter',
        customAccent: null,
        blueprintId: 'editorial-reader',
        patternIds: ['scroll-text-highlight-reveal', 'pretty-wrap-and-ste-copy'],
        soundIds: [],
        foundationIds: ['typography-spacing-zindex'],
        websiteIds: ['stripe-press'],
        promptIds: ['three-step-unslop-workflow'],
      }));
    } else if (preset === 'dark-devtool') {
      setBrandBag((prev) => ({
        ...prev,
        projectName: nextName(prev.projectName, 'Obsidian Console'),
        targetPlatform: 'desktop',
        colorMode: 'dark',
        styleKitId: 'linear-obsidian',
        fontPairingId: 'inter-jetbrains',
        customAccent: null,
        blueprintId: 'split-pane-ide',
        patternIds: ['command-menu', 'border-tracking-grid', 'vim-master-detail-list'],
        soundIds: ['micro-click'],
        foundationIds: ['oklch-color-dark-mode'],
        websiteIds: ['linear'],
        promptIds: ['twenty-point-ux-audit'],
      }));
    } else if (preset === 'swiss-minimal') {
      setBrandBag((prev) => ({
        ...prev,
        projectName: nextName(prev.projectName, 'Braun System'),
        targetPlatform: 'web',
        colorMode: 'light',
        styleKitId: 'swiss-braun',
        fontPairingId: 'helvetica-ibm-mono',
        customAccent: null,
        blueprintId: 'source-list-workspace',
        patternIds: ['tabular-numbers', 'alignment-line-reduction', 'concentric-border-radii'],
        soundIds: ['detent-dial-tick'],
        foundationIds: ['production-css-baseline', 'vercel-web-interface-guidelines'],
        websiteIds: ['teenage-engineering', 'us-graphics'],
        promptIds: ['design-md-brief-gate'],
      }));
    } else if (preset === 'playful-consumer') {
      setBrandBag((prev) => ({
        ...prev,
        projectName: nextName(prev.projectName, 'Bento Consumer'),
        targetPlatform: 'cross-platform',
        colorMode: 'both',
        styleKitId: 'expressive-consumer',
        fontPairingId: 'sf-pro-rounded',
        customAccent: null,
        blueprintId: 'full-viewport-bento-hero',
        patternIds: ['overshoot-toggle', 'ease-out-resize', 'physics-drag-and-drop'],
        soundIds: ['soft-toggle-pop', 'confirm-chime'],
        foundationIds: ['motion-vocabulary-and-sync-rules'],
        websiteIds: ['family-co', 'amie-so'],
        promptIds: ['mobile-native-feel-pass'],
      }));
    } else {
      setBrandBag((prev) => ({
        ...prev,
        projectName: nextName(prev.projectName, 'Atelier Maison'),
        targetPlatform: 'web',
        colorMode: 'light',
        styleKitId: 'luxury-maison',
        fontPairingId: 'cormorant-instrument',
        customAccent: null,
        blueprintId: 'editorial-reader',
        patternIds: ['optical-cap-height-trim', 'depth-layered-hero-type', 'eased-scrim-gradient'],
        soundIds: [],
        foundationIds: ['accent-color-and-non-ai-typography'],
        websiteIds: ['stripe-press', 'apple-dot-com'],
        promptIds: ['one-feeling-master-prompt'],
      }));
    }
    if (hadItems) {
      pushToast(`Switched to ${labels[preset]}`, () => setBrandBag(snapshot));
    }
  };

  const packPatternSet = useMemo(() => new Set(brandBag.patternIds), [brandBag.patternIds]);
  const packFoundationSet = useMemo(() => new Set(brandBag.foundationIds), [brandBag.foundationIds]);
  const packPromptSet = useMemo(() => new Set(brandBag.promptIds), [brandBag.promptIds]);
  const packSoundSet = useMemo(() => new Set(brandBag.soundIds), [brandBag.soundIds]);
  const packWebsiteSet = useMemo(() => new Set(brandBag.websiteIds), [brandBag.websiteIds]);

  const toggleFoundationPack = (id: string) => toggleBrandMulti('foundationIds', id);
  const togglePatternPack = (id: string) => toggleBrandMulti('patternIds', id);
  const togglePromptPack = (id: string) => toggleBrandMulti('promptIds', id);

  const toggleTheme = () => {
    const root = document.documentElement;
    const next = !dark;
    root.classList.add('theme-switching');
    root.classList.toggle('dark', next);
    setDark(next);
    playSiteSound('soft-toggle-pop', { volume: 0.3, variant: next ? 'off' : 'on' });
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

  const [scrollProgress, setScrollProgress] = useState(0);
  const [showTopBtn, setShowTopBtn] = useState(false);
  useEffect(() => {
    let rafId = 0;
    const update = () => {
      rafId = 0;
      const y = window.scrollY;
      setShowTopBtn(y > 900);
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(max > 0 ? Math.min(1, Math.max(0, y / max)) : 0);
    };
    const onScroll = () => {
      if (rafId !== 0) return;
      rafId = window.requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (rafId !== 0) window.cancelAnimationFrame(rafId);
    };
  }, [section]);

  const activeCategoryMeta = catTab !== 'all' ? CATEGORIES.find((c) => c.id === catTab) : null;
  const activeUseCaseMeta = useCase !== 'all' ? USE_CASES.find((u) => u.id === useCase) : null;
  const resolvedBrandBag = useMemo<ResolvedBrandBag>(() => {
    return {
      state: brandBag,
      styleKit: STYLE_KITS.find((s) => s.id === brandBag.styleKitId) ?? null,
      fontPairing: FONT_PAIRINGS.find((f) => f.id === brandBag.fontPairingId) ?? null,
      blueprint: LAYOUT_BLUEPRINTS.find((b) => b.id === brandBag.blueprintId) ?? null,
      patterns: CATALOG.filter((p) => brandBag.patternIds.includes(p.id)),
      sounds: SOUND_LIBRARY.filter((s) => brandBag.soundIds.includes(s.id)),
      foundations: FOUNDATION_CHAPTERS.filter((f) => brandBag.foundationIds.includes(f.id)),
      websites: WEBSITES_LIBRARY.filter((w) => brandBag.websiteIds.includes(w.id)),
      prompts: PROMPT_LIBRARY.filter((pr) => brandBag.promptIds.includes(pr.id)),
    };
  }, [brandBag]);

  const siteTintStyle = useMemo(() => {
    if (!brandBag.previewTintOnSite) return undefined;
    return computeBrandTintVars(resolvedBrandBag.styleKit, brandBag.customAccent, dark);
  }, [brandBag.previewTintOnSite, brandBag.customAccent, resolvedBrandBag.styleKit, dark]);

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
  const totalPack = countBrandBagItems(brandBag);

  const jumpToPatternCard = (item: CatalogItem) => {
    resetAllFilters();
    navigateSection('patterns', !inWorkspace);
    setFocusedPatternId(null);
    window.setTimeout(() => {
      setFocusedPatternId(item.id);
      const scrollEl = () => {
        const el = document.getElementById(`pattern-${item.id}`);
        if (!el) return;
        window.scrollTo({ top: Math.max(0, el.getBoundingClientRect().top + window.scrollY - 96), behavior: 'smooth' });
      };
      window.requestAnimationFrame(() => window.requestAnimationFrame(scrollEl));
      window.setTimeout(scrollEl, 220);
      window.setTimeout(() => setFocusedPatternId((curr) => (curr === item.id ? null : curr)), 1600);
    }, 0);
  };

  const streamHeading = activeCategoryMeta && activeUseCaseMeta
    ? `${activeCategoryMeta.title} · ${activeUseCaseMeta.label}`
    : activeCategoryMeta
    ? activeCategoryMeta.title
    : activeUseCaseMeta
    ? `Building a ${activeUseCaseMeta.label}`
    : 'All patterns';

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
    if (id !== 'dictionary') setFocusedDictId(null);
    if (id !== 'sound') setFocusedSoundId(null);
    if (id !== 'styles') {
      setFocusedStyleId(null);
      setFocusedFontId(null);
    }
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
              onClick={() => setCmdOpen(true)}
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
          totalPack={totalPack}
          soundEnabled={soundEnabled}
          dark={dark}
          themeGlyph={ThemeGlyph}
          onOpenCheckout={() => setCheckoutOpen(true)}
          onOpenSearch={() => setCmdOpen(true)}
          onToggleSound={toggleSound}
          onToggleTheme={toggleTheme}
        />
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
          className="relative flex-1 max-w-[356px] flex items-center justify-between px-1 py-1 rounded-full glass-chrome shadow-[var(--shadow-elevated)]"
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
          onClick={() => setCmdOpen(true)}
          aria-label="Search library"
          className="w-10 h-10 rounded-full shrink-0 glass-chrome shadow-[var(--shadow-elevated)] flex items-center justify-center text-[var(--ink)] active:scale-95 transition-transform cursor-pointer"
        >
          <Search className="w-4 h-4" />
        </button>
      </div>

      <main className="relative z-10 flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8">
        {/* Full-Viewport 7-Card Zero-Orphan Studio Hero */}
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
                onClick={() => {
                  resetAllFilters();
                  navigateSection('patterns', true);
                }}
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
                      {CATALOG.length}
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
                onClick={() => navigateSection('dictionary', true)}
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
                      {DICTIONARY_ENTRIES.length}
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
                onClick={() => navigateSection('sound', true)}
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
                      {SOUND_LIBRARY.length}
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
                onClick={() => navigateSection('styles', true)}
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
                      {STYLE_KITS.length}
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
                onClick={() => navigateSection('guidelines', true)}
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
                      {FOUNDATION_CHAPTERS.length}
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
                onClick={() => navigateSection('prompts', true)}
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
                      {PROMPT_LIBRARY.length}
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
                onClick={() => navigateSection('explore', true)}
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
                      {WEBSITES_LIBRARY.length + ECOSYSTEM_RESOURCES.length}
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
          {section === 'dictionary' && (
            <DictionaryView
              entries={DICTIONARY_ENTRIES}
              focusedTermId={focusedDictId}
              onOpenPattern={(id) => {
                const match = CATALOG.find((item) => item.id === id);
                if (match) setSelected(match);
              }}
              onOpenFoundation={(id) => {
                navigateSection('guidelines', !inWorkspace);
                setFocusedFoundationId(null);
                window.setTimeout(() => setFocusedFoundationId(id), 0);
              }}
            />
          )}

          {section === 'sound' && (
            <SoundView
              sounds={SOUND_LIBRARY}
              focusedSoundId={focusedSoundId}
              selectedSoundIds={packSoundSet}
              onToggleBrandSound={(id) => toggleBrandMulti('soundIds', id)}
            />
          )}

          {section === 'styles' && (
            <StylesView
              styleKits={STYLE_KITS}
              fontPairings={FONT_PAIRINGS}
              blueprints={LAYOUT_BLUEPRINTS}
              initialSubView={stylesSub}
              onSubViewChange={setStylesSub}
              focusedStyleId={focusedStyleId}
              focusedFontId={focusedFontId}
              selectedStyleKitId={brandBag.styleKitId}
              selectedFontId={brandBag.fontPairingId}
              selectedBlueprintId={brandBag.blueprintId}
              savedAccent={brandBag.customAccent}
              onSelectStyleKit={(id) => selectBrandSingle('styleKitId', id)}
              onSelectFont={(id) => selectBrandSingle('fontPairingId', id)}
              onSelectBlueprint={(id) => selectBrandSingle('blueprintId', id)}
              onSaveAccent={saveBrandAccent}
            />
          )}

          {section === 'guidelines' && (
            <FoundationsView
              chapters={FOUNDATION_CHAPTERS}
              selectedFoundationIds={packFoundationSet}
              onTogglePack={toggleFoundationPack}
              focusedFoundationId={focusedFoundationId}
            />
          )}

          {section === 'prompts' && (
            <PromptLibraryView
              prompts={PROMPT_LIBRARY}
              selectedPromptIds={packPromptSet}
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
              selectedWebsiteIds={packWebsiteSet}
              onToggleBrandWebsite={(id) => toggleBrandMulti('websiteIds', id)}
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
                className="hidden lg:block sticky top-[76px] max-h-[calc(100dvh-96px)] overflow-y-auto demo-no-scrollbar pr-1 pb-10 space-y-6"
              >
                <ClearableSearchInput
                  value={query}
                  onChange={setQuery}
                  placeholder="Filter name, app, tag…"
                  ariaLabel="Filter patterns"
                  className="h-8 px-2.5 rounded-[9px]"
                  inputClassName="text-[13px]"
                />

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
                  <ClearableSearchInput
                    value={query}
                    onChange={setQuery}
                    placeholder="Filter name, app, tag…"
                    ariaLabel="Filter patterns"
                    className="h-10 flex-1"
                  />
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

                      {hasActiveFilters && (
                        <div className="pt-1">
                          <button
                            type="button"
                            onClick={resetAllFilters}
                            className="h-8 px-3.5 rounded-full bg-[var(--surface-subtle)] hover:bg-[var(--surface-hover)] text-[12px] font-medium text-[var(--ink-muted)] hover:text-[var(--ink)] transition-colors cursor-pointer"
                          >
                            Clear filters
                          </button>
                        </div>
                      )}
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
                <div className="pb-5 mb-7 border-b border-[var(--ring)] flex flex-col gap-3.5">
                  <div className="flex flex-wrap items-baseline gap-2.5">
                    <h2 className="font-display text-[22px] sm:text-[26px] font-semibold tracking-[-0.025em] leading-tight text-[var(--ink)]">
                      {streamHeading}
                    </h2>
                    <span className="text-[13px] text-[var(--ink-subtle)] tabular-nums">
                      {hasActiveFilters ? `${filtered.length} of ${CATALOG.length}` : CATALOG.length}
                    </span>
                  </div>

                  {/* Inline desktop filter dropdowns */}
                  <div className="hidden lg:flex flex-wrap items-center gap-2">
                    <select
                      aria-label="Filter by use case"
                      value={useCase}
                      onChange={(e) => {
                        setUseCase(e.target.value as 'all' | UseCaseId);
                        setCatTab('all');
                      }}
                      className={`h-8 pl-3 pr-7 rounded-full text-[12px] font-medium outline-none focus:ring-2 focus:ring-[var(--accent)]/40 cursor-pointer transition-colors ${
                        useCase !== 'all'
                          ? 'bg-[var(--accent-soft)] text-[var(--accent-text)] shadow-[inset_0_0_0_1px_var(--accent)]'
                          : 'bg-[var(--surface-subtle)] hover:bg-[var(--surface-hover)] text-[var(--ink)]'
                      }`}
                    >
                      <option value="all">Use case: All</option>
                      {USE_CASES.map((uc) => (
                        <option key={uc.id} value={uc.id}>
                          Use case: {uc.label}
                        </option>
                      ))}
                    </select>

                    <select
                      aria-label="Filter by platform"
                      value={platform}
                      onChange={(e) => setPlatform(e.target.value as 'all' | Platform)}
                      className={`h-8 pl-3 pr-7 rounded-full text-[12px] font-medium outline-none focus:ring-2 focus:ring-[var(--accent)]/40 cursor-pointer transition-colors ${
                        platform !== 'all'
                          ? 'bg-[var(--accent-soft)] text-[var(--accent-text)] shadow-[inset_0_0_0_1px_var(--accent)]'
                          : 'bg-[var(--surface-subtle)] hover:bg-[var(--surface-hover)] text-[var(--ink)]'
                      }`}
                    >
                      <option value="all">Platform: All</option>
                      {PLATFORMS.map((p) => (
                        <option key={p.id} value={p.id}>
                          Platform: {p.label}
                        </option>
                      ))}
                    </select>

                    <select
                      aria-label="Filter by topic"
                      value={topicFilter}
                      onChange={(e) => setTopicFilter(e.target.value as 'all' | QuickTopicId)}
                      className={`h-8 pl-3 pr-7 rounded-full text-[12px] font-medium outline-none focus:ring-2 focus:ring-[var(--accent)]/40 cursor-pointer transition-colors ${
                        topicFilter !== 'all'
                          ? 'bg-[var(--accent-soft)] text-[var(--accent-text)] shadow-[inset_0_0_0_1px_var(--accent)]'
                          : 'bg-[var(--surface-subtle)] hover:bg-[var(--surface-hover)] text-[var(--ink)]'
                      }`}
                    >
                      <option value="all">Topic: All</option>
                      {PATTERN_QUICK_TOPICS.map((t) => (
                        <option key={t.id} value={t.id}>
                          Topic: {t.label}
                        </option>
                      ))}
                    </select>

                    <select
                      aria-label="Filter by render mode"
                      value={renderModeFilter}
                      onChange={(e) => setRenderModeFilter(e.target.value as RenderFilter)}
                      className={`h-8 pl-3 pr-7 rounded-full text-[12px] font-medium outline-none focus:ring-2 focus:ring-[var(--accent)]/40 cursor-pointer transition-colors ${
                        renderModeFilter !== 'all'
                          ? 'bg-[var(--accent-soft)] text-[var(--accent-text)] shadow-[inset_0_0_0_1px_var(--accent)]'
                          : 'bg-[var(--surface-subtle)] hover:bg-[var(--surface-hover)] text-[var(--ink)]'
                      }`}
                    >
                      <option value="all">Render: All</option>
                      <option value="css">Render: CSS</option>
                      <option value="canvas">Render: Canvas</option>
                    </select>

                    {!query.trim() && (
                      <select
                        aria-label="Sort patterns"
                        value={sortMode}
                        onChange={(e) => setSortMode(e.target.value as SortMode)}
                        className={`h-8 pl-3 pr-7 rounded-full text-[12px] font-medium outline-none focus:ring-2 focus:ring-[var(--accent)]/40 cursor-pointer transition-colors ${
                          sortMode !== 'default'
                            ? 'bg-[var(--accent-soft)] text-[var(--accent-text)] shadow-[inset_0_0_0_1px_var(--accent)]'
                            : 'bg-[var(--surface-subtle)] hover:bg-[var(--surface-hover)] text-[var(--ink)]'
                        }`}
                      >
                        <option value="default">Sort: Curated</option>
                        <option value="az">Sort: A–Z</option>
                      </select>
                    )}

                    {hasActiveFilters && (
                      <button
                        type="button"
                        onClick={resetAllFilters}
                        className="h-8 px-3 rounded-full bg-[var(--surface-subtle)] hover:bg-[var(--surface-hover)] text-[12px] font-medium text-[var(--ink-muted)] hover:text-[var(--ink)] transition-colors cursor-pointer whitespace-nowrap"
                      >
                        Clear
                      </button>
                    )}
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
                      Clear filters
                    </button>
                  </div>
                ) : (
                  <div className="grid sm:grid-cols-2 gap-x-7 gap-y-10">
                    {filtered.map((item) => (
                      <PatternCard
                        key={item.id}
                        item={item}
                        inPack={packPatternSet.has(item.id)}
                        onTogglePack={togglePatternPack}
                        onOpenDetail={setSelected}
                        matchHint={matchHintById[item.id] ?? null}
                        highlighted={focusedPatternId === item.id}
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
            totalPack > 0 ? 'bottom-20' : 'bottom-5'
          }`}
        >
          <ArrowUp className="w-3.5 h-3.5 text-[var(--ink-muted)]" />
          <span>Overview</span>
        </button>
      )}

      <PromptPackBar
        resolved={resolvedBrandBag}
        onOpenCheckout={() => setCheckoutOpen(true)}
        onCopySound={() => playSiteSound('confirm-chime', { volume: 0.22 })}
        aboveMobileDock={inWorkspace}
      />

      <BrandCheckoutDrawer
        open={checkoutOpen}
        resolved={resolvedBrandBag}
        onClose={() => setCheckoutOpen(false)}
        onUpdateMeta={(patch) => setBrandBag((prev) => ({ ...prev, ...patch }))}
        onClearSlot={clearBrandSlot}
        onRemoveItem={(kind, id) => toggleBrandMulti(kind, id, true)}
        onClearAll={() => {
          const snapshot = brandBag;
          setBrandBag(EMPTY_BRAND_BAG);
          playSiteSound('swipe-archive-whoosh', { volume: 0.26 });
          pushToast('Brand bag cleared', () => setBrandBag(snapshot));
        }}
        onApplyPreset={applyBrandPreset}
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

      <DetailDrawer
        item={selected}
        inPack={selected ? packPatternSet.has(selected.id) : false}
        onTogglePack={togglePatternPack}
        onClose={() => setSelected(null)}
      />

      <UndoToast toasts={toasts} onDismiss={dismissToast} />

      <CommandMenuModal
        open={cmdOpen}
        items={CATALOG}
        dictionary={DICTIONARY_ENTRIES}
        sounds={SOUND_LIBRARY}
        styleKits={STYLE_KITS}
        fonts={FONT_PAIRINGS}
        foundations={FOUNDATION_CHAPTERS}
        prompts={PROMPT_LIBRARY}
        websites={WEBSITES_LIBRARY}
        ecosystem={ECOSYSTEM_RESOURCES}
        brandBag={brandBag}
        onClose={() => setCmdOpen(false)}
        onJumpToPattern={jumpToPatternCard}
        onInspectPattern={(item) => setSelected(item)}
        onSelectDictionary={(d) => {
          navigateSection('dictionary', !inWorkspace);
          setFocusedDictId(null);
          window.setTimeout(() => setFocusedDictId(d.id), 0);
        }}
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
        onSelectFont={(font) => {
          setStylesSub('fonts');
          navigateSection('styles', !inWorkspace);
          setFocusedFontId(null);
          window.setTimeout(() => setFocusedFontId(font.id), 0);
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
        onToggleBrandPattern={(id) => toggleBrandMulti('patternIds', id)}
        onToggleBrandSound={(id) => toggleBrandMulti('soundIds', id)}
        onSelectBrandStyle={(id) => selectBrandSingle('styleKitId', id)}
        onSelectBrandFont={(id) => selectBrandSingle('fontPairingId', id)}
        onToggleBrandFoundation={(id) => toggleBrandMulti('foundationIds', id)}
        onToggleBrandPrompt={(id) => toggleBrandMulti('promptIds', id)}
        onToggleBrandWebsite={(id) => toggleBrandMulti('websiteIds', id)}
      />
    </div>
  );
}

export default App;
