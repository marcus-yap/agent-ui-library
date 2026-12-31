import { useEffect, useRef, useState } from 'react';
import { Check, Code2, Copy, Plus } from 'lucide-react';
import type { CatalogItem } from '../types/catalog';
import { DEMO_REGISTRY } from '../demos/registry';

interface PatternCardProps {
  item: CatalogItem;
  inPack: boolean;
  onTogglePack: (id: string) => void;
  onOpenDetail: (item: CatalogItem) => void;
}

export function PatternCard({ item, inPack, onTogglePack, onOpenDetail }: PatternCardProps) {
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
    <article className="card-shell card-interactive group rounded-[20px] p-2.5 flex flex-col gap-3">
      <div className="relative h-48 rounded-[10px] stage-surface overflow-hidden flex items-center justify-center">
        {Demo ? (
          <Demo />
        ) : (
          <span className="text-xs text-[var(--ink-subtle)]">Demo missing</span>
        )}

        {item.renderMode === 'canvas' && (
          <span className="absolute top-2 left-2 px-1.5 py-0.5 rounded-md bg-[var(--surface)]/92 backdrop-blur-sm shadow-[0_0_0_1px_var(--ring)] text-[10px] font-medium text-[var(--ink-muted)] pointer-events-none">
            Canvas
          </span>
        )}
        {item.category !== 'anti-patterns' && (
          <span className="absolute bottom-2 right-2 px-1.5 py-0.5 rounded-md bg-[var(--surface)]/92 backdrop-blur-sm shadow-[0_0_0_1px_var(--ring)] text-[10px] text-[var(--ink-subtle)] opacity-75 group-hover:opacity-100 transition-opacity duration-150 pointer-events-none">
            {item.interactionHint}
          </span>
        )}
      </div>

      <div className="px-1.5 flex-1 flex flex-col gap-1.5">
        <div className="flex items-start justify-between gap-2">
          <h3 className="text-[14px] font-semibold tracking-[-0.01em] text-[var(--ink)] leading-snug">
            {item.title}
          </h3>
          {item.platforms && item.platforms.length > 0 && (
            <span className="text-[10px] text-[var(--ink-subtle)] capitalize shrink-0 mt-0.5">
              {item.platforms.slice(0, 2).join(' · ')}
            </span>
          )}
        </div>
        <p className="text-[12.5px] leading-relaxed text-[var(--ink-muted)] text-pretty">
          {item.summary}
        </p>
      </div>

      <div className="px-1.5 pt-1 flex items-center gap-1.5">
        <button
          type="button"
          onClick={copyPrompt}
          className="flex-1 h-8 px-2 rounded-lg bg-[var(--surface-subtle)] hover:bg-[var(--surface-hover)] text-[11.5px] font-medium text-[var(--ink)] inline-flex items-center justify-center gap-1.5 active:scale-[0.97] transition-[background-color,transform] duration-150 cursor-pointer"
        >
          <span className="relative w-3.5 h-3.5 flex items-center justify-center shrink-0">
            <Copy
              className={`w-3.5 h-3.5 absolute text-[var(--ink-muted)] transition-[opacity,transform] duration-[180ms] ease-out ${
                copied ? 'opacity-0 scale-50' : 'opacity-100 scale-100'
              }`}
            />
            <Check
              className={`w-3.5 h-3.5 absolute text-emerald-600 dark:text-emerald-400 transition-[opacity,transform] duration-[180ms] ease-out ${
                copied ? 'opacity-100 scale-100' : 'opacity-0 scale-50'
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
          title={inPack ? 'Remove from prompt pack' : 'Add to prompt pack'}
          className={`h-8 px-2 rounded-lg text-[11px] font-medium inline-flex items-center gap-1 active:scale-[0.97] transition-[background-color,color,transform] duration-150 cursor-pointer ${
            inPack
              ? 'bg-[var(--accent-soft)] text-[var(--accent)] ring-1 ring-[var(--accent)]/30'
              : 'bg-[var(--surface)] shadow-[0_0_0_1px_var(--ring)] text-[var(--ink-muted)] hover:bg-[var(--surface-hover)] hover:text-[var(--ink)]'
          }`}
        >
          {inPack ? <Check className="w-3 h-3" /> : <Plus className="w-3 h-3" />}
          <span>Pack</span>
        </button>

        <button
          type="button"
          onClick={() => onOpenDetail(item)}
          className="h-8 px-2.5 rounded-lg bg-[var(--surface)] shadow-[0_0_0_1px_var(--ring-strong)] hover:bg-[var(--surface-hover)] text-[11.5px] font-medium text-[var(--ink)] inline-flex items-center gap-1 active:scale-[0.97] transition-[background-color,transform] duration-150 cursor-pointer"
        >
          <Code2 className="w-3.5 h-3.5 text-[var(--ink-muted)]" />
          <span>Details</span>
        </button>
      </div>
    </article>
  );
}
