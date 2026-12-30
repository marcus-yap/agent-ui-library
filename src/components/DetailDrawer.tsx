import { useEffect, useRef, useState } from 'react';
import { Check, Copy, ExternalLink, Plus, X } from 'lucide-react';
import type { CatalogItem } from '../types/catalog';
import { CATEGORY_MAP } from '../data/categories';
import { DEMO_REGISTRY } from '../demos/registry';

interface DetailDrawerProps {
  item: CatalogItem | null;
  inPack: boolean;
  onTogglePack: (id: string) => void;
  onClose: () => void;
}

export function DetailDrawer({ item, inPack, onTogglePack, onClose }: DetailDrawerProps) {
  const [closing, setClosing] = useState(false);
  const [promptMode, setPromptMode] = useState<'quick' | 'verbose'>('quick');
  const [copiedField, setCopiedField] = useState<'prompt' | 'code' | null>(null);
  const timerRef = useRef<number | null>(null);
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);

  const handleClose = () => {
    setClosing(true);
    window.setTimeout(() => {
      setClosing(false);
      onClose();
    }, 135);
  };

  useEffect(() => {
    if (!item) return;
    setClosing(false);
    setPromptMode('quick');
    const focusTimer = window.setTimeout(() => closeBtnRef.current?.focus(), 0);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') handleClose();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      clearTimeout(focusTimer);
      window.removeEventListener('keydown', onKey);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [item]);

  useEffect(() => () => {
    if (timerRef.current !== null) clearTimeout(timerRef.current);
  }, []);

  if (!item) return null;

  const Demo = DEMO_REGISTRY[item.id];
  const cat = CATEGORY_MAP[item.category];
  const activePrompt = promptMode === 'verbose' && item.verbosePrompt ? item.verbosePrompt : item.prompt;

  const copyText = async (text: string, field: 'prompt' | 'code') => {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const ta = document.createElement('textarea');
      ta.value = text;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      ta.remove();
    }
    setCopiedField(field);
    if (timerRef.current !== null) clearTimeout(timerRef.current);
    timerRef.current = window.setTimeout(() => setCopiedField(null), 1500);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/30 dark:bg-black/60 backdrop-blur-[2px]"
      onClick={handleClose}
      role="dialog"
      aria-modal="true"
      aria-label={item.title}
    >
      <aside
        onClick={(e) => e.stopPropagation()}
        className={`w-full max-w-xl h-full elevated-surface overflow-y-auto demo-scroll flex flex-col ${
          closing ? 'drawer-exit' : 'drawer-enter'
        }`}
      >
        <div className="sticky top-0 z-20 px-5 py-4 bg-[var(--surface)]/92 backdrop-blur-md shadow-[0_1px_0_var(--ring)] flex items-start justify-between gap-4">
          <div className="min-w-0">
            <h2 className="text-lg font-semibold tracking-tight text-[var(--ink)]">
              {item.title}
            </h2>
            <p className="text-xs text-[var(--ink-muted)] mt-0.5 capitalize">
              {cat.shortTitle} · {(item.platforms ?? ['web']).join(', ')} ·{' '}
              {item.renderMode === 'canvas' ? 'Canvas island' : 'Live CSS / JS'}
            </p>
          </div>
          <div className="flex items-center gap-1.5 shrink-0">
            <button
              type="button"
              onClick={() => onTogglePack(item.id)}
              className={`h-8 px-2.5 rounded-lg text-xs font-medium inline-flex items-center gap-1 cursor-pointer ${
                inPack
                  ? 'bg-[var(--accent-soft)] text-[var(--accent)] ring-1 ring-[var(--accent)]/30'
                  : 'bg-[var(--surface-subtle)] text-[var(--ink)] hover:opacity-90'
              }`}
            >
              {inPack ? <Check className="w-3.5 h-3.5" /> : <Plus className="w-3.5 h-3.5" />}
              {inPack ? 'In pack' : 'Add to pack'}
            </button>
            <button
              ref={closeBtnRef}
              type="button"
              onClick={handleClose}
              aria-label="Close detail drawer"
              className="w-8 h-8 rounded-lg hover:bg-[var(--surface-subtle)] flex items-center justify-center text-[var(--ink-muted)] hover:text-[var(--ink)] active:scale-95 transition cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="p-5 space-y-5 flex-1">
          <div className="h-56 rounded-xl stage-surface flex items-center justify-center relative overflow-hidden">
            {Demo && <Demo />}
          </div>

          <section className="space-y-1.5">
            <h3 className="text-xs font-semibold text-[var(--ink)]">What it does</h3>
            <p className="text-sm leading-relaxed text-[var(--ink-muted)] text-pretty">
              {item.summary}
            </p>
            <p className="text-xs text-[var(--ink-subtle)] pt-1">
              <strong className="font-medium text-[var(--ink-muted)]">Use when:</strong> {item.whenToUse}
            </p>
            <p className="text-xs font-mono text-[var(--ink-subtle)]">
              Spec: {item.timingSpec}
            </p>
          </section>

          {/* AI Prompt with Quick / Verbose switcher */}
          <section className="space-y-2">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <h3 className="text-xs font-semibold text-[var(--ink)]">AI agent prompt</h3>
                <div className="inline-flex rounded-md p-0.5 bg-[var(--surface-subtle)] text-[10.5px] font-medium">
                  <button
                    type="button"
                    onClick={() => setPromptMode('quick')}
                    className={`px-2 py-0.5 rounded cursor-pointer ${
                      promptMode === 'quick' ? 'bg-[var(--surface)] text-[var(--ink)] shadow-sm' : 'text-[var(--ink-muted)]'
                    }`}
                  >
                    Quick
                  </button>
                  <button
                    type="button"
                    onClick={() => setPromptMode('verbose')}
                    className={`px-2 py-0.5 rounded cursor-pointer ${
                      promptMode === 'verbose' ? 'bg-[var(--surface)] text-[var(--ink)] shadow-sm' : 'text-[var(--ink-muted)]'
                    }`}
                  >
                    Verbose spec
                  </button>
                </div>
              </div>
              <button
                type="button"
                onClick={() => copyText(activePrompt, 'prompt')}
                className="text-xs font-medium text-[var(--accent)] inline-flex items-center gap-1 hover:underline cursor-pointer"
              >
                {copiedField === 'prompt' ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                {copiedField === 'prompt' ? 'Copied' : 'Copy'}
              </button>
            </div>
            <pre className="p-3 rounded-xl bg-[var(--surface-subtle)] shadow-[inset_0_0_0_1px_var(--ring)] text-xs leading-relaxed text-[var(--ink)] whitespace-pre-wrap break-words font-sans">
              {activePrompt}
            </pre>
          </section>

          {/* Verbose Guidance */}
          {item.whyItWorks && (
            <section className="space-y-1.5">
              <h3 className="text-xs font-semibold text-[var(--ink)]">Why it works</h3>
              <p className="text-xs leading-relaxed text-[var(--ink-muted)] text-pretty">
                {item.whyItWorks}
              </p>
            </section>
          )}

          {item.realWorldExamples && item.realWorldExamples.length > 0 && (
            <section className="space-y-1.5">
              <h3 className="text-xs font-semibold text-[var(--ink)]">Seen in production</h3>
              <p className="text-xs text-[var(--ink-muted)]">
                {item.realWorldExamples.join(' · ')}
              </p>
            </section>
          )}

          {item.implementationGuide && (
            <section className="space-y-1.5">
              <h3 className="text-xs font-semibold text-[var(--ink)]">Cross-platform implementation notes</h3>
              <p className="text-xs leading-relaxed text-[var(--ink-muted)] text-pretty">
                {item.implementationGuide}
              </p>
            </section>
          )}

          {item.accessibilityNotes && (
            <section className="p-3 rounded-xl bg-[var(--surface-subtle)] shadow-[inset_0_0_0_1px_var(--ring)] space-y-1">
              <h3 className="text-xs font-semibold text-[var(--ink)]">Accessibility & reduced motion</h3>
              <p className="text-xs leading-relaxed text-[var(--ink-muted)] text-pretty">
                {item.accessibilityNotes}
              </p>
            </section>
          )}

          <section className="grid sm:grid-cols-2 gap-3">
            <div className="p-3 rounded-xl bg-emerald-500/8 shadow-[inset_0_0_0_1px_rgba(22,163,74,0.18)] space-y-1.5">
              <h3 className="text-xs font-semibold text-emerald-700 dark:text-emerald-400">Do</h3>
              <ul className="space-y-1 text-xs text-[var(--ink-muted)]">
                {item.dos.map((d) => (
                  <li key={d} className="leading-snug">• {d}</li>
                ))}
              </ul>
            </div>
            <div className="p-3 rounded-xl bg-red-500/8 shadow-[inset_0_0_0_1px_rgba(220,38,38,0.18)] space-y-1.5">
              <h3 className="text-xs font-semibold text-red-700 dark:text-red-400">Avoid</h3>
              <ul className="space-y-1 text-xs text-[var(--ink-muted)]">
                {item.donts.map((d) => (
                  <li key={d} className="leading-snug">• {d}</li>
                ))}
              </ul>
            </div>
          </section>

          <section className="space-y-2">
            <div className="flex items-center justify-between">
              <h3 className="text-xs font-semibold text-[var(--ink)]">Reference snippet</h3>
              <button
                type="button"
                onClick={() => copyText(item.codeSnippet, 'code')}
                className="text-xs font-medium text-[var(--accent)] inline-flex items-center gap-1 hover:underline cursor-pointer"
              >
                {copiedField === 'code' ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                {copiedField === 'code' ? 'Copied' : 'Copy code'}
              </button>
            </div>
            <pre className="p-3.5 rounded-xl bg-zinc-950 text-zinc-100 text-[11.5px] leading-relaxed whitespace-pre-wrap break-words font-mono">
              <code>{item.codeSnippet}</code>
            </pre>
          </section>

          <section className="pt-2 border-t border-[var(--ring)] flex flex-wrap items-center justify-between gap-2 text-xs text-[var(--ink-subtle)]">
            <span className="font-mono">id: {item.id}</span>
            {item.source ? (
              <a
                href={item.source.url}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 text-[var(--accent)] hover:underline"
              >
                {item.source.creator} · {item.source.label}
                <ExternalLink className="w-3 h-3" />
              </a>
            ) : (
              <span>Curated frontend craft addition</span>
            )}
          </section>
        </div>
      </aside>
    </div>
  );
}
