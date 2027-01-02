import { useMemo, useState } from 'react';
import { ExternalLink } from 'lucide-react';
import { ECOSYSTEM_CATEGORIES, PLATFORMS } from '../data/categories';
import type { EcosystemCategoryId, EcosystemResource, Platform } from '../types/catalog';
import { rankEcosystem } from '../utils/smartSearch';
import { useCopy } from '../hooks/useCopy';
import { useFocusedEntry } from '../hooks/useFocusedEntry';
import { CategoryStrip } from './CategoryFilter';
import { ClearableSearchInput } from './ClearableSearchInput';
import { CopyStatus } from './CopyButton';
import { EmptyResults } from './EmptyResults';
import { ViewHeader } from './ViewHeader';

interface EcosystemViewProps {
  resources: EcosystemResource[];
  focusedEcosystemId?: string | null;
}

export function EcosystemView({ resources, focusedEcosystemId }: EcosystemViewProps) {
  const [cat, setCat] = useState<'all' | EcosystemCategoryId>('all');
  const [platform, setPlatform] = useState<'all' | Platform>('all');
  const [query, setQuery] = useState('');
  const { copiedKey, copy } = useCopy();
  const clearFilters = () => {
    setCat('all');
    setPlatform('all');
    setQuery('');
  };
  const highlightedId = useFocusedEntry(focusedEcosystemId, 'eco-', clearFilters);

  const filtered = useMemo(() => {
    const scoped = resources.filter((r) => {
      if (cat !== 'all' && r.category !== cat) return false;
      if (platform !== 'all' && !r.platforms.includes(platform)) return false;
      return true;
    });
    return rankEcosystem(scoped, query).map((m) => m.item);
  }, [resources, cat, platform, query]);

  return (
    <div className="space-y-6">
      <ViewHeader
        title="Tools"
        subtitle="Libraries, skills, and official HIGs."
        count={{
          shown: filtered.length,
          total: resources.length,
          filtered: cat !== 'all' || platform !== 'all' || query.trim() !== '',
        }}
      >
        <div className="flex items-center gap-2 w-full sm:w-auto shrink-0">
          <select
            aria-label="Filter tools by platform"
            value={platform}
            onChange={(e) => setPlatform(e.target.value as 'all' | Platform)}
            className={`h-9 px-3 rounded-[10px] text-[12.5px] font-medium outline-none focus:ring-2 focus:ring-[var(--accent)]/40 cursor-pointer shrink-0 transition-colors ${
              platform !== 'all'
                ? 'bg-[var(--accent-soft)] text-[var(--accent-text)] shadow-[inset_0_0_0_1px_var(--accent)]'
                : 'bg-[var(--surface-subtle)] hover:bg-[var(--surface-hover)] text-[var(--ink)]'
            }`}
          >
            <option value="all">All platforms</option>
            {PLATFORMS.map((p) => (
              <option key={p.id} value={p.id}>
                {p.label}
              </option>
            ))}
          </select>

          <ClearableSearchInput
            value={query}
            onChange={setQuery}
            placeholder="Search tools or HIGs…"
            ariaLabel="Search ecosystem"
            className="h-9 flex-1 sm:w-56"
          />
        </div>
      </ViewHeader>

      <CategoryStrip categories={ECOSYSTEM_CATEGORIES} entries={resources} value={cat} onChange={setCat} />

      {filtered.length === 0 ? (
        <EmptyResults
          title="No matching tools"
          hint="Clear your search, platform, or category filter."
          onClear={clearFilters}
        />
      ) : (
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 min-[1700px]:grid-cols-4 gap-x-8 gap-y-8 pt-1">
        {filtered.map((r) => (
          <article
            key={r.id}
            id={`eco-${r.id}`}
            className={`border-t border-[var(--ring)] pt-4 flex flex-col gap-2.5 rounded-lg ${
              highlightedId === r.id ? 'focus-highlight' : ''
            }`}
          >
            <div className="space-y-1">
              <div className="flex items-start justify-between gap-2">
                <h3 className="font-display text-[15px] font-semibold tracking-[-0.015em] text-[var(--ink)]">
                  {r.name}
                </h3>
                <span className="font-mono text-[10.5px] text-[var(--ink-subtle)] shrink-0 mt-0.5">
                  {r.pricing}
                </span>
              </div>
              <p className="text-[13px] leading-[1.55] text-[var(--ink-muted)] text-pretty">
                {r.summary}
              </p>
            </div>

            <div className="space-y-1 text-[12px] leading-[1.5] text-[var(--ink-muted)] flex-1">
              <div>
                <strong className="text-[var(--ink)] font-medium">Best for:</strong> {r.bestFor}
              </div>
              <div>
                <strong className="text-[var(--ink)] font-medium">With agents:</strong> {r.agentUsage}
              </div>
            </div>

            <div className="pt-1 flex items-center justify-between gap-2">
              <span className="font-mono text-[10.5px] text-[var(--ink-subtle)] lowercase">
                {r.platforms.join(' · ')}
              </span>
              <div className="flex items-center gap-1 shrink-0">
                <button
                  type="button"
                  onClick={() => copy(r.installOrRef, r.id)}
                  title={r.installOrRef}
                  className="h-7 px-2 rounded-md hover:bg-[var(--surface-hover)] text-[11px] font-medium text-[var(--ink-muted)] hover:text-[var(--ink)] inline-flex items-center gap-1 active:scale-[0.96] transition-[background-color,color,transform] duration-150 cursor-pointer"
                >
                  <CopyStatus copied={copiedKey === r.id} label="Copy ref" iconSize="w-3 h-3" />
                </button>
                <a
                  href={r.url}
                  target="_blank"
                  rel="noreferrer"
                  className="h-7 px-2 rounded-md hover:bg-[var(--surface-hover)] text-[11px] font-medium text-[var(--accent-text)] inline-flex items-center gap-1 transition-colors"
                >
                  Visit
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            </div>
          </article>
        ))}
      </div>
      )}
    </div>
  );
}
