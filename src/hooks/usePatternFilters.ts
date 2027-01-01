import { useState } from 'react';
import type { RenderFilter, SortMode } from '../components/PatternsView';
import { CATEGORIES, PLATFORMS, USE_CASES } from '../data/categories';
import type { CategoryId, Platform, UseCaseId } from '../types/catalog';
import { PATTERN_QUICK_TOPICS, type QuickTopicId } from '../utils/smartSearch';

export interface PatternFilters {
  catTab: 'all' | CategoryId;
  useCase: 'all' | UseCaseId;
  platform: 'all' | Platform;
  renderModeFilter: RenderFilter;
  topicFilter: 'all' | QuickTopicId;
  sortMode: SortMode;
  query: string;
}

const NO_FILTERS: PatternFilters = {
  catTab: 'all',
  useCase: 'all',
  platform: 'all',
  renderModeFilter: 'all',
  topicFilter: 'all',
  sortMode: 'default',
  query: '',
};

/** Query string key for each filter. Shared links depend on these names. */
const PARAM: Record<keyof PatternFilters, string> = {
  catTab: 'cat',
  useCase: 'use',
  platform: 'platform',
  renderModeFilter: 'render',
  topicFilter: 'topic',
  sortMode: 'sort',
  query: 'q',
};

const KEYS = Object.keys(PARAM) as (keyof PatternFilters)[];

const VALID: Partial<Record<keyof PatternFilters, readonly string[]>> = {
  catTab: CATEGORIES.map((c) => c.id),
  useCase: USE_CASES.map((u) => u.id),
  platform: PLATFORMS.map((p) => p.id),
  renderModeFilter: ['css', 'canvas'],
  topicFilter: PATTERN_QUICK_TOPICS.map((t) => t.id),
  sortMode: ['az'],
};

function readFilters(): PatternFilters {
  const params = new URLSearchParams(window.location.search);
  const found = KEYS.flatMap((key) => {
    const raw = params.get(PARAM[key]);
    return raw && (VALID[key]?.includes(raw) ?? true) ? [[key, raw]] : [];
  });
  return { ...NO_FILTERS, ...Object.fromEntries(found) };
}

/** Write the filters that differ from their defaults to a query string, and remove the others. */
export function writeFilterParams(filters: PatternFilters, params: URLSearchParams) {
  for (const key of KEYS) {
    const value = filters[key].trim();
    if (value !== NO_FILTERS[key]) params.set(PARAM[key], value);
    else params.delete(PARAM[key]);
  }
}

export function usePatternFilters() {
  const [filters, setFilters] = useState(readFilters);
  const setter =
    <K extends keyof PatternFilters>(key: K) =>
    (value: PatternFilters[K]) =>
      setFilters((prev) => ({ ...prev, [key]: value }));

  return {
    filters,
    resetAllFilters: () => setFilters(NO_FILTERS),
    /** Take the filters from the address bar again, after Back or Forward. */
    restoreFilters: () => setFilters(readFilters()),
    hasActiveFilters: KEYS.some((key) => filters[key].trim() !== NO_FILTERS[key]),
    setters: {
      setCatTab: setter('catTab'),
      setUseCase: setter('useCase'),
      setPlatform: setter('platform'),
      setRenderModeFilter: setter('renderModeFilter'),
      setTopicFilter: setter('topicFilter'),
      setSortMode: setter('sortMode'),
      setQuery: setter('query'),
    },
  };
}
