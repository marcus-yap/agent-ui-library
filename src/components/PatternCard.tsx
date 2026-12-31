import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Check, Copy, Plus } from 'lucide-react';
import type { CatalogItem } from '../types/catalog';
import { DEMO_REGISTRY } from '../demos/registry';

interface PatternCardProps {
  item: CatalogItem;
  inPack: boolean;
  onTogglePack: (id: string) => void;
  onOpenDetail: (item: CatalogItem) => void;
  matchHint?: string | null;
  highlighted?: boolean;
}

export function PatternCard({ item, inPack, onTogglePack, onOpenDetail, matchHint, highlighted = false }: PatternCardProps) {
  const [copied, setCopied] = useState(false);
  const timerRef = useRef<number | null>(null);
  const Demo = DEMO_REGISTRY[item.id];

  useEffect(() => () => {
    if (timerRef.current !== null) clearTimeout(timerRef.current);
  }, []);

  const copyPrompt = async () => {
    try {
      await navigator.clipboard.writeText(item.prompt);
    } catch {
      const ta = document.createElement('textarea');
      ta.value = item.prompt;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      ta.remove();
    }
    setCopied(true);
    if (timerRef.current !== null) clearTimeout(timerRef.current);
    timerRef.current = window.setTimeout(() => setCopied(false), 1500);
  };

  return (
    <article
      id={`pattern-${item.id}`}
      className={`group flex flex-col gap-3 rounded-[18px] scroll-mt-24 ${highlighted ? 'focus-highlight' : ''}`}
    >
      {/* Smooth satin Apple HIG showcase stage */}
      <div className="relative h-52 rounded-[18px] specimen-stage overflow-hidden flex items-center justify-center">
        {Demo ? (
          <Demo />
        ) : (
          <span className="text-xs text-[var(--ink-subtle)]">Demo missing</span>
        )}

        {item.renderMode === 'canvas' && (
          <span className="absolute top-3 left-3 px-2 py-0.5 rounded-full bg-[var(--surface)]/92 backdrop-blur-sm shadow-[0_0_0_1px_var(--ring)] text-[10.5px] font-medium text-[var(--ink-muted)] pointer-events-none">
            Canvas
          </span>
        )}
        {item.category !== 'anti-patterns' && (
          <span className="absolute bottom-3 right-3 px-2 py-0.5 rounded-full bg-[var(--surface)]/92 backdrop-blur-sm shadow-[0_0_0_1px_var(--ring)] text-[10.5px] text-[var(--ink-subtle)] opacity-65 group-hover:opacity-100 transition-opacity duration-150 pointer-events-none">
            {item.interactionHint}
          </span>
        )}
      </div>

      {/* Unboxed SF Pro editorial caption */}
      <div className="flex flex-col gap-1.5 px-0.5">
        <div className="flex items-start justify-between gap-2 pt-0.5">
          <button
            type="button"
            onClick={() => onOpenDetail(item)}
            className="font-display text-left text-[15px] font-semibold tracking-[-0.015em] text-[var(--ink)] hover:text-[var(--accent-text)] transition-colors duration-150 leading-snug cursor-pointer"
          >
            {item.title}
          </button>

          <div className="flex items-center gap-0.5 shrink-0 -mt-0.5 -mr-1.5">
            <button
              type="button"
              onClick={copyPrompt}
              title="Copy agent prompt"
              className="h-7 px-2 rounded-full hover:bg-[var(--surface-subtle)] text-[11.5px] font-medium text-[var(--ink-muted)] hover:text-[var(--ink)] inline-flex items-center gap-1 active:scale-[0.96] transition-[background-color,color,transform] duration-150 cursor-pointer"
            >
              <span className="relative w-3 h-3 flex items-center justify-center shrink-0">
                <Copy
                  className={`w-3 h-3 absolute transition-[opacity,transform,filter] duration-[180ms] ease-out ${
                    copied
                      ? 'opacity-0 scale-75 blur-[3px]'
                      : 'opacity-100 scale-100 blur-0'
                  }`}
                />
                <Check
                  className={`w-3 h-3 absolute text-emerald-700 dark:text-emerald-400 transition-[opacity,transform,filter] duration-[180ms] ease-out ${
                    copied
                      ? 'opacity-100 scale-100 blur-0'
                      : 'opacity-0 scale-75 blur-[3px]'
                  }`}
                />
              </span>
              <span className={copied ? 'text-emerald-700 dark:text-emerald-400' : ''}>
                {copied ? 'Copied' : 'Copy'}
              </span>
            </button>

            <button
              type="button"
              onClick={() => onTogglePack(item.id)}
              aria-pressed={inPack}
              title={inPack ? 'Remove from brand bag' : 'Add to brand bag'}
              className={`h-7 px-2 rounded-full text-[11.5px] font-medium inline-flex items-center gap-1 active:scale-[0.96] transition-[background-color,color,transform] duration-150 cursor-pointer ${
                inPack
                  ? 'bg-[var(--accent-soft)] text-[var(--accent-text)]'
                  : 'text-[var(--ink-muted)] hover:bg-[var(--surface-subtle)] hover:text-[var(--ink)]'
              }`}
            >
              {inPack ? <Check className="w-3 h-3" /> : <Plus className="w-3 h-3" />}
              <span>{inPack ? 'In brand' : 'Brand'}</span>
            </button>

            <button
              type="button"
              onClick={() => onOpenDetail(item)}
              aria-label={`Inspect ${item.title}`}
              title="Open details & code"
              className="w-7 h-7 rounded-full hover:bg-[var(--surface-subtle)] text-[var(--ink-subtle)] hover:text-[var(--ink)] inline-flex items-center justify-center active:scale-[0.96] transition-[background-color,color,transform] duration-150 cursor-pointer"
            >
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        <p className="text-[13.5px] leading-[1.47] tracking-[-0.006em] text-[var(--ink-muted)] text-pretty">
          {item.summary}
        </p>

        {matchHint && (
          <div className="pt-0.5">
            <span className="inline-flex items-center px-2 py-0.5 rounded-full bg-[var(--accent-soft)] text-[10.5px] font-medium text-[var(--accent-text)]">
              {matchHint}
            </span>
          </div>
        )}

        <div className="pt-0.5 flex items-center justify-between gap-2 text-[11.5px] text-[var(--ink-subtle)]">
          <span className="capitalize truncate">
            {item.platforms && item.platforms.length > 0
              ? item.platforms.slice(0, 3).join(' · ')
              : 'Web'}
          </span>
          <span className="font-mono text-[10.5px] truncate max-w-[55%] opacity-75">{item.id}</span>
        </div>
      </div>
    </article>
  );
}
