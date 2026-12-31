import { useEffect, useMemo, useState } from 'react';
import { Check, ChevronDown, Copy, Plus, Search } from 'lucide-react';
import { PROMPT_CATEGORIES } from '../data/categories';
import type { PromptCategoryId, PromptEntry } from '../types/catalog';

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
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [expandedIds, setExpandedIds] = useState<Set<string>>(() =>
    focusedPromptId ? new Set([focusedPromptId]) : new Set(['root-bug-first-vs-100x-prove-it']),
  );

  useEffect(() => {
    if (!focusedPromptId) return;
    setCat('all');
    setQuery('');
    setExpandedIds((prev) => {
      const next = new Set(prev);
      next.add(focusedPromptId);
      return next;
    });
    const scrollTarget = () => {
      const el = document.getElementById(`prompt-${focusedPromptId}`);
      if (!el) return;
      const top = el.getBoundingClientRect().top + window.scrollY - 120;
      window.scrollTo({ top: Math.max(0, top), behavior: 'smooth' });
    };
    const r1 = window.requestAnimationFrame(() => {
      window.requestAnimationFrame(scrollTarget);
    });
    const t1 = window.setTimeout(scrollTarget, 180);
    return () => {
      window.cancelAnimationFrame(r1);
      window.clearTimeout(t1);
    };
  }, [focusedPromptId]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return prompts.filter((p) => {
      if (cat !== 'all' && p.category !== cat) return false;
      if (!q) return true;
      return (
        p.title.toLowerCase().includes(q) ||
        p.summary.toLowerCase().includes(q) ||
        p.prompt.toLowerCase().includes(q) ||
        p.tags.some((t) => t.toLowerCase().includes(q))
      );
    });
  }, [prompts, cat, query]);

  const copyPrompt = async (entry: PromptEntry) => {
    try {
      await navigator.clipboard.writeText(entry.prompt);
    } catch {
      const ta = document.createElement('textarea');
      ta.value = entry.prompt;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      ta.remove();
    }
    setCopiedId(entry.id);
    window.setTimeout(() => setCopiedId((curr) => (curr === entry.id ? null : curr)), 1500);
  };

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
      <div className="pb-5 border-b border-[var(--ring)] flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div className="space-y-1 min-w-0">
          <div className="flex flex-wrap items-baseline gap-2.5">
            <h2 className="font-display text-[22px] sm:text-[26px] font-semibold tracking-[-0.025em] leading-tight text-[var(--ink)]">
              Agent Prompt Library
            </h2>
            <span className="text-[13px] text-[var(--ink-subtle)] tabular-nums">
              {prompts.length}
            </span>
          </div>
          <p className="text-[13.5px] leading-[1.47] text-[var(--ink-muted)] max-w-[60ch]">
            Copy-ready prompts for ASD-STE100 clarity, root-bug debugging, clean rewrites, anti-slop audits, and prompt anti-patterns.
          </p>
        </div>

        <div className="h-9 px-3 rounded-[10px] bg-[var(--surface-subtle)] focus-within:ring-2 focus-within:ring-[var(--accent)]/40 flex items-center gap-2 w-full sm:w-64 shrink-0 transition-shadow">
          <Search className="w-3.5 h-3.5 text-[var(--ink-subtle)] shrink-0" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search prompts…"
            aria-label="Search prompts"
            spellCheck={false}
            className="w-full bg-transparent text-base sm:text-[13px] text-[var(--ink)] placeholder:text-[var(--ink-subtle)] outline-none"
          />
        </div>
      </div>

      {/* Apple Filter Capsules */}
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
            All{' '}
            <span className={`text-[11px] tabular-nums ml-0.5 ${cat === 'all' ? 'opacity-75' : 'text-[var(--ink-subtle)]'}`}>
              {prompts.length}
            </span>
          </button>
          {PROMPT_CATEGORIES.map((c) => {
            const count = prompts.filter((p) => p.category === c.id).length;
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
                  {count}
                </span>
              </button>
            );
          })}
        </div>
      </div>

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
                      <span className="opacity-75">{entry.id}</span>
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
                    <button
                      type="button"
                      onClick={() => copyPrompt(entry)}
                      className="inline-grid place-items-center min-w-[118px] h-8 px-3.5 rounded-full bg-[var(--ink)] text-[var(--bg)] text-xs font-medium active:scale-[0.97] transition-transform duration-150 cursor-pointer"
                    >
                      <span
                        className={`col-start-1 row-start-1 inline-flex items-center gap-1.5 transition-[opacity,transform,filter] duration-150 ${
                          copiedId === entry.id
                            ? 'opacity-0 scale-95 blur-[2px]'
                            : 'opacity-100 scale-100 blur-0'
                        }`}
                      >
                        <Copy className="w-3.5 h-3.5" />
                        Copy prompt
                      </span>
                      <span
                        className={`col-start-1 row-start-1 inline-flex items-center gap-1.5 transition-[opacity,transform,filter] duration-150 ${
                          copiedId === entry.id
                            ? 'opacity-100 scale-100 blur-0'
                            : 'opacity-0 scale-95 blur-[2px]'
                        }`}
                      >
                        <Check className="w-3.5 h-3.5" />
                        Copied
                      </span>
                    </button>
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
