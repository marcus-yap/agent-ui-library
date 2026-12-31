import { useMemo, useState } from 'react';
import { Check, Copy, ExternalLink, Search } from 'lucide-react';
import { ECOSYSTEM_CATEGORIES, PLATFORMS } from '../data/categories';
import type { EcosystemCategoryId, EcosystemResource, Platform } from '../types/catalog';

interface EcosystemViewProps {
  resources: EcosystemResource[];
}

export function EcosystemView({ resources }: EcosystemViewProps) {
  const [cat, setCat] = useState<'all' | EcosystemCategoryId>('all');
  const [platform, setPlatform] = useState<'all' | Platform>('all');
  const [query, setQuery] = useState('');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return resources.filter((r) => {
      if (cat !== 'all' && r.category !== cat) return false;
      if (platform !== 'all' && !r.platforms.includes(platform)) return false;
      if (!q) return true;
      return (
        r.name.toLowerCase().includes(q) ||
        r.summary.toLowerCase().includes(q) ||
        r.bestFor.toLowerCase().includes(q) ||
        r.agentUsage.toLowerCase().includes(q) ||
        r.tags.some((t) => t.toLowerCase().includes(q))
      );
    });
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
    <div className="space-y-5">
      <div className="space-y-1">
        <h2 className="text-xl font-semibold tracking-tight text-[var(--ink)]">
          Agent UI Ecosystem & Inspiration Directory
        </h2>
        <p className="text-xs sm:text-sm text-[var(--ink-muted)] max-w-2xl text-pretty">
          Curated copy-paste component libraries, frontend agent skills, motion guides, official mobile/desktop HIGs, and production inspiration archives — with notes on how to pair each with AI coding agents.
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
          All <span className="opacity-70 tabular-nums ml-0.5">{resources.length}</span>
        </button>
        {ECOSYSTEM_CATEGORIES.map((c) => {
          const count = resources.filter((r) => r.category === c.id).length;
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

      {/* Search & Platform filter */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="relative flex-1 max-w-sm">
          <Search className="w-3.5 h-3.5 text-[var(--ink-subtle)] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search libraries, skills, or HIGs…"
            aria-label="Search ecosystem"
            spellCheck={false}
            className="w-full h-9 pl-8 pr-3 rounded-lg bg-[var(--surface)] shadow-[0_0_0_1px_var(--ring)] text-base sm:text-xs text-[var(--ink)] placeholder:text-[var(--ink-subtle)] outline-none focus:shadow-[0_0_0_2px_var(--accent)]"
          />
        </div>

        <div className="flex items-center gap-1 text-[11px] font-medium">
          <button
            type="button"
            onClick={() => setPlatform('all')}
            className={`px-2.5 py-1 rounded-md cursor-pointer ${
              platform === 'all' ? 'bg-[var(--accent-soft)] text-[var(--accent)]' : 'text-[var(--ink-muted)] hover:text-[var(--ink)]'
            }`}
          >
            All platforms
          </button>
          {PLATFORMS.map((p) => (
            <button
              key={p.id}
              type="button"
              onClick={() => setPlatform(p.id)}
              className={`px-2.5 py-1 rounded-md cursor-pointer ${
                platform === p.id ? 'bg-[var(--accent-soft)] text-[var(--accent)]' : 'text-[var(--ink-muted)] hover:text-[var(--ink)]'
              }`}
            >
              {p.label}
            </button>
          ))}
        </div>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {filtered.map((r) => (
          <article key={r.id} className="card-shell card-interactive rounded-[20px] p-4 flex flex-col gap-3">
            <div className="space-y-1">
              <div className="flex items-start justify-between gap-2">
                <h3 className="text-[14px] font-semibold text-[var(--ink)]">{r.name}</h3>
                <span className="text-[10.5px] text-[var(--ink-subtle)] shrink-0">{r.pricing}</span>
              </div>
              <p className="text-[12.5px] leading-relaxed text-[var(--ink-muted)] text-pretty">
                {r.summary}
              </p>
            </div>

            <div className="space-y-1.5 text-[11.5px] leading-snug text-[var(--ink-muted)] flex-1">
              <div>
                <strong className="text-[var(--ink)] font-medium">Best for:</strong> {r.bestFor}
              </div>
              <div>
                <strong className="text-[var(--ink)] font-medium">With AI agents:</strong> {r.agentUsage}
              </div>
              <div className="text-[10.5px] text-[var(--ink-subtle)] capitalize">
                Platforms: {r.platforms.join(' · ')}
              </div>
            </div>

            <div className="pt-2 border-t border-[var(--ring)] flex items-center gap-2">
              <button
                type="button"
                onClick={() => copyRef(r)}
                title={r.installOrRef}
                className="flex-1 h-8 px-2.5 rounded-lg bg-[var(--surface-subtle)] hover:bg-[var(--surface-hover)] text-[11px] font-medium text-[var(--ink)] inline-flex items-center justify-center gap-1.5 active:scale-[0.97] transition-[background-color,transform] duration-150 cursor-pointer"
              >
                <span className="relative w-3.5 h-3.5 flex items-center justify-center shrink-0">
                  <Copy
                    className={`w-3.5 h-3.5 absolute text-[var(--ink-muted)] transition-[opacity,transform] duration-[180ms] ease-out ${
                      copiedId === r.id ? 'opacity-0 scale-50' : 'opacity-100 scale-100'
                    }`}
                  />
                  <Check
                    className={`w-3.5 h-3.5 absolute text-emerald-600 dark:text-emerald-400 transition-[opacity,transform] duration-[180ms] ease-out ${
                      copiedId === r.id ? 'opacity-100 scale-100' : 'opacity-0 scale-50'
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
                className="h-8 px-2.5 rounded-lg bg-[var(--surface)] shadow-[0_0_0_1px_var(--ring-strong)] hover:bg-[var(--surface-subtle)] text-[11px] font-medium text-[var(--ink)] inline-flex items-center gap-1 transition"
              >
                Visit
                <ExternalLink className="w-3 h-3 text-[var(--ink-muted)]" />
              </a>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
