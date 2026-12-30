import { useEffect, useRef, useState } from 'react';
import { Check, Code2, Copy } from 'lucide-react';
import type { CatalogItem } from '../types/catalog';
import { DEMO_REGISTRY } from '../demos/registry';

interface PatternCardProps {
  item: CatalogItem;
  onOpenDetail: (item: CatalogItem) => void;
}

export function PatternCard({ item, onOpenDetail }: PatternCardProps) {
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
      // Fallback for non-secure preview contexts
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
    <article className="card-shell rounded-[18px] p-3 flex flex-col gap-3 transition-shadow duration-150 hover:shadow-[0_0_0_1px_var(--ring-strong),0_8px_24px_-14px_rgba(0,0,0,0.18)]">
      {/* Live isolated stage (concentric radius: 18px outer - 12px pad -> 10px min inner visual balance) */}
      <div className="relative h-48 rounded-[10px] stage-surface overflow-hidden flex items-center justify-center">
        {Demo ? (
          <Demo />
        ) : (
          <span className="text-xs text-[var(--ink-subtle)]">Demo missing</span>
        )}

        {item.renderMode === 'canvas' && (
          <span className="absolute top-2 left-2 px-1.5 py-0.5 rounded-md bg-[var(--surface)]/90 shadow-[0_0_0_1px_var(--ring)] text-[10px] font-medium text-[var(--ink-muted)] pointer-events-none">
            Canvas
          </span>
        )}
        {item.category !== 'anti-patterns' && (
          <span className="absolute bottom-2 right-2 px-1.5 py-0.5 rounded-md bg-[var(--surface)]/85 shadow-[0_0_0_1px_var(--ring)] text-[10px] text-[var(--ink-subtle)] pointer-events-none">
            {item.interactionHint}
          </span>
        )}
      </div>

      {/* Text meta */}
      <div className="px-1 flex-1 flex flex-col gap-1.5">
        <div className="flex items-start justify-between gap-2">
          <h3 className="text-[14px] font-semibold tracking-[-0.01em] text-[var(--ink)] leading-snug">
            {item.title}
          </h3>
          {item.origin === 'curated' && (
            <span className="text-[10px] font-medium text-[var(--accent)] shrink-0 mt-0.5">
              Added
            </span>
          )}
        </div>
        <p className="text-[12.5px] leading-relaxed text-[var(--ink-muted)] text-pretty">
          {item.summary}
        </p>
      </div>

      {/* Actions */}
      <div className="px-1 pt-1 flex items-center gap-2">
        <button
          type="button"
          onClick={copyPrompt}
          className="flex-1 h-8 px-2.5 rounded-lg bg-[var(--surface-subtle)] hover:bg-zinc-200/80 dark:hover:bg-zinc-800 text-[11.5px] font-medium text-[var(--ink)] inline-flex items-center justify-center gap-1.5 active:scale-[0.97] transition cursor-pointer"
        >
          {copied ? (
            <>
              <Check className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
              <span className="text-emerald-700 dark:text-emerald-400">Copied</span>
            </>
          ) : (
            <>
              <Copy className="w-3.5 h-3.5 text-[var(--ink-muted)]" />
              <span>Copy prompt</span>
            </>
          )}
        </button>
        <button
          type="button"
          onClick={() => onOpenDetail(item)}
          className="h-8 px-2.5 rounded-lg bg-[var(--surface)] shadow-[0_0_0_1px_var(--ring-strong)] hover:bg-[var(--surface-subtle)] text-[11.5px] font-medium text-[var(--ink)] inline-flex items-center gap-1.5 active:scale-[0.97] transition cursor-pointer"
        >
          <Code2 className="w-3.5 h-3.5 text-[var(--ink-muted)]" />
          <span>Code</span>
        </button>
      </div>
    </article>
  );
}
