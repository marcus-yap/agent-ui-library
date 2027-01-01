import { useEffect, useMemo, useState } from 'react';
import { ArrowUpRight, Check, ChevronDown, Copy, Plus } from 'lucide-react';
import type { WebsiteCategoryId, WebsiteEntry } from '../types/catalog';
import { WEBSITE_CATEGORIES } from '../data/categories';
import { rankWebsites } from '../utils/smartSearch';
import { ClearableSearchInput } from './ClearableSearchInput';

interface WebsitesViewProps {
  websites: WebsiteEntry[];
  focusedWebsiteId?: string | null;
  selectedWebsiteIds?: Set<string>;
  onToggleBrandWebsite?: (id: string) => void;
  onOpenPattern: (id: string) => void;
}

function CopyStylePromptButton({ prompt }: { prompt: string }) {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(prompt);
    } catch {
      const ta = document.createElement('textarea');
      ta.value = prompt;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      ta.remove();
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1600);
  };

  return (
    <button
      type="button"
      onClick={copy}
      className="h-8 px-3 rounded-full bg-[var(--surface-subtle)] hover:bg-[var(--surface-hover)] text-[12px] font-medium text-[var(--ink)] inline-flex items-center gap-1.5 active:scale-[0.97] transition-[background-color,transform] duration-150 cursor-pointer shrink-0"
    >
      <span className="relative w-3.5 h-3.5 flex items-center justify-center shrink-0">
        <Copy
          className={`w-3.5 h-3.5 absolute transition-[opacity,transform,filter] duration-[180ms] ease-out ${
            copied ? 'opacity-0 scale-75 blur-[3px]' : 'opacity-100 scale-100 blur-0'
          }`}
        />
        <Check
          className={`w-3.5 h-3.5 absolute text-emerald-700 dark:text-emerald-400 transition-[opacity,transform,filter] duration-[180ms] ease-out ${
            copied ? 'opacity-100 scale-100 blur-0' : 'opacity-0 scale-75 blur-[3px]'
          }`}
        />
      </span>
      <span className={copied ? 'text-emerald-700 dark:text-emerald-400' : ''}>
        {copied ? 'Prompt copied' : 'Copy style prompt'}
      </span>
    </button>
  );
}

function WebsitePreviewStage({ site }: { site: WebsiteEntry }) {
  const [imgStatus, setImgStatus] = useState<'loading' | 'loaded' | 'error'>('loading');
  const { bg, surface, accent, ink } = site.palette;

  return (
    <div
      className="relative aspect-[16/10] w-full rounded-[16px] overflow-hidden shadow-[0_0_0_0.5px_var(--ring),0_4px_18px_-10px_rgba(0,0,0,0.12)]"
      style={{ backgroundColor: bg }}
    >
      {/* Bespoke miniature browser-window placeholder rendered in site.palette */}
      <div
        aria-hidden="true"
        className="absolute inset-0 flex flex-col p-4 sm:p-5 select-none"
        style={{ backgroundColor: bg, color: ink }}
      >
        {/* Window chrome bar */}
        <div className="flex items-center gap-2 pb-3 mb-3" style={{ borderBottom: `1px solid ${ink}18` }}>
          <div className="flex items-center gap-1.5 shrink-0">
            <span className="w-2 h-2 rounded-full" style={{ backgroundColor: `${ink}24` }} />
            <span className="w-2 h-2 rounded-full" style={{ backgroundColor: `${ink}24` }} />
            <span className="w-2 h-2 rounded-full" style={{ backgroundColor: `${ink}24` }} />
          </div>
          <div
            className="flex-1 max-w-[68%] h-4 rounded-full px-2.5 flex items-center text-[9.5px] font-mono truncate mx-auto"
            style={{ backgroundColor: `${ink}0D`, color: `${ink}99` }}
          >
            {site.domain}
          </div>
          <span className="w-8 shrink-0" />
        </div>

        {/* Abstract miniature layout wireframe */}
        <div className="flex-1 grid grid-cols-12 gap-3 items-stretch min-h-0">
          <div className="col-span-7 flex flex-col justify-center gap-2 min-w-0">
            <span
              className="h-2.5 w-12 rounded-full"
              style={{ backgroundColor: accent, opacity: 0.9 }}
            />
            <div className="font-display text-[17px] sm:text-[19px] font-semibold tracking-[-0.03em] leading-[1.1] truncate">
              {site.name}
            </div>
            <div className="space-y-1.5 pt-0.5">
              <div className="h-1.5 rounded-full w-11/12" style={{ backgroundColor: `${ink}22` }} />
              <div className="h-1.5 rounded-full w-3/4" style={{ backgroundColor: `${ink}16` }} />
            </div>
            <div className="flex items-center gap-1.5 pt-1.5">
              <span
                className="h-5 px-2.5 rounded-full inline-flex items-center text-[9px] font-semibold"
                style={{ backgroundColor: accent, color: accent.toLowerCase() === '#ffffff' || accent.toLowerCase() === '#ededed' || accent.toLowerCase() === '#facc15' ? '#111111' : '#FFFFFF' }}
              >
                Explore
              </span>
              <span
                className="h-5 px-2 rounded-full"
                style={{ backgroundColor: `${ink}12`, width: '34px' }}
              />
            </div>
          </div>

          <div
            className="col-span-5 rounded-[10px] p-2.5 flex flex-col justify-between min-h-0"
            style={{ backgroundColor: surface, border: `1px solid ${ink}14` }}
          >
            <div className="flex items-center justify-between gap-1">
              <span className="h-2 w-10 rounded-full" style={{ backgroundColor: `${ink}20` }} />
              <span className="w-2 h-2 rounded-full" style={{ backgroundColor: accent }} />
            </div>
            <div className="space-y-1.5">
              <div className="h-7 rounded-[6px]" style={{ backgroundColor: `${ink}0A` }} />
              <div className="grid grid-cols-2 gap-1.5">
                <div className="h-4 rounded-[5px]" style={{ backgroundColor: `${accent}24` }} />
                <div className="h-4 rounded-[5px]" style={{ backgroundColor: `${ink}0F` }} />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Live Vercel OG / thumbnail preview (gracefully hidden on error or local preview) */}
      {imgStatus !== 'error' && (
        <img
          src={`/api/preview?id=${encodeURIComponent(site.id)}`}
          alt={`${site.name} preview`}
          loading="lazy"
          decoding="async"
          onLoad={() => setImgStatus('loaded')}
          onError={() => setImgStatus('error')}
          className={`absolute inset-0 w-full h-full object-cover object-top transition-opacity duration-300 ease-out ${
            imgStatus === 'loaded' ? 'opacity-100' : 'opacity-0'
          }`}
        />
      )}
    </div>
  );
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
  const [highlightedId, setHighlightedId] = useState<string | null>(null);

  useEffect(() => {
    if (!focusedWebsiteId) return;
    setCat('all');
    setQuery('');
    setHighlightedId(focusedWebsiteId);
    const scrollTarget = () => {
      const el = document.getElementById(`website-${focusedWebsiteId}`);
      if (!el) return;
      const top = el.getBoundingClientRect().top + window.scrollY - 96;
      window.scrollTo({ top: Math.max(0, top), behavior: 'smooth' });
    };
    const r1 = window.requestAnimationFrame(() => window.requestAnimationFrame(scrollTarget));
    const t1 = window.setTimeout(scrollTarget, 180);
    const tClear = window.setTimeout(
      () => setHighlightedId((curr) => (curr === focusedWebsiteId ? null : curr)),
      1400,
    );
    return () => {
      window.cancelAnimationFrame(r1);
      window.clearTimeout(t1);
      window.clearTimeout(tClear);
    };
  }, [focusedWebsiteId]);

  const filtered = useMemo(() => {
    const scoped = cat === 'all' ? websites : websites.filter((site) => site.category === cat);
    return rankWebsites(scoped, query).map((m) => m.item);
  }, [websites, cat, query]);

  const counts = useMemo(() => {
    const map: Record<string, number> = {};
    for (const s of websites) map[s.category] = (map[s.category] ?? 0) + 1;
    return map;
  }, [websites]);

  return (
    <div className="space-y-7">
      {/* Header matching other workspace views */}
      <div className="pb-5 border-b border-[var(--ring)] flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div className="space-y-1 min-w-0">
          <div className="flex flex-wrap items-baseline gap-2.5">
            <h2 className="font-display text-[22px] sm:text-[26px] font-semibold tracking-[-0.025em] leading-tight text-[var(--ink)]">
              Websites
            </h2>
            <span className="text-[13px] text-[var(--ink-subtle)] tabular-nums">
              {cat !== 'all' || query.trim() ? `${filtered.length} of ${websites.length}` : websites.length}
            </span>
          </div>
          <p className="text-[13.5px] text-[var(--ink-muted)]">
            Real sites to study and reference.
          </p>
        </div>

        <ClearableSearchInput
          value={query}
          onChange={setQuery}
          placeholder="Filter site, pattern, tag…"
          ariaLabel="Filter exemplar websites"
          className="h-9 w-full sm:w-64 shrink-0"
        />
      </div>

      {/* Category Filter Capsules */}
      <div className="flex flex-wrap gap-1.5" role="group" aria-label="Filter websites by category">
        <button
          type="button"
          onClick={() => setCat('all')}
          className={`px-3.5 py-1.5 rounded-full text-[12.5px] font-medium transition-colors cursor-pointer ${
            cat === 'all'
              ? 'bg-[var(--ink)] text-[var(--bg)]'
              : 'bg-[var(--surface-subtle)] text-[var(--ink-muted)] hover:text-[var(--ink)]'
          }`}
        >
          All <span className="opacity-70 tabular-nums ml-1">{websites.length}</span>
        </button>
        {WEBSITE_CATEGORIES.map((c) => (
          <button
            key={c.id}
            type="button"
            title={c.description}
            onClick={() => setCat(c.id)}
            className={`px-3.5 py-1.5 rounded-full text-[12.5px] font-medium transition-colors cursor-pointer ${
              cat === c.id
                ? 'bg-[var(--ink)] text-[var(--bg)]'
                : 'bg-[var(--surface-subtle)] text-[var(--ink-muted)] hover:text-[var(--ink)]'
            }`}
          >
            {c.label} <span className="opacity-70 tabular-nums ml-1">{counts[c.id] ?? 0}</span>
          </button>
        ))}
      </div>

      {/* Website Specimen Grid */}
      {filtered.length === 0 ? (
        <div className="rounded-[18px] bg-[var(--surface-subtle)] py-16 text-center space-y-2.5">
          <p className="font-display text-lg font-semibold text-[var(--ink)]">No matching websites</p>
          <p className="text-[13px] text-[var(--ink-muted)]">
            Clear your search or switch category to browse all {websites.length} sites.
          </p>
          <button
            type="button"
            onClick={() => {
              setCat('all');
              setQuery('');
            }}
            className="mt-2 px-4 py-1.5 rounded-full bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-white text-xs font-medium cursor-pointer"
          >
            Clear filters
          </button>
        </div>
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-x-7 gap-y-11">
          {filtered.map((site) => (
            <article
              key={site.id}
              id={`website-${site.id}`}
              className={`group flex flex-col gap-3.5 min-w-0 rounded-[16px] ${
                highlightedId === site.id ? 'focus-highlight' : ''
              }`}
            >
              <a
                href={site.url}
                target="_blank"
                rel="noreferrer"
                aria-label={`Open ${site.name}`}
                className="block transition-transform duration-200 ease-out group-hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] rounded-[16px]"
              >
                <WebsitePreviewStage site={site} />
              </a>

              {/* Unboxed Editorial Caption */}
              <div className="flex flex-col flex-1 gap-2.5 min-w-0">
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0">
                    <h3 className="font-display text-[16px] font-semibold tracking-[-0.018em] text-[var(--ink)] truncate">
                      {site.name}
                    </h3>
                    <div className="flex items-center gap-2 mt-0.5">
                      <span className="text-[11.5px] font-mono text-[var(--ink-subtle)] truncate">
                        {site.domain}
                      </span>
                      <span className="inline-flex items-center gap-1 shrink-0" aria-label="Color palette">
                        {[site.palette.bg, site.palette.surface, site.palette.accent, site.palette.ink].map(
                          (hex, i) => (
                            <span
                              key={`${hex}-${i}`}
                              title={hex}
                              className="w-2.5 h-2.5 rounded-full shadow-[inset_0_0_0_0.5px_rgba(128,128,128,0.45)]"
                              style={{ backgroundColor: hex }}
                            />
                          ),
                        )}
                      </span>
                    </div>
                  </div>
                  <a
                    href={site.url}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-0.5 text-[12px] font-medium text-[var(--accent-text)] hover:underline shrink-0 pt-0.5"
                  >
                    Visit
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                </div>

                <p className="text-[13px] leading-[1.45] text-[var(--ink-muted)] line-clamp-1">
                  {site.summary}
                </p>

                {/* Clickable Notable Pattern Chips */}
                <div className="flex flex-wrap gap-1.5 pt-0.5">
                  {site.notablePatterns.map((patternId) => (
                    <button
                      key={patternId}
                      type="button"
                      onClick={() => onOpenPattern(patternId)}
                      className="px-2 py-0.5 rounded-md bg-[var(--surface-subtle)] hover:bg-[var(--accent-soft)] text-[10.5px] font-mono text-[var(--ink-muted)] hover:text-[var(--accent-text)] transition-colors cursor-pointer"
                    >
                      {patternId}
                    </button>
                  ))}
                </div>

                <details className="group/notes pt-0.5 text-[12px] text-[var(--ink-muted)]">
                  <summary className="inline-flex items-center gap-1 text-[11.5px] font-medium text-[var(--ink-subtle)] hover:text-[var(--ink)] cursor-pointer list-none select-none">
                    <span>Craft breakdown</span>
                    <ChevronDown className="w-3 h-3 transition-transform duration-150 group-open/notes:rotate-180" />
                  </summary>
                  <div className="mt-2.5 p-3 rounded-xl bg-[var(--surface-subtle)] space-y-2.5 text-[11.5px] leading-[1.45]">
                    <dl className="space-y-2">
                      <div>
                        <dt className="font-semibold text-[var(--ink)]">Typography</dt>
                        <dd className="text-[var(--ink-muted)] mt-0.5">{site.breakdown.typography}</dd>
                      </div>
                      <div>
                        <dt className="font-semibold text-[var(--ink)]">Surfaces</dt>
                        <dd className="text-[var(--ink-muted)] mt-0.5">{site.breakdown.surfaces}</dd>
                      </div>
                      <div>
                        <dt className="font-semibold text-[var(--ink)]">Signature detail</dt>
                        <dd className="text-[var(--ink-muted)] mt-0.5">{site.breakdown.signatureDetail}</dd>
                      </div>
                      <div>
                        <dt className="font-semibold text-amber-700 dark:text-amber-400">Avoid copying</dt>
                        <dd className="text-[var(--ink-muted)] mt-0.5">{site.breakdown.avoidCopying}</dd>
                      </div>
                    </dl>
                    <ul className="pt-2 border-t border-[var(--ring)] space-y-1 text-[11.5px] leading-[1.45]">
                      {site.whatToStudy.map((point) => (
                        <li key={point} className="flex items-start gap-2">
                          <span
                            aria-hidden="true"
                            className="mt-[6px] w-1 h-1 rounded-full bg-[var(--ink-subtle)] shrink-0"
                          />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </details>

                <div className="pt-1.5 mt-auto flex flex-wrap items-center gap-1.5">
                  <CopyStylePromptButton prompt={site.stylePrompt} />
                  {onToggleBrandWebsite && (
                    <button
                      type="button"
                      onClick={() => onToggleBrandWebsite(site.id)}
                      aria-pressed={selectedWebsiteIds?.has(site.id) ?? false}
                      className={`h-8 px-3 rounded-full text-[12px] font-medium inline-flex items-center gap-1 active:scale-[0.97] transition cursor-pointer ${
                        selectedWebsiteIds?.has(site.id)
                          ? 'bg-[var(--accent-soft)] text-[var(--accent-text)]'
                          : 'bg-[var(--surface-subtle)] hover:bg-[var(--surface-hover)] text-[var(--ink-muted)] hover:text-[var(--ink)]'
                      }`}
                    >
                      {selectedWebsiteIds?.has(site.id) ? (
                        <Check className="w-3.5 h-3.5" />
                      ) : (
                        <Plus className="w-3.5 h-3.5" />
                      )}
                      <span>{selectedWebsiteIds?.has(site.id) ? 'In brand' : 'Brand'}</span>
                    </button>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
