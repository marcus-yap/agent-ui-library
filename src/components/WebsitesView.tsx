import { useMemo, useState } from 'react';
import { WEBSITE_CATEGORIES } from '../data/categories';
import { useFocusedEntry } from '../hooks/useFocusedEntry';
import type { WebsiteCategoryId, WebsiteEntry } from '../types/catalog';
import { rankWebsites } from '../utils/smartSearch';
import { CategoryGroup } from './CategoryFilter';
import { ClearableSearchInput } from './ClearableSearchInput';
import { EmptyResults } from './EmptyResults';
import { ViewHeader } from './ViewHeader';
import { WebsiteCard } from './websites/WebsiteCard';

interface WebsitesViewProps {
  websites: WebsiteEntry[];
  focusedWebsiteId?: string | null;
  selectedWebsiteIds?: Set<string>;
  onToggleBrandWebsite?: (id: string) => void;
  onOpenPattern: (id: string) => void;
}

export function WebsitesView({
  websites,
  focusedWebsiteId,
  selectedWebsiteIds,
  onToggleBrandWebsite,
  onOpenPattern,
}: WebsitesViewProps) {
  const [cat, setCat] = useState<'all' | WebsiteCategoryId>('all');
  const [query, setQuery] = useState('');
  const clearFilters = () => {
    setCat('all');
    setQuery('');
  };
  const highlightedId = useFocusedEntry(focusedWebsiteId, 'website-', clearFilters);

  const filtered = useMemo(() => {
    const scoped = cat === 'all' ? websites : websites.filter((site) => site.category === cat);
    return rankWebsites(scoped, query).map((m) => m.item);
  }, [websites, cat, query]);

  return (
    <div className="space-y-7">
      <ViewHeader
        title="Websites"
        subtitle="Real sites to study and reference."
        count={{ shown: filtered.length, total: websites.length, filtered: cat !== 'all' || query.trim() !== '' }}
      >
        <ClearableSearchInput
          value={query}
          onChange={setQuery}
          placeholder="Filter site, pattern, tag…"
          ariaLabel="Filter exemplar websites"
          className="h-9 w-full sm:w-64 shrink-0"
        />
      </ViewHeader>

      <CategoryGroup
        ariaLabel="Filter websites by category"
        categories={WEBSITE_CATEGORIES}
        entries={websites}
        value={cat}
        onChange={setCat}
      />

      {filtered.length === 0 ? (
        <EmptyResults
          title="No matching websites"
          hint={`Clear your search or switch category to browse all ${websites.length} sites.`}
          onClear={clearFilters}
        />
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 min-[1700px]:grid-cols-4 gap-x-7 gap-y-11">
          {filtered.map((site) => (
            <WebsiteCard
              key={site.id}
              site={site}
              highlighted={highlightedId === site.id}
              inBrand={selectedWebsiteIds?.has(site.id) ?? false}
              onToggleBrand={onToggleBrandWebsite}
              onOpenPattern={onOpenPattern}
            />
          ))}
        </div>
      )}
    </div>
  );
}
