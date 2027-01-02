import { useMemo, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import type { DictionaryCategoryId, DictionaryEntry } from '../types/catalog';
import { DICTIONARY_CATEGORIES } from '../data/dictionary';
import { rankDictionary } from '../utils/smartSearch';
import { useFocusedEntry } from '../hooks/useFocusedEntry';
import { CategoryStrip } from './CategoryFilter';
import { ClearableSearchInput } from './ClearableSearchInput';
import { CopyButton } from './CopyButton';
import { DictionaryVisual } from './DictionaryVisual';
import { EmptyResults } from './EmptyResults';
import { ViewHeader } from './ViewHeader';

interface DictionaryViewProps {
  entries: DictionaryEntry[];
  focusedTermId?: string | null;
  onOpenPattern?: (id: string) => void;
  onOpenFoundation?: (id: string) => void;
}

function DictionaryCard({
  entry,
  highlighted = false,
  onOpenPattern,
  onOpenFoundation,
}: {
  entry: DictionaryEntry;
  highlighted?: boolean;
  onOpenPattern?: (id: string) => void;
  onOpenFoundation?: (id: string) => void;
}) {
  const [mode, setMode] = useState<'bad' | 'good'>('good');
  const isGood = mode === 'good';

  return (
    <article
      id={`dict-${entry.id}`}
      className={`group flex flex-col gap-3 min-w-0 rounded-[18px] scroll-mt-24 ${highlighted ? 'focus-highlight' : ''}`}
    >
      <div
        onClick={() => setMode((m) => (m === 'good' ? 'bad' : 'good'))}
        className="relative h-48 rounded-[18px] specimen-stage p-4 flex flex-col items-center justify-center overflow-hidden cursor-pointer"
      >
        <div
          role="group"
          aria-label={`${entry.term} comparison`}
          onClick={(e) => e.stopPropagation()}
          className="absolute top-3 right-3 inline-flex items-center p-[2px] rounded-full bg-[var(--surface)]/92 backdrop-blur-sm shadow-[0_0_0_1px_var(--ring)] text-[10.5px] font-medium"
        >
          <button
            type="button"
            aria-pressed={!isGood}
            onClick={() => setMode('bad')}
            className={`min-h-6 px-2 rounded-full transition-colors cursor-pointer ${
              !isGood ? 'bg-rose-500/15 text-rose-700 dark:text-rose-300' : 'text-[var(--ink-subtle)] hover:text-[var(--ink)]'
            }`}
          >
            {entry.badLabel}
          </button>
          <button
            type="button"
            aria-pressed={isGood}
            onClick={() => setMode('good')}
            className={`min-h-6 px-2 rounded-full transition-colors cursor-pointer ${
              isGood ? 'bg-[var(--accent-soft)] text-[var(--accent-text)]' : 'text-[var(--ink-subtle)] hover:text-[var(--ink)]'
            }`}
          >
            {entry.goodLabel}
          </button>
        </div>

        <DictionaryVisual id={entry.id} good={isGood} />

        <span className="absolute bottom-2.5 right-3 text-[10px] text-[var(--ink-subtle)] opacity-0 group-hover:opacity-85 transition-opacity pointer-events-none">
          Click to compare
        </span>
      </div>

      <div className="flex flex-col gap-1.5 px-0.5">
        <div className="flex flex-wrap items-baseline gap-1.5 text-[14px] leading-snug">
          <span className="line-through text-[var(--ink-subtle)] text-[12.5px]">
            &ldquo;{entry.vaguePrompt}&rdquo;
          </span>
          <span aria-hidden="true" className="text-[var(--ink-subtle)] text-[12px]">→</span>
          <h3 className="font-display text-[15px] font-semibold tracking-[-0.015em] text-[var(--ink)]">
            {entry.term}
          </h3>
        </div>

        <p className="text-[13px] leading-[1.45] text-[var(--ink-muted)] line-clamp-1">
          {entry.shortDef}
        </p>

        <div className="flex flex-wrap items-center gap-1.5 pt-0.5">
          <CopyButton text={entry.prompt} label="Copy prompt" size="sm" />
          {entry.relatedPatternId && onOpenPattern && (
            <button
              type="button"
              onClick={() => onOpenPattern(entry.relatedPatternId!)}
              className="h-7 px-2.5 rounded-full hover:bg-[var(--surface-subtle)] text-[11.5px] font-medium text-[var(--ink-muted)] hover:text-[var(--ink)] inline-flex items-center gap-0.5 transition-colors cursor-pointer"
            >
              <span>Pattern</span>
              <ArrowUpRight className="w-3 h-3" />
            </button>
          )}
          {entry.relatedFoundationId && onOpenFoundation && (
            <button
              type="button"
              onClick={() => onOpenFoundation(entry.relatedFoundationId!)}
              className="h-7 px-2.5 rounded-full hover:bg-[var(--surface-subtle)] text-[11.5px] font-medium text-[var(--ink-muted)] hover:text-[var(--ink)] inline-flex items-center gap-0.5 transition-colors cursor-pointer"
            >
              <span>Guide</span>
              <ArrowUpRight className="w-3 h-3" />
            </button>
          )}
        </div>
      </div>
    </article>
  );
}

export function DictionaryView({
  entries,
  focusedTermId,
  onOpenPattern,
  onOpenFoundation,
}: DictionaryViewProps) {
  const [cat, setCat] = useState<'all' | DictionaryCategoryId>('all');
  const [query, setQuery] = useState('');
  const clearFilters = () => {
    setCat('all');
    setQuery('');
  };
  const highlightedId = useFocusedEntry(focusedTermId, 'dict-', clearFilters);

  const filtered = useMemo(() => {
    const scoped = cat === 'all' ? entries : entries.filter((e) => e.category === cat);
    return rankDictionary(scoped, query).map((m) => m.item);
  }, [entries, cat, query]);

  return (
    <div className="space-y-6">
      <ViewHeader
        title="UI/UX Dictionary"
        subtitle={<>Use the exact word, not &ldquo;make it pop&rdquo;.</>}
        count={{ shown: filtered.length, total: entries.length, filtered: cat !== 'all' || query.trim() !== '' }}
      >
        <ClearableSearchInput
          value={query}
          onChange={setQuery}
          placeholder="Search term or vague phrase…"
          ariaLabel="Search dictionary"
          className="h-9 w-full sm:w-64 shrink-0"
        />
      </ViewHeader>

      <CategoryStrip categories={DICTIONARY_CATEGORIES} entries={entries} value={cat} onChange={setCat} />

      {filtered.length === 0 ? (
        <EmptyResults
          title="No matching terms"
          hint={<>Try searching &ldquo;optical&rdquo; or &ldquo;make it pop&rdquo;.</>}
          onClear={clearFilters}
        />
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 min-[1700px]:grid-cols-4 gap-x-6 gap-y-9">
          {filtered.map((entry) => (
            <DictionaryCard
              key={entry.id}
              entry={entry}
              highlighted={highlightedId === entry.id}
              onOpenPattern={onOpenPattern}
              onOpenFoundation={onOpenFoundation}
            />
          ))}
        </div>
      )}
    </div>
  );
}
