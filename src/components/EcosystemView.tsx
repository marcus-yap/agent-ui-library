import { useEffect, useMemo, useState } from 'react';
import { Check, Copy, ExternalLink } from 'lucide-react';
import { ECOSYSTEM_CATEGORIES, PLATFORMS } from '../data/categories';
import type { EcosystemCategoryId, EcosystemResource, Platform } from '../types/catalog';
import { rankEcosystem } from '../utils/smartSearch';
import { ClearableSearchInput } from './ClearableSearchInput';

interface EcosystemViewProps {
  resources: EcosystemResource[];
  focusedEcosystemId?: string | null;
}

export function EcosystemView({ resources, focusedEcosystemId }: EcosystemViewProps) {
  const [cat, setCat] = useState<'all' | EcosystemCategoryId>('all');
  const [platform, setPlatform] = useState<'all' | Platform>('all');
  const [query, setQuery] = useState('');
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [highlightedId, setHighlightedId] = useState<string | null>(null);

  useEffect(() => {
    if (!focusedEcosystemId) return;
    setCat('all');
    setPlatform('all');
    setQuery('');
    setHighlightedId(focusedEcosystemId);
    const scrollTarget = () => {
      const el = document.getElementById(`eco-${focusedEcosystemId}`);
      if (!el) return;
      const top = el.getBoundingClientRect().top + window.scrollY - 96;
      window.scrollTo({ top: Math.max(0, top), behavior: 'smooth' });
    };
    const r1 = window.requestAnimationFrame(() => window.requestAnimationFrame(scrollTarget));
    const t1 = window.setTimeout(scrollTarget, 180);
    const tClear = window.setTimeout(
      () => setHighlightedId((curr) => (curr === focusedEcosystemId ? null : curr)),
      1400,
    );
    return () => {
      window.cancelAnimationFrame(r1);
      window.clearTimeout(t1);
      window.clearTimeout(tClear);
    };
  }, [focusedEcosystemId]);

  const filtered = useMemo(() => {
    const scoped = resources.filter((r) => {
      if (cat !== 'all' && r.category !== cat) return false;
      if (platform !== 'all' && !r.platforms.includes(platform)) return false;
      return true;
    });
    return rankEcosystem(scoped, query).map((m) => m.item);
  }, [resources, cat, platform, query]);

  const copyRef = async (r: EcosystemResource) => {
    try {
      await navigator.clipboard.writeText(r.installOrRef);
    } catch {
      const ta = document.createElement('textarea');
      ta.value = r.installOrRef;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      ta.remove();
    }
    setCopiedId(r.id);
    window.setTimeout(() => setCopiedId((c) => (c === r.id ? null : c)), 1500);
  };

  return (
    <div className="space-y-6">
      <div className="pb-5 border-b border-[var(--ring)] flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div className="space-y-1 min-w-0">
          <div className="flex flex-wrap items-baseline gap-2.5">
            <h2 className="font-display text-[22px] sm:text-[26px] font-semibold tracking-[-0.025em] leading-tight text-[var(--ink)]">
              Tools
            </h2>
            <span className="text-[13px] text-[var(--ink-subtle)] tabular-nums">
              {cat !== 'all' || platform !== 'all' || query.trim() ? `${filtered.length} of ${resources.length}` : resources.length}
            </span>
          </div>
          <p className="text-[13.5px] text-[var(--ink-muted)]">
            Libraries, skills, and official HIGs.
          </p>
        </div>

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
              {resources.length}
            </span>
          </button>
          {ECOSYSTEM_CATEGORIES.map((c) => {
            const count = resources.filter((r) => r.category === c.id).length;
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

      {/* Single Level-2 category bar (platform moved to inline dropdown) */}

      {filtered.length === 0 ? (
        <div className="rounded-[18px] bg-[var(--surface-subtle)] py-16 text-center space-y-2.5">
          <p className="font-display text-lg font-semibold text-[var(--ink)]">No matching tools</p>
          <p className="text-[13px] text-[var(--ink-muted)]">Clear your search, platform, or category filter.</p>
          <button
            type="button"
            onClick={() => {
              setCat('all');
              setPlatform('all');
              setQuery('');
            }}
            className="mt-2 px-4 py-1.5 rounded-full bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-[var(--on-accent)] text-xs font-medium cursor-pointer"
          >
            Clear filters
          </button>
        </div>
      ) : (
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-8 pt-1">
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
                  onClick={() => copyRef(r)}
                  title={r.installOrRef}
                  className="h-7 px-2 rounded-md hover:bg-[var(--surface-hover)] text-[11px] font-medium text-[var(--ink-muted)] hover:text-[var(--ink)] inline-flex items-center gap-1 active:scale-[0.96] transition-[background-color,color,transform] duration-150 cursor-pointer"
                >
                  <span className="relative w-3 h-3 flex items-center justify-center shrink-0">
                    <Copy
                      className={`w-3 h-3 absolute transition-[opacity,transform,filter] duration-[180ms] ease-out ${
                        copiedId === r.id
                          ? 'opacity-0 scale-75 blur-[3px]'
                          : 'opacity-100 scale-100 blur-0'
                      }`}
                    />
                    <Check
                      className={`w-3 h-3 absolute text-emerald-700 dark:text-emerald-400 transition-[opacity,transform,filter] duration-[180ms] ease-out ${
                        copiedId === r.id
                          ? 'opacity-100 scale-100 blur-0'
                          : 'opacity-0 scale-75 blur-[3px]'
                      }`}
                    />
                  </span>
                  <span className={copiedId === r.id ? 'text-emerald-700 dark:text-emerald-400' : ''}>
                    {copiedId === r.id ? 'Copied' : 'Copy ref'}
                  </span>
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
