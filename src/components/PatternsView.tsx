import { useEffect, useMemo, useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { CATALOG, CATALOG_MAP } from '../data/catalog';
import { CATEGORIES, PLATFORMS, USE_CASES } from '../data/categories';
import { STARTER_IDS } from '../data/featured';
import { USE_CASE_CURATED_IDS } from '../data/patternEnrichment';
import type { CatalogItem, CategoryId, Platform, UseCaseId } from '../types/catalog';
import { PATTERN_QUICK_TOPICS, matchesQuickTopic, rankPatterns, type QuickTopicId } from '../utils/smartSearch';
import { ClearableSearchInput } from './ClearableSearchInput';
import { PatternCard } from './PatternCard';
import { UnslopBanner } from './UnslopBanner';

export type RenderFilter = 'all' | 'css' | 'canvas';
export type SortMode = 'default' | 'az';

interface PatternsViewProps {
  catTab: 'all' | CategoryId;
  setCatTab: (next: 'all' | CategoryId) => void;
  useCase: 'all' | UseCaseId;
  setUseCase: (next: 'all' | UseCaseId) => void;
  platform: 'all' | Platform;
  setPlatform: (next: 'all' | Platform) => void;
  renderModeFilter: RenderFilter;
  setRenderModeFilter: (next: RenderFilter) => void;
  topicFilter: 'all' | QuickTopicId;
  setTopicFilter: (next: 'all' | QuickTopicId) => void;
  sortMode: SortMode;
  setSortMode: (next: SortMode) => void;
  query: string;
  setQuery: (next: string) => void;
  hasActiveFilters: boolean;
  resetAllFilters: () => void;
  packPatternSet: Set<string>;
  togglePatternPack: (id: string) => void;
  onOpenDetail: (item: CatalogItem) => void;
  focusedPatternId: string | null;
  onFocusHandled: (id: string) => void;
}

function formatPatternHint(matchedIn: string | null, matchedVia: 'exact' | 'synonym' | 'fuzzy' | null): string | null {
  if (matchedIn && matchedVia === 'synonym') return `Matched in ${matchedIn} · synonym`;
  if (matchedIn && matchedVia === 'fuzzy') return `Matched in ${matchedIn} · fuzzy`;
  if (matchedIn) return `Matched in ${matchedIn}`;
  if (matchedVia === 'synonym') return 'Synonym match';
  if (matchedVia === 'fuzzy') return 'Fuzzy match';
  return null;
}

export function PatternsView({
  catTab,
  setCatTab,
  useCase,
  setUseCase,
  platform,
  setPlatform,
  renderModeFilter,
  setRenderModeFilter,
  topicFilter,
  setTopicFilter,
  sortMode,
  setSortMode,
  query,
  setQuery,
  hasActiveFilters,
  resetAllFilters,
  packPatternSet,
  togglePatternPack,
  onOpenDetail,
  focusedPatternId,
  onFocusHandled,
}: PatternsViewProps) {
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  // Scroll to a card picked in search. Runs here so it also works when this tab is still loading.
  useEffect(() => {
    if (!focusedPatternId) return;
    const scrollToCard = () => {
      const el = document.getElementById(`pattern-${focusedPatternId}`);
      if (!el) return;
      window.scrollTo({ top: Math.max(0, el.getBoundingClientRect().top + window.scrollY - 96), behavior: 'smooth' });
    };
    let raf = window.requestAnimationFrame(() => {
      raf = window.requestAnimationFrame(scrollToCard);
    });
    const settle = window.setTimeout(scrollToCard, 220);
    const clear = window.setTimeout(() => onFocusHandled(focusedPatternId), 1600);
    return () => {
      window.cancelAnimationFrame(raf);
      window.clearTimeout(settle);
      window.clearTimeout(clear);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [focusedPatternId]);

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

  // The unfiltered gallery opens with a short list of picks. Any filter, search, or A-Z sort shows one list.
  const groups = useMemo((): { id: string; title?: string; note?: string; items: CatalogItem[] }[] => {
    if (hasActiveFilters || query.trim() || sortMode !== 'default') return [{ id: 'results', items: filtered }];
    const starters = new Set(STARTER_IDS);
    return [
      {
        id: 'start',
        title: 'Start here',
        note: `${STARTER_IDS.length} details that improve almost any product.`,
        items: STARTER_IDS.map((id) => CATALOG_MAP[id]),
      },
      { id: 'rest', title: 'Everything else', items: filtered.filter((item) => !starters.has(item.id)) },
    ];
  }, [filtered, hasActiveFilters, query, sortMode]);

  const scopedCategoryCounts = useMemo(() => {
    const byCat: Record<string, number> = {};
    for (const item of scopedByUseCaseAndQuery) {
      byCat[item.category] = (byCat[item.category] ?? 0) + 1;
    }
    return byCat;
  }, [scopedByUseCaseAndQuery]);

  const activeCategoryMeta = catTab !== 'all' ? CATEGORIES.find((c) => c.id === catTab) : null;
  const activeUseCaseMeta = useCase !== 'all' ? USE_CASES.find((u) => u.id === useCase) : null;
  const mobileActiveFilterCount =
    (useCase !== 'all' ? 1 : 0) +
    (platform !== 'all' ? 1 : 0) +
    (renderModeFilter !== 'all' ? 1 : 0) +
    (topicFilter !== 'all' ? 1 : 0);
  const streamHeading = activeCategoryMeta && activeUseCaseMeta
    ? `${activeCategoryMeta.title} · ${activeUseCaseMeta.label}`
    : activeCategoryMeta
    ? activeCategoryMeta.title
    : activeUseCaseMeta
    ? `Building a ${activeUseCaseMeta.label}`
    : 'All patterns';

  return (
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
      <div className="lg:hidden mb-5 space-y-3">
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

        <div className="overflow-x-auto demo-no-scrollbar flex items-center gap-1.5 -mx-4 px-4 sm:-mx-6 sm:px-6">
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
        <div className="mb-5 lg:mb-7 flex flex-col gap-3.5">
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
              className="mt-2 px-4 py-1.5 rounded-full bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-[var(--on-accent)] text-xs font-medium cursor-pointer"
            >
              Clear filters
            </button>
          </div>
        ) : (
          <div className="space-y-12">
            {groups.map(({ id, title, note, items }) => (
              <section key={id} aria-labelledby={title ? `patterns-${id}` : undefined}>
                {title && (
                  <div className="mb-4">
                    <h3
                      id={`patterns-${id}`}
                      className="font-display text-[17px] font-semibold tracking-[-0.018em] text-[var(--ink)]"
                    >
                      {title}
                    </h3>
                    {note && <p className="mt-0.5 text-[13px] text-[var(--ink-muted)]">{note}</p>}
                  </div>
                )}
                <div className="grid min-[600px]:grid-cols-2 gap-x-5 lg:gap-x-7 gap-y-8 lg:gap-y-10">
                  {items.map((item) => (
                    <PatternCard
                      key={item.id}
                      item={item}
                      inPack={packPatternSet.has(item.id)}
                      onTogglePack={togglePatternPack}
                      onOpenDetail={onOpenDetail}
                      matchHint={matchHintById[item.id] ?? null}
                      highlighted={focusedPatternId === item.id}
                    />
                  ))}
                </div>
              </section>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
