import { useMemo, useState } from 'react';
import { ArrowUpRight, Check, Plus } from 'lucide-react';
import { industryPrompt } from '../brand/industry';
import { INDUSTRY_SECTORS } from '../data/industries';
import { useCopy } from '../hooks/useCopy';
import { useFocusedEntry } from '../hooks/useFocusedEntry';
import { useNearViewport } from '../hooks/useNearViewport';
import { IndustryPreview } from '../industries/IndustryPreview';
import type { Industry, IndustrySectorId } from '../types/catalog';
import { rankIndustries } from '../utils/smartSearch';
import { CategoryGroup } from './CategoryFilter';
import { ClearableSearchInput } from './ClearableSearchInput';
import { SolidCopyButton } from './CopyButton';
import { EmptyResults } from './EmptyResults';
import { ViewHeader } from './ViewHeader';

interface IndustriesViewProps {
  industries: Industry[];
  focusedIndustryId?: string | null;
  brandIndustryId?: string | null;
  onUseIndustry: (industry: Industry) => void;
}

const SECTORS = INDUSTRY_SECTORS.map(({ id, shortTitle, description }) => ({ id, label: shortTitle, description }));

function IndustryCard({ industry, highlighted, inBrand, onUse }: { industry: Industry; highlighted: boolean; inBrand: boolean; onUse: () => void }) {
  const { copied, copy } = useCopy();
  const [stageRef, near] = useNearViewport<HTMLDivElement>();
  return (
    <article id={`industry-${industry.id}`} className={`flex flex-col gap-3.5 rounded-[18px] scroll-mt-24 ${highlighted ? 'focus-highlight' : ''}`}>
      <div
        ref={stageRef}
        role="group"
        aria-label={`${industry.name}, live preview`}
        className="h-[500px] rounded-[18px] overflow-hidden shadow-[0_0_0_1px_var(--ring)]"
        style={{ backgroundColor: industry.look.colors.bg }}
      >
        {near && <IndustryPreview industry={industry} />}
      </div>
      <div className="px-0.5 space-y-2.5">
        <div>
          <h3 className="text-[15px] font-semibold tracking-[-0.012em] text-[var(--ink)]">{industry.name}</h3>
          <p className="mt-0.5 text-[13px] leading-[1.45] text-[var(--ink-muted)] text-pretty">{industry.summary}</p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <SolidCopyButton copied={copied} label="Copy prompt" onCopy={() => void copy(industryPrompt(industry))} />
          <button
            type="button"
            onClick={onUse}
            className={`h-8 px-3 rounded-full text-[12px] font-medium inline-flex items-center gap-1 active:scale-[0.97] transition cursor-pointer ${
              inBrand ? 'bg-[var(--accent-soft)] text-[var(--accent-text)]' : 'bg-[var(--surface-subtle)] hover:bg-[var(--surface-hover)] text-[var(--ink)]'
            }`}
          >
            {inBrand ? <Check aria-hidden="true" className="w-3.5 h-3.5" /> : <Plus aria-hidden="true" className="w-3.5 h-3.5" />}
            {inBrand ? 'In checkout' : 'Start with this'}
          </button>
          <a href={`/industries/${industry.id}`} className="h-8 px-2 inline-flex items-center gap-1 text-[12px] font-medium text-[var(--accent-text)] hover:underline">
            Words and sections
            <ArrowUpRight aria-hidden="true" className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>
    </article>
  );
}

/** Templates for kinds of business. Each has a live preview, its own look, and real words. */
export function IndustriesView({ industries, focusedIndustryId, brandIndustryId, onUseIndustry }: IndustriesViewProps) {
  const [sector, setSector] = useState<'all' | IndustrySectorId>('all');
  const [query, setQuery] = useState('');
  const clearFilters = () => {
    setSector('all');
    setQuery('');
  };
  const highlightedId = useFocusedEntry(focusedIndustryId, 'industry-', clearFilters);
  const entries = useMemo(() => industries.map(({ sector: category }) => ({ category })), [industries]);
  const filtered = useMemo(() => {
    const scoped = sector === 'all' ? industries : industries.filter((item) => item.sector === sector);
    return rankIndustries(scoped, query).map((m) => m.item);
  }, [industries, sector, query]);

  return (
    <div className="space-y-7">
      <ViewHeader
        title="Templates"
        subtitle="Start from the kind of business. The previews work, so try them."
        count={{ shown: filtered.length, total: industries.length, filtered: sector !== 'all' || query.trim() !== '' }}
      >
        <ClearableSearchInput value={query} onChange={setQuery} placeholder="Salon, restaurant, app…" ariaLabel="Filter templates" className="h-9 w-full sm:w-64 shrink-0" />
      </ViewHeader>
      <CategoryGroup ariaLabel="Filter templates by kind of business" categories={SECTORS} entries={entries} value={sector} onChange={setSector} />
      {filtered.length === 0 ? (
        <EmptyResults title="No matching templates" hint={`Clear your search to see all ${industries.length} templates.`} onClear={clearFilters} />
      ) : (
        <div className="grid md:grid-cols-2 3xl:grid-cols-3 gap-x-7 gap-y-11">
          {filtered.map((industry) => (
            <IndustryCard key={industry.id} industry={industry} highlighted={highlightedId === industry.id} inBrand={brandIndustryId === industry.id} onUse={() => onUseIndustry(industry)} />
          ))}
        </div>
      )}
    </div>
  );
}
