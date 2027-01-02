import { useMemo, useState } from 'react';
import { useFocusedEntry } from '../hooks/useFocusedEntry';
import type { FoundationCategoryId, FoundationChapter } from '../types/catalog';
import { rankFoundations } from '../utils/smartSearch';
import { CategoryStrip } from './CategoryFilter';
import { ClearableSearchInput } from './ClearableSearchInput';
import { ViewHeader } from './ViewHeader';
import { FoundationCard } from './foundations/FoundationCard';

interface FoundationsViewProps {
  chapters: FoundationChapter[];
  selectedFoundationIds: Set<string>;
  onTogglePack: (id: string) => void;
  focusedFoundationId?: string | null;
}

const FOUNDATION_CATEGORIES: { id: FoundationCategoryId; label: string }[] = [
  { id: 'platform-hig', label: 'Platform HIGs' },
  { id: 'web-interface', label: 'Web & Forms' },
  { id: 'color-surface', label: 'Color & Dark' },
  { id: 'typography-layout', label: 'Layout & Type' },
  { id: 'accessibility', label: 'Accessibility' },
  { id: 'ux-laws', label: 'UX & AI' },
];

export function FoundationsView({
  chapters,
  selectedFoundationIds,
  onTogglePack,
  focusedFoundationId,
}: FoundationsViewProps) {
  const [cat, setCat] = useState<'all' | FoundationCategoryId>('all');
  const [query, setQuery] = useState('');

  const highlightedId = useFocusedEntry(
    focusedFoundationId,
    'foundation-',
    () => {
      setCat('all');
      setQuery('');
    },
    120,
  );

  const filtered = useMemo(() => {
    const scoped = cat === 'all' ? chapters : chapters.filter((c) => c.category === cat);
    return rankFoundations(scoped, query).map((m) => m.item);
  }, [chapters, cat, query]);

  return (
    <div className="space-y-6">
      <ViewHeader
        title="Guidelines"
        subtitle="Interactive platform rules and limits."
        count={{ shown: filtered.length, total: chapters.length, filtered: cat !== 'all' || query.trim() !== '' }}
      >
        <ClearableSearchInput
          value={query}
          onChange={setQuery}
          placeholder="Filter chapters…"
          ariaLabel="Filter foundations"
          className="h-9 w-full sm:w-64 shrink-0"
        />
      </ViewHeader>

      <CategoryStrip categories={FOUNDATION_CATEGORIES} entries={chapters} value={cat} onChange={setCat} />

      <div>
        {filtered.length === 0 ? (
          <div className="border-b border-[var(--ring)] py-12 text-center text-xs text-[var(--ink-muted)]">
            No matching chapters. Clear your filter to browse all {chapters.length} foundations.
          </div>
        ) : (
          filtered.map((chapter) => (
            <FoundationCard
              key={chapter.id}
              chapter={chapter}
              index={chapters.findIndex((c) => c.id === chapter.id)}
              highlighted={highlightedId === chapter.id}
              inPack={selectedFoundationIds.has(chapter.id)}
              onTogglePack={onTogglePack}
            />
          ))
        )}
      </div>
    </div>
  );
}
