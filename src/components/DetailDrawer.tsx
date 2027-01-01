import { useEffect, useRef, useState } from 'react';
import { Check, Copy, Plus, X } from 'lucide-react';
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
  const closingRef = useRef(false);
  const [drawerScrolled, setDrawerScrolled] = useState(false);
  const [promptMode, setPromptMode] = useState<'quick' | 'verbose'>('quick');
  const [codeLang, setCodeLang] = useState<'web' | 'swiftui'>('web');
  const [copiedField, setCopiedField] = useState<'prompt' | 'code' | null>(null);
  const timerRef = useRef<number | null>(null);
  const closeTimerRef = useRef<number | null>(null);
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);
  const prevFocusRef = useRef<HTMLElement | null>(null);

  const handleClose = () => {
    if (closingRef.current) return;
    closingRef.current = true;
    setClosing(true);
    closeTimerRef.current = window.setTimeout(() => {
      closeTimerRef.current = null;
      closingRef.current = false;
      setClosing(false);
      onClose();
      const target = prevFocusRef.current;
      prevFocusRef.current = null;
      if (target && target.isConnected) {
        window.setTimeout(() => target.focus(), 0);
      }
    }, 135);
  };

  useEffect(() => {
    if (!item) return;
    prevFocusRef.current = document.activeElement as HTMLElement | null;
    if (closeTimerRef.current !== null) {
      clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
    closingRef.current = false;
    setClosing(false);
    setDrawerScrolled(false);
    setPromptMode('quick');
    setCodeLang('web');
    const focusTimer = window.setTimeout(() => closeBtnRef.current?.focus(), 0);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        e.stopPropagation();
        handleClose();
      }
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
    if (closeTimerRef.current !== null) clearTimeout(closeTimerRef.current);
  }, []);

  if (!item) return null;

  const Demo = DEMO_REGISTRY[item.id];
  const cat = CATEGORY_MAP[item.category];
  const activePrompt = promptMode === 'verbose' && item.verbosePrompt ? item.verbosePrompt : item.prompt;
  const hasSwiftUi = Boolean(item.swiftUiSnippet);
  const activeCode = codeLang === 'swiftui' && item.swiftUiSnippet ? item.swiftUiSnippet : item.codeSnippet;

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
      className="fixed inset-0 z-50 flex justify-end bg-black/30 dark:bg-black/60 backdrop-blur-[2px] backdrop-enter"
      onClick={handleClose}
      role="dialog"
      aria-modal="true"
      aria-label={item.title}
    >
      <aside
        onClick={(e) => e.stopPropagation()}
        onScroll={(e) => setDrawerScrolled(e.currentTarget.scrollTop > 4)}
        className={`w-full max-w-xl h-full elevated-surface overflow-y-auto overscroll-contain demo-scroll flex flex-col ${
          closing ? 'drawer-exit' : 'drawer-enter'
        }`}
      >
        <div
          className={`sticky top-0 z-20 px-5 py-4 bg-[var(--surface-elevated)]/92 backdrop-blur-md transition-shadow duration-150 flex items-start justify-between gap-4 ${
            drawerScrolled
              ? 'shadow-[0_1px_0_var(--ring-strong),0_8px_18px_-10px_rgba(0,0,0,0.18)]'
              : 'shadow-[0_1px_0_var(--ring)]'
          }`}
        >
          <div className="min-w-0">
            <h2 className="font-display text-[22px] sm:text-[24px] font-semibold tracking-[-0.022em] leading-tight text-[var(--ink)]">
              {item.title}
            </h2>
            <p className="text-[12px] text-[var(--ink-subtle)] mt-1 capitalize">
              {cat.shortTitle} · {(item.platforms ?? ['web']).join(', ')} ·{' '}
              {item.renderMode === 'canvas' ? 'Canvas island' : 'Live CSS / JS'}
            </p>
          </div>
          <div className="flex items-center gap-1.5 shrink-0">
            <button
              type="button"
              onClick={() => onTogglePack(item.id)}
              className={`h-8 px-3 rounded-full text-xs font-medium inline-flex items-center gap-1 active:scale-[0.97] transition-[background-color,color,transform] duration-150 cursor-pointer ${
                inPack
                  ? 'bg-[var(--accent-soft)] text-[var(--accent-text)]'
                  : 'bg-[var(--surface-subtle)] text-[var(--ink)] hover:bg-[var(--surface-hover)]'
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
              className="w-8 h-8 rounded-full hover:bg-[var(--surface-subtle)] flex items-center justify-center text-[var(--ink-muted)] hover:text-[var(--ink)] active:scale-[0.95] transition-[background-color,transform] duration-150 cursor-pointer"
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
                <div className="relative inline-grid grid-cols-2 p-[2px] rounded-full bg-[var(--surface-subtle)] text-[10.5px] font-medium">
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute top-[2px] bottom-[2px] left-[2px] w-[calc((100%-4px)/2)] rounded-full bg-[var(--surface)] dark:bg-[#3a3a3c] shadow-[0_1px_3px_rgba(0,0,0,0.08),0_0_0_0.5px_rgba(0,0,0,0.04)] transition-transform duration-200 ease-[cubic-bezier(0.22,1,0.36,1)]"
                    style={{ transform: `translateX(${promptMode === 'verbose' ? '100%' : '0%'})` }}
                  />
                  <button
                    type="button"
                    onClick={() => setPromptMode('quick')}
                    className={`relative z-10 px-2.5 py-0.5 rounded-full transition-colors cursor-pointer ${
                      promptMode === 'quick' ? 'text-[var(--ink)]' : 'text-[var(--ink-muted)] hover:text-[var(--ink)]'
                    }`}
                  >
                    Quick
                  </button>
                  <button
                    type="button"
                    onClick={() => setPromptMode('verbose')}
                    className={`relative z-10 px-2.5 py-0.5 rounded-full transition-colors cursor-pointer ${
                      promptMode === 'verbose' ? 'text-[var(--ink)]' : 'text-[var(--ink-muted)] hover:text-[var(--ink)]'
                    }`}
                  >
                    Verbose spec
                  </button>
                </div>
              </div>
              <button
                type="button"
                onClick={() => copyText(activePrompt, 'prompt')}
                className="min-w-[66px] text-xs font-medium text-[var(--accent-text)] inline-flex items-center justify-end gap-1 hover:underline cursor-pointer"
              >
                <span className="relative w-3.5 h-3.5 flex items-center justify-center shrink-0">
                  <Copy
                    className={`w-3.5 h-3.5 absolute transition-[opacity,transform,filter] duration-[180ms] ease-out ${
                      copiedField === 'prompt' ? 'opacity-0 scale-75 blur-[3px]' : 'opacity-100 scale-100 blur-0'
                    }`}
                  />
                  <Check
                    className={`w-3.5 h-3.5 absolute text-emerald-700 dark:text-emerald-400 transition-[opacity,transform,filter] duration-[180ms] ease-out ${
                      copiedField === 'prompt' ? 'opacity-100 scale-100 blur-0' : 'opacity-0 scale-75 blur-[3px]'
                    }`}
                  />
                </span>
                <span className={copiedField === 'prompt' ? 'text-emerald-700 dark:text-emerald-400' : ''}>
                  {copiedField === 'prompt' ? 'Copied' : 'Copy'}
                </span>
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
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <h3 className="text-xs font-semibold text-[var(--ink)]">Reference snippet</h3>
                {hasSwiftUi && (
                  <div className="relative inline-grid grid-cols-2 p-[2px] rounded-full bg-[var(--surface-subtle)] text-[10.5px] font-medium">
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute top-[2px] bottom-[2px] left-[2px] w-[calc((100%-4px)/2)] rounded-full bg-[var(--surface)] dark:bg-[#3a3a3c] shadow-[0_1px_3px_rgba(0,0,0,0.08),0_0_0_0.5px_rgba(0,0,0,0.04)] transition-transform duration-200 ease-[cubic-bezier(0.22,1,0.36,1)]"
                      style={{ transform: `translateX(${codeLang === 'swiftui' ? '100%' : '0%'})` }}
                    />
                    <button
                      type="button"
                      onClick={() => setCodeLang('web')}
                      className={`relative z-10 px-2.5 py-0.5 rounded-full transition-colors cursor-pointer ${
                        codeLang === 'web' ? 'text-[var(--ink)]' : 'text-[var(--ink-muted)] hover:text-[var(--ink)]'
                      }`}
                    >
                      Web
                    </button>
                    <button
                      type="button"
                      onClick={() => setCodeLang('swiftui')}
                      className={`relative z-10 px-2.5 py-0.5 rounded-full transition-colors cursor-pointer ${
                        codeLang === 'swiftui' ? 'text-[var(--ink)]' : 'text-[var(--ink-muted)] hover:text-[var(--ink)]'
                      }`}
                    >
                      SwiftUI
                    </button>
                  </div>
                )}
              </div>
              <button
                type="button"
                onClick={() => copyText(activeCode, 'code')}
                className="min-w-[88px] text-xs font-medium text-[var(--accent-text)] inline-flex items-center justify-end gap-1 hover:underline cursor-pointer"
              >
                <span className="relative w-3.5 h-3.5 flex items-center justify-center shrink-0">
                  <Copy
                    className={`w-3.5 h-3.5 absolute transition-[opacity,transform,filter] duration-[180ms] ease-out ${
                      copiedField === 'code' ? 'opacity-0 scale-75 blur-[3px]' : 'opacity-100 scale-100 blur-0'
                    }`}
                  />
                  <Check
                    className={`w-3.5 h-3.5 absolute text-emerald-700 dark:text-emerald-400 transition-[opacity,transform,filter] duration-[180ms] ease-out ${
                      copiedField === 'code' ? 'opacity-100 scale-100 blur-0' : 'opacity-0 scale-75 blur-[3px]'
                    }`}
                  />
                </span>
                <span className={copiedField === 'code' ? 'text-emerald-700 dark:text-emerald-400' : ''}>
                  {copiedField === 'code' ? 'Copied' : 'Copy code'}
                </span>
              </button>
            </div>
            <pre className="p-3.5 rounded-[14px] bg-[#1d1d1f] text-[#f5f5f7] text-[11.5px] leading-relaxed whitespace-pre-wrap break-words font-mono shadow-[inset_0_0_0_1px_rgba(255,255,255,0.08)]">
              <code>{activeCode}</code>
            </pre>
          </section>

          <section className="pt-2 border-t border-[var(--ring)] flex flex-wrap items-center justify-between gap-2 text-xs text-[var(--ink-subtle)]">
            <span className="font-mono">id: {item.id}</span>
            <span className="font-mono">{cat.skillPath}</span>
          </section>
        </div>
      </aside>
    </div>
  );
}
