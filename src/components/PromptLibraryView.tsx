import { useMemo, useState } from 'react';
import { Check, ChevronDown, Plus } from 'lucide-react';
import { PROMPT_CATEGORIES } from '../data/categories';
import type { PromptCategoryId, PromptEntry } from '../types/catalog';
import { rankPrompts } from '../utils/smartSearch';
import { useCopy } from '../hooks/useCopy';
import { useFocusedEntry } from '../hooks/useFocusedEntry';
import { CategoryStrip } from './CategoryFilter';
import { ClearableSearchInput } from './ClearableSearchInput';
import { SolidCopyButton } from './CopyButton';
import { ViewHeader } from './ViewHeader';

interface PromptLibraryViewProps {
  prompts: PromptEntry[];
  selectedPromptIds: Set<string>;
  onTogglePack: (id: string) => void;
  focusedPromptId?: string | null;
}

export function PromptLibraryView({
  prompts,
  selectedPromptIds,
  onTogglePack,
  focusedPromptId,
}: PromptLibraryViewProps) {
  const [cat, setCat] = useState<'all' | PromptCategoryId>('all');
  const [query, setQuery] = useState('');
  const { copiedKey, copy } = useCopy();
  const [expandedIds, setExpandedIds] = useState<Set<string>>(() =>
    focusedPromptId ? new Set([focusedPromptId]) : new Set(['design-md-brief-gate']),
  );

  useFocusedEntry(
    focusedPromptId,
    'prompt-',
    () => {
      setCat('all');
      setQuery('');
      setExpandedIds((prev) => new Set(prev).add(focusedPromptId!));
    },
    120,
  );

  const filtered = useMemo(() => {
    const scoped = cat === 'all' ? prompts : prompts.filter((p) => p.category === cat);
    return rankPrompts(scoped, query).map((m) => m.item);
  }, [prompts, cat, query]);

  const toggleExpand = (id: string) => {
    setExpandedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  return (
    <div className="space-y-6">
      <ViewHeader
        title="Prompts"
        subtitle="Self-contained workflows. One click to copy."
        count={{ shown: filtered.length, total: prompts.length, filtered: cat !== 'all' || query.trim() !== '' }}
      >
        <ClearableSearchInput
          value={query}
          onChange={setQuery}
          placeholder="Search prompts…"
          ariaLabel="Search prompts"
          className="h-9 w-full sm:w-64 shrink-0"
        />
      </ViewHeader>

      <CategoryStrip categories={PROMPT_CATEGORIES} entries={prompts} value={cat} onChange={setCat} />

      {filtered.length === 0 ? (
        <div className="border-b border-[var(--ring)] py-12 text-center text-xs text-[var(--ink-muted)]">
          No prompts match &ldquo;{query}&rdquo;.
        </div>
      ) : (
        <div>
          {filtered.map((entry) => {
            const isExpanded = expandedIds.has(entry.id) || focusedPromptId === entry.id;
            const inPack = selectedPromptIds.has(entry.id);
            const catMeta = PROMPT_CATEGORIES.find((c) => c.id === entry.category);
            return (
              <article
                key={entry.id}
                id={`prompt-${entry.id}`}
                className="py-7 border-b border-[var(--ring)] first:pt-2 space-y-4 scroll-mt-32"
              >
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                  <div className="space-y-1 min-w-0 max-w-2xl">
                    <div className="flex flex-wrap items-center gap-2 font-mono text-[10.5px] text-[var(--ink-subtle)]">
                      <span>{catMeta?.label}</span>
                      <span>·</span>
                      <span>{entry.id}</span>
                    </div>
                    <h2 className="font-display text-[17px] font-semibold tracking-[-0.015em] text-[var(--ink)]">
                      {entry.title}
                    </h2>
                    <p className="text-[13px] leading-[1.55] text-[var(--ink-muted)] text-pretty">
                      {entry.summary}
                    </p>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => onTogglePack(entry.id)}
                      className={`h-8 px-3 rounded-full text-xs font-medium inline-flex items-center gap-1 transition-colors active:scale-[0.97] cursor-pointer ${
                        inPack
                          ? 'bg-[var(--accent-soft)] text-[var(--accent-text)]'
                          : 'bg-[var(--surface-subtle)] text-[var(--ink-muted)] hover:text-[var(--ink)] hover:bg-[var(--surface-hover)]'
                      }`}
                    >
                      {inPack ? <Check className="w-3.5 h-3.5" /> : <Plus className="w-3.5 h-3.5" />}
                      {inPack ? 'In pack' : 'Pack'}
                    </button>
                    <SolidCopyButton
                      copied={copiedKey === entry.id}
                      label="Copy prompt"
                      onCopy={() => copy(entry.prompt, entry.id)}
                      className="min-w-[118px]"
                    />
                  </div>
                </div>

                {/* Bad vs Good side-by-side comparison for Prompt Anti-Patterns */}
                {entry.comparison ? (
                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="p-3.5 rounded-xl bg-red-500/7 shadow-[inset_0_0_0_1px_rgba(185,28,28,0.16)] space-y-1">
                      <div className="text-[11px] font-medium text-red-700 dark:text-red-400">
                        {entry.comparison.weakLabel}
                      </div>
                      <p className="text-[12.5px] leading-relaxed text-[var(--ink)]">
                        {entry.comparison.weakPrompt}
                      </p>
                    </div>
                    <div className="p-3.5 rounded-xl bg-emerald-500/7 shadow-[inset_0_0_0_1px_rgba(21,128,61,0.18)] space-y-1">
                      <div className="text-[11px] font-medium text-emerald-700 dark:text-emerald-400">
                        {entry.comparison.strongLabel}
                      </div>
                      <p className="text-[12.5px] leading-relaxed text-[var(--ink)]">
                        {entry.comparison.strongPrompt}
                      </p>
                    </div>
                  </div>
                ) : (
                  <pre className="p-4 rounded-[14px] bg-[#1d1d1f] text-[#f5f5f7] text-[12px] leading-[1.6] whitespace-pre-wrap break-words font-mono shadow-[inset_0_0_0_1px_rgba(255,255,255,0.08)]">
                    <code>{entry.prompt}</code>
                  </pre>
                )}

                <div className="flex flex-wrap items-center justify-between gap-2 pt-0.5">
                  <button
                    type="button"
                    onClick={() => toggleExpand(entry.id)}
                    aria-expanded={isExpanded}
                    className="inline-flex items-center gap-1 text-xs font-medium text-[var(--accent-text)] hover:underline cursor-pointer"
                  >
                    <ChevronDown
                      className={`w-3.5 h-3.5 transition-transform duration-200 ${isExpanded ? 'rotate-180' : ''}`}
                    />
                    {isExpanded ? 'Hide guide & case study' : 'Why it works, case study & pitfalls'}
                  </button>
                </div>

                <div
                  className="grid transition-[grid-template-rows] duration-[220ms] ease-out"
                  style={{ gridTemplateRows: isExpanded ? '1fr' : '0fr' }}
                  aria-hidden={!isExpanded}
                >
                  <div
                    className="overflow-hidden"
                    style={{ visibility: isExpanded ? 'visible' : 'hidden' }}
                  >
                    <div className="pt-3 mt-1 border-t border-[var(--ring)]/70 space-y-3 text-[12.5px] leading-[1.6] text-[var(--ink-muted)] max-w-3xl">
                      <div>
                        <strong className="text-[var(--ink)] font-medium">When to use:</strong> {entry.whenToUse}
                      </div>
                      <div>
                        <strong className="text-[var(--ink)] font-medium">Why it works:</strong> {entry.whyItWorks}
                      </div>
                      {entry.caseStudy && (
                        <div className="pl-3.5 border-l-2 border-[var(--accent)] text-[var(--ink)]">
                          <strong className="font-medium">Benchmark / Case study:</strong> {entry.caseStudy}
                        </div>
                      )}
                      {entry.recommendedSkills && (
                        <div className="space-y-1">
                          <strong className="text-[var(--ink)] font-medium">Recommended skills:</strong>
                          <ul className="space-y-0.5 pl-4 list-disc">
                            {entry.recommendedSkills.map((s) => (
                              <li key={s}>{s}</li>
                            ))}
                          </ul>
                        </div>
                      )}
                      <div className="space-y-1">
                        <strong className="text-[var(--ink)] font-medium">Pitfalls to avoid:</strong>
                        <ul className="space-y-0.5 pl-4 list-disc">
                          {entry.pitfalls.map((p) => (
                            <li key={p}>{p}</li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
