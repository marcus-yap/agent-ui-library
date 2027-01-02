import { useMemo, useState } from 'react';
import { ArrowUpRight, Check, ChevronDown, Plus } from 'lucide-react';
import { industryPrompt } from '../brand/industry';
import { INDUSTRY_SECTORS } from '../data/industries';
import { INDUSTRY_LOOKS, withLook } from '../data/industryLooks';
import { useCopy } from '../hooks/useCopy';
import { useFocusedEntry } from '../hooks/useFocusedEntry';
import { useNearViewport } from '../hooks/useNearViewport';
import { IndustryPreview } from '../industries/IndustryPreview';
import { LookSwitcher } from '../industries/LookSwitcher';
import type { Industry, IndustryLookId, IndustrySectorId } from '../types/catalog';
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
  brandLook?: IndustryLookId;
  onUseIndustry: (industry: Industry, look: IndustryLookId) => void;
}

const hasLook = (item: Industry, id: IndustryLookId) => item.styles.some((style) => style.id === id);
const lookInQuery = (item: Industry, query: string) =>
  INDUSTRY_LOOKS.find((look) => hasLook(item, look.id) && query.toLowerCase().includes(look.name.toLowerCase()))?.id;

const SECTORS = INDUSTRY_SECTORS.map(({ id, shortTitle, description }) => ({ id, label: shortTitle, description }));

interface IndustryCardProps {
  industry: Industry;
  lookId: IndustryLookId;
  onLook: (id: IndustryLookId) => void;
  highlighted: boolean;
  inBrand: boolean;
  onUse: () => void;
}

function IndustryCard({ industry, lookId, onLook, highlighted, inBrand, onUse }: IndustryCardProps) {
  const { copied, copy } = useCopy();
  const [stageRef, near] = useNearViewport<HTMLDivElement>();
  const dressed = withLook(industry, lookId);
  return (
    <article id={`industry-${industry.id}`} className={`flex flex-col gap-3.5 rounded-[18px] scroll-mt-24 ${highlighted ? 'focus-highlight' : ''}`}>
      <div
        ref={stageRef}
        role="group"
        aria-label={`${industry.name}, live preview`}
        className="h-[500px] rounded-[18px] overflow-hidden shadow-[0_0_0_1px_var(--ring)]"
        style={{ backgroundColor: dressed.look.colors.bg }}
      >
        {near && <IndustryPreview industry={industry} lookId={lookId} />}
      </div>
      <LookSwitcher industry={industry} value={lookId} onChange={onLook} className="-mx-1 -my-1" />
      <div className="px-0.5 space-y-2.5">
        <div>
          <h3 className="text-[15px] font-semibold tracking-[-0.012em] text-[var(--ink)]">{industry.name}</h3>
          <p className="mt-0.5 text-[13px] leading-[1.45] text-[var(--ink-muted)] text-pretty">{industry.summary}</p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <SolidCopyButton copied={copied} label="Copy prompt" onCopy={() => void copy(industryPrompt(dressed))} />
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
          <a href={`/industries/${industry.id}${lookId === industry.defaultLook ? '' : `?look=${lookId}`}`} className="h-8 px-2 inline-flex items-center gap-1 text-[12px] font-medium text-[var(--accent-text)] hover:underline">
            Words and sections
            <ArrowUpRight aria-hidden="true" className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>
    </article>
  );
}

/** Templates for kinds of business. Each has a live preview, its own look, and real words. */
export function IndustriesView({ industries, focusedIndustryId, brandIndustryId, brandLook, onUseIndustry }: IndustriesViewProps) {
  const [sector, setSector] = useState<'all' | IndustrySectorId>('all');
  const [query, setQuery] = useState('');
  // One look shows only the templates that have it. 'all' shows each in the look that fits it best.
  const [style, setStyle] = useState<'all' | IndustryLookId>('all');
  const [ownLooks, setOwnLooks] = useState<Record<string, IndustryLookId>>({});
  /** A search such as "vintage bistro" opens the bistro in that look. */
  const lookOf = (item: Industry) => ownLooks[item.id] ?? (style === 'all' ? lookInQuery(item, query) : style) ?? item.defaultLook;
  const clearFilters = () => {
    setSector('all');
    setStyle('all');
    setQuery('');
  };
  const highlightedId = useFocusedEntry(focusedIndustryId, 'industry-', clearFilters);
  const entries = useMemo(() => industries.map(({ sector: category }) => ({ category })), [industries]);
  const filtered = useMemo(() => {
    const scoped = industries.filter((item) => (sector === 'all' || item.sector === sector) && (style === 'all' || hasLook(item, style)));
    return rankIndustries(scoped, query).map((m) => m.item);
  }, [industries, sector, style, query]);

  return (
    <div className="space-y-7">
      <ViewHeader
        title="Templates"
        subtitle="Pick the kind of business, then a look. The previews work, so try them."
        count={{ shown: filtered.length, total: industries.length, filtered: sector !== 'all' || style !== 'all' || query.trim() !== '' }}
      >
        <div className="flex gap-2 w-full sm:w-auto">
          <div className="relative shrink-0">
            <select
              aria-label="Show templates in one look"
              value={style}
              onChange={(e) => {
                setStyle(e.target.value as 'all' | IndustryLookId);
                setOwnLooks({});
              }}
              className="h-9 pl-3 pr-8 rounded-full appearance-none bg-[var(--surface-subtle)] text-[13px] font-medium text-[var(--ink)] cursor-pointer"
            >
              <option value="all">All looks</option>
              {INDUSTRY_LOOKS.map((look) => <option key={look.id} value={look.id}>{look.name}</option>)}
            </select>
            <ChevronDown aria-hidden="true" className="absolute right-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 pointer-events-none text-[var(--ink-muted)]" />
          </div>
          <ClearableSearchInput value={query} onChange={setQuery} placeholder="Salon, restaurant, app…" ariaLabel="Filter templates" className="h-9 flex-1 min-w-0 sm:flex-none sm:w-64" />
        </div>
      </ViewHeader>
      <CategoryGroup ariaLabel="Filter templates by kind of business" categories={SECTORS} entries={entries} value={sector} onChange={setSector} />
      {filtered.length === 0 ? (
        <EmptyResults title="No matching templates" hint={`Clear your search and filters to see all ${industries.length} templates.`} onClear={clearFilters} />
      ) : (
        <div className="grid md:grid-cols-2 3xl:grid-cols-3 gap-x-7 gap-y-11">
          {filtered.map((industry) => (
            <IndustryCard
              key={industry.id}
              industry={industry}
              lookId={lookOf(industry)}
              onLook={(id) => setOwnLooks((prev) => ({ ...prev, [industry.id]: id }))}
              highlighted={highlightedId === industry.id}
              inBrand={brandIndustryId === industry.id && brandLook === lookOf(industry)}
              onUse={() => onUseIndustry(industry, lookOf(industry))}
            />
          ))}
        </div>
      )}
    </div>
  );
}
