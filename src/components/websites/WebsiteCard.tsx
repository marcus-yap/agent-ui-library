import { useState } from 'react';
import { ArrowUpRight, ChevronDown } from 'lucide-react';
import type { WebsiteEntry } from '../../types/catalog';
import { onColor } from '../../utils/contrast';
import { BrandToggleButton } from '../BrandToggleButton';
import { CopyButton } from '../CopyButton';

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
            style={{ backgroundColor: `${ink}0D`, color: `${ink}CC` }}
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
                style={{ backgroundColor: accent, color: onColor(accent) }}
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
          alt=""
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

interface WebsiteCardProps {
  site: WebsiteEntry;
  highlighted: boolean;
  inBrand: boolean;
  onToggleBrand?: (id: string) => void;
  onOpenPattern: (id: string) => void;
}

export function WebsiteCard({ site, highlighted, inBrand, onToggleBrand, onOpenPattern }: WebsiteCardProps) {
  return (
    <article
      id={`website-${site.id}`}
      className={`group flex flex-col gap-3.5 min-w-0 rounded-[16px] ${
        highlighted ? 'focus-highlight' : ''
      }`}
    >
      <a
        href={site.url}
        target="_blank"
        rel="noreferrer"
        className="block transition-transform duration-200 ease-out group-hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] rounded-[16px]"
      >
        <WebsitePreviewStage site={site} />
        <span className="sr-only">Open {site.name}</span>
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
              className="px-2 py-0.5 pointer-coarse:py-1.5 rounded-md bg-[var(--surface-subtle)] hover:bg-[var(--accent-soft)] text-[10.5px] font-mono text-[var(--ink-muted)] hover:text-[var(--accent-text)] transition-colors cursor-pointer"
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
          <CopyButton text={site.stylePrompt} label="Copy style prompt" doneLabel="Prompt copied" />
          {onToggleBrand && <BrandToggleButton selected={inBrand} onClick={() => onToggleBrand(site.id)} />}
        </div>
      </div>
    </article>
  );
}
