import { useEffect, useMemo, useState } from 'react';
import { Check, ChevronDown, Copy, ExternalLink, Plus, Search } from 'lucide-react';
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
      const top = el.getBoundingClientRect().top + window.scrollY - 76;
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
    <div className="space-y-5">
      <div className="space-y-1">
        <h2 className="text-xl font-semibold tracking-tight text-[var(--ink)]">
          AI Coding Agent Prompt Library
        </h2>
        <p className="text-xs sm:text-sm text-[var(--ink-muted)] max-w-2xl text-pretty">
          Copy-ready prompts for writing clarity (ASD-STE100), root-cause performance debugging, clean rewrites (Boris Cherny), legacy audits, anti-slop design gates, and prompt anti-patterns.
        </p>
      </div>

      {/* Category pills */}
      <div className="flex flex-wrap items-center gap-1.5">
        <button
          type="button"
          onClick={() => setCat('all')}
          className={`px-3 py-1.5 rounded-full text-xs font-medium transition cursor-pointer ${
            cat === 'all'
              ? 'bg-[var(--ink)] text-[var(--bg)]'
              : 'bg-[var(--surface)] text-[var(--ink-muted)] shadow-[0_0_0_1px_var(--ring)] hover:text-[var(--ink)]'
          }`}
        >
          All <span className="opacity-70 tabular-nums ml-0.5">{prompts.length}</span>
        </button>
        {PROMPT_CATEGORIES.map((c) => {
          const count = prompts.filter((p) => p.category === c.id).length;
          return (
            <button
              key={c.id}
              type="button"
              onClick={() => setCat(c.id)}
              className={`px-3 py-1.5 rounded-full text-xs font-medium transition cursor-pointer ${
                cat === c.id
                  ? 'bg-[var(--ink)] text-[var(--bg)]'
                  : 'bg-[var(--surface)] text-[var(--ink-muted)] shadow-[0_0_0_1px_var(--ring)] hover:text-[var(--ink)]'
              }`}
            >
              {c.label} <span className="opacity-70 tabular-nums ml-0.5">{count}</span>
            </button>
          );
        })}
      </div>

      {/* Search */}
      <div className="relative max-w-sm">
        <Search className="w-3.5 h-3.5 text-[var(--ink-subtle)] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search prompts (e.g., STE100, Boris, 100x)…"
          aria-label="Search prompts"
          spellCheck={false}
          className="w-full h-9 pl-8 pr-3 rounded-lg bg-[var(--surface)] shadow-[0_0_0_1px_var(--ring)] text-base sm:text-xs text-[var(--ink)] placeholder:text-[var(--ink-subtle)] outline-none focus:shadow-[0_0_0_2px_var(--accent)]"
        />
      </div>

      {filtered.length === 0 ? (
        <div className="card-shell rounded-2xl py-12 text-center text-xs text-[var(--ink-muted)]">
          No prompts match &ldquo;{query}&rdquo;.
        </div>
      ) : (
        <div className="grid gap-4">
          {filtered.map((entry) => {
            const isExpanded = expandedIds.has(entry.id) || focusedPromptId === entry.id;
            const inPack = selectedPromptIds.has(entry.id);
            const catMeta = PROMPT_CATEGORIES.find((c) => c.id === entry.category);
            return (
              <article
                key={entry.id}
                id={`prompt-${entry.id}`}
                className="card-shell rounded-[20px] p-4 sm:p-5 space-y-3 scroll-mt-20"
              >
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                  <div className="space-y-1 min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="text-[15px] font-semibold text-[var(--ink)]">
                        {entry.title}
                      </h3>
                      <span className="text-[11px] text-[var(--ink-subtle)]">
                        {catMeta?.label}
                      </span>
                    </div>
                    <p className="text-xs sm:text-[13px] text-[var(--ink-muted)] text-pretty">
                      {entry.summary}
                    </p>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => onTogglePack(entry.id)}
                      className={`h-8 px-2.5 rounded-lg text-xs font-medium inline-flex items-center gap-1 transition active:scale-[0.97] cursor-pointer ${
                        inPack
                          ? 'bg-[var(--accent-soft)] text-[var(--accent)] ring-1 ring-[var(--accent)]/30'
                          : 'bg-[var(--surface)] shadow-[0_0_0_1px_var(--ring-strong)] text-[var(--ink-muted)] hover:text-[var(--ink)]'
                      }`}
                    >
                      {inPack ? <Check className="w-3.5 h-3.5" /> : <Plus className="w-3.5 h-3.5" />}
                      {inPack ? 'In pack' : 'Pack'}
                    </button>
                    <button
                      type="button"
                      onClick={() => copyPrompt(entry)}
                      className="inline-grid place-items-center min-w-[118px] h-8 px-3 rounded-lg bg-[var(--ink)] text-[var(--bg)] text-xs font-medium active:scale-[0.97] transition-transform duration-150 cursor-pointer"
                    >
                      <span
                        className={`col-start-1 row-start-1 inline-flex items-center gap-1.5 transition-opacity duration-150 ${
                          copiedId === entry.id ? 'opacity-0' : 'opacity-100'
                        }`}
                      >
                        <Copy className="w-3.5 h-3.5" />
                        Copy prompt
                      </span>
                      <span
                        className={`col-start-1 row-start-1 inline-flex items-center gap-1.5 transition-opacity duration-150 ${
                          copiedId === entry.id ? 'opacity-100' : 'opacity-0'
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
                  <div className="grid md:grid-cols-2 gap-3">
                    <div className="p-3 rounded-xl bg-red-500/8 shadow-[inset_0_0_0_1px_rgba(220,38,38,0.18)] space-y-1">
                      <div className="text-[11px] font-semibold text-red-700 dark:text-red-400">
                        {entry.comparison.weakLabel}
                      </div>
                      <p className="text-xs leading-relaxed text-[var(--ink)]">
                        {entry.comparison.weakPrompt}
                      </p>
                    </div>
                    <div className="p-3 rounded-xl bg-emerald-500/8 shadow-[inset_0_0_0_1px_rgba(22,163,74,0.2)] space-y-1">
                      <div className="text-[11px] font-semibold text-emerald-700 dark:text-emerald-400">
                        {entry.comparison.strongLabel}
                      </div>
                      <p className="text-xs leading-relaxed text-[var(--ink)]">
                        {entry.comparison.strongPrompt}
                      </p>
                    </div>
                  </div>
                ) : (
                  <pre className="p-3.5 rounded-xl bg-zinc-950 text-zinc-100 text-xs leading-relaxed whitespace-pre-wrap break-words font-mono">
                    <code>{entry.prompt}</code>
                  </pre>
                )}

                <div className="flex flex-wrap items-center justify-between gap-2 pt-0.5">
                  <button
                    type="button"
                    onClick={() => toggleExpand(entry.id)}
                    aria-expanded={isExpanded}
                    className="inline-flex items-center gap-1 text-xs font-medium text-[var(--accent)] hover:underline cursor-pointer"
                  >
                    <ChevronDown
                      className={`w-3.5 h-3.5 transition-transform duration-200 ${isExpanded ? 'rotate-180' : ''}`}
                    />
                    {isExpanded ? 'Hide guide & case study' : 'Why it works, case study & pitfalls'}
                  </button>
                  {entry.source && (
                    <a
                      href={entry.source.url}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 text-xs text-[var(--ink-subtle)] hover:text-[var(--accent)]"
                    >
                      {entry.source.creator} · {entry.source.label}
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  )}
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
                    <div className="pt-3 mt-1 border-t border-[var(--ring)] space-y-3 text-xs leading-relaxed text-[var(--ink-muted)]">
                      <div>
                        <strong className="text-[var(--ink)] font-semibold">When to use:</strong> {entry.whenToUse}
                      </div>
                      <div>
                        <strong className="text-[var(--ink)] font-semibold">Why it works:</strong> {entry.whyItWorks}
                      </div>
                      {entry.caseStudy && (
                        <div className="p-3 rounded-xl bg-[var(--surface-subtle)] shadow-[inset_0_0_0_1px_var(--ring)] text-[var(--ink)]">
                          <strong className="font-semibold">Benchmark / Case study:</strong> {entry.caseStudy}
                        </div>
                      )}
                      {entry.recommendedSkills && (
                        <div className="space-y-1">
                          <strong className="text-[var(--ink)] font-semibold">Recommended skills:</strong>
                          <ul className="space-y-0.5 pl-4 list-disc">
                            {entry.recommendedSkills.map((s) => (
                              <li key={s}>{s}</li>
                            ))}
                          </ul>
                        </div>
                      )}
                      <div className="space-y-1">
                        <strong className="text-[var(--ink)] font-semibold">Pitfalls to avoid:</strong>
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
