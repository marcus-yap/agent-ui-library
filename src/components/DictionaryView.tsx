import { useEffect, useMemo, useState } from 'react';
import { ArrowUpRight, Check, Copy } from 'lucide-react';
import type { DictionaryCategoryId, DictionaryEntry } from '../types/catalog';
import { DICTIONARY_CATEGORIES } from '../data/dictionary';
import { rankDictionary } from '../utils/smartSearch';
import { ClearableSearchInput } from './ClearableSearchInput';
import { DictionaryVisual } from './DictionaryVisual';

interface DictionaryViewProps {
  entries: DictionaryEntry[];
  focusedTermId?: string | null;
  onOpenPattern?: (id: string) => void;
  onOpenFoundation?: (id: string) => void;
}

function CopyPromptPill({ text }: { text: string }) {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const ta = document.createElement('textarea');
      ta.value = text;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      ta.remove();
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1500);
  };

  return (
    <button
      type="button"
      onClick={copy}
      className="h-7 px-2.5 rounded-full bg-[var(--surface-subtle)] hover:bg-[var(--surface-hover)] text-[11.5px] font-medium text-[var(--ink)] inline-flex items-center gap-1.5 active:scale-[0.97] transition-[background-color,transform] duration-150 cursor-pointer shrink-0"
    >
      <span className="relative w-3 h-3 flex items-center justify-center shrink-0">
        <Copy
          className={`w-3 h-3 absolute transition-[opacity,transform,filter] duration-[180ms] ease-out ${
            copied ? 'opacity-0 scale-75 blur-[3px]' : 'opacity-100 scale-100 blur-0'
          }`}
        />
        <Check
          className={`w-3 h-3 absolute text-emerald-700 dark:text-emerald-400 transition-[opacity,transform,filter] duration-[180ms] ease-out ${
            copied ? 'opacity-100 scale-100 blur-0' : 'opacity-0 scale-75 blur-[3px]'
          }`}
        />
      </span>
      <span className={copied ? 'text-emerald-700 dark:text-emerald-400' : ''}>
        {copied ? 'Copied' : 'Copy prompt'}
      </span>
    </button>
  );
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
          <CopyPromptPill text={entry.prompt} />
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
  const [highlightedId, setHighlightedId] = useState<string | null>(null);

  useEffect(() => {
    if (!focusedTermId) return;
    setCat('all');
    setQuery('');
    setHighlightedId(focusedTermId);
    const scrollTarget = () => {
      const el = document.getElementById(`dict-${focusedTermId}`);
      if (!el) return;
      const top = el.getBoundingClientRect().top + window.scrollY - 96;
      window.scrollTo({ top: Math.max(0, top), behavior: 'smooth' });
    };
    const r1 = window.requestAnimationFrame(() => window.requestAnimationFrame(scrollTarget));
    const t1 = window.setTimeout(scrollTarget, 180);
    const tClear = window.setTimeout(
      () => setHighlightedId((curr) => (curr === focusedTermId ? null : curr)),
      1400,
    );
    return () => {
      window.cancelAnimationFrame(r1);
      window.clearTimeout(t1);
      window.clearTimeout(tClear);
    };
  }, [focusedTermId]);

  const counts = useMemo(() => {
    const map: Record<string, number> = {};
    for (const e of entries) map[e.category] = (map[e.category] ?? 0) + 1;
    return map;
  }, [entries]);

  const filtered = useMemo(() => {
    const scoped = cat === 'all' ? entries : entries.filter((e) => e.category === cat);
    return rankDictionary(scoped, query).map((m) => m.item);
  }, [entries, cat, query]);

  return (
    <div className="space-y-6">
      <div className="pb-5 border-b border-[var(--ring)] flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div className="space-y-1 min-w-0">
          <div className="flex flex-wrap items-baseline gap-2.5">
            <h2 className="font-display text-[22px] sm:text-[26px] font-semibold tracking-[-0.025em] leading-tight text-[var(--ink)]">
              UI/UX Dictionary
            </h2>
            <span className="text-[13px] text-[var(--ink-subtle)] tabular-nums">
              {cat !== 'all' || query.trim() ? `${filtered.length} of ${entries.length}` : entries.length}
            </span>
          </div>
          <p className="text-[13.5px] text-[var(--ink-muted)]">
            Use the exact word, not &ldquo;make it pop&rdquo;.
          </p>
        </div>

        <ClearableSearchInput
          value={query}
          onChange={setQuery}
          placeholder="Search term or vague phrase…"
          ariaLabel="Search dictionary"
          className="h-9 w-full sm:w-64 shrink-0"
        />
      </div>

      {/* Single Level-2 category strip */}
      <div className="overflow-x-auto demo-no-scrollbar pb-1">
        <div className="flex items-center gap-1.5 min-w-max">
          <button
            type="button"
            onClick={() => setCat('all')}
            className={`px-3.5 py-1.5 rounded-full text-[12.5px] font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
              cat === 'all'
                ? 'bg-[var(--ink)] text-[var(--bg)]'
                : 'bg-[var(--surface-subtle)] hover:bg-[var(--surface-hover)] text-[var(--ink-muted)] hover:text-[var(--ink)]'
            }`}
          >
            All <span className={`text-[11px] tabular-nums ml-0.5 ${cat === 'all' ? 'opacity-75' : 'text-[var(--ink-subtle)]'}`}>{entries.length}</span>
          </button>
          {DICTIONARY_CATEGORIES.map((c) => {
            const active = cat === c.id;
            return (
              <button
                key={c.id}
                type="button"
                onClick={() => setCat(c.id)}
                className={`px-3.5 py-1.5 rounded-full text-[12.5px] font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                  active
                    ? 'bg-[var(--ink)] text-[var(--bg)]'
                    : 'bg-[var(--surface-subtle)] hover:bg-[var(--surface-hover)] text-[var(--ink-muted)] hover:text-[var(--ink)]'
                }`}
              >
                {c.label}{' '}
                <span className={`text-[11px] tabular-nums ml-0.5 ${active ? 'opacity-75' : 'text-[var(--ink-subtle)]'}`}>
                  {counts[c.id] ?? 0}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="rounded-[18px] bg-[var(--surface-subtle)] py-16 text-center space-y-2.5">
          <p className="font-display text-lg font-semibold text-[var(--ink)]">No matching terms</p>
          <p className="text-[13px] text-[var(--ink-muted)]">Try searching &ldquo;optical&rdquo; or &ldquo;make it pop&rdquo;.</p>
          <button
            type="button"
            onClick={() => {
              setCat('all');
              setQuery('');
            }}
            className="mt-2 px-4 py-1.5 rounded-full bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-[var(--on-accent)] text-xs font-medium cursor-pointer"
          >
            Clear filters
          </button>
        </div>
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-9">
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
