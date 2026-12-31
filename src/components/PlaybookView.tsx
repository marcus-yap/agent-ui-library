import { useState } from 'react';
import { Check, Copy } from 'lucide-react';

const DURATION_TOKENS = [
  { name: 'Press / active', ms: 100, use: 'Pointer-down compression, color tap' },
  { name: 'Micro swap', ms: 180, use: 'Icon swaps, hover lifts, exit fades' },
  { name: 'Transition', ms: 240, use: 'Tabs, chevrons, dropdowns, modals in' },
  { name: 'Spatial morph', ms: 340, use: 'Drawer slides, FLIP cards, overshoot toggles' },
  { name: 'Arc / hero', ms: 520, use: 'Add-to-cart arcs, BlurHash crossfades' },
];

const CURVES = [
  { name: 'ease-out', value: 'cubic-bezier(0.16, 1, 0.3, 1)', note: 'Default for entrances and state changes', color: 'bg-[var(--accent)]' },
  { name: 'ease-in', value: 'cubic-bezier(0.7, 0, 0.84, 0)', note: 'Fast exits (~40% shorter than enter)', color: 'bg-amber-500' },
  { name: 'overshoot', value: 'cubic-bezier(0.34, 1.56, 0.64, 1)', note: 'Sparingly on toggles and badge pops', color: 'bg-emerald-500' },
  { name: 'linear', value: 'linear', note: 'Only for spinners, progress bars, color cycles', color: 'bg-zinc-500' },
];

const DOGFOOD_ITEMS = [
  { id: 'liquid-glass-control-layer', label: 'Apple Liquid Glass header', note: 'Blurred floating chrome with prefers-reduced-transparency solid fallback.' },
  { id: 'sliding-segmented-control', label: 'Sliding segmented nav & toggle', note: 'Shared pill indicator glides across header tabs and Quick/Verbose switch.' },
  { id: 'dark-mode-elevation-ladder', label: 'Dark mode luminance ladder', note: '#121212 canvas -> #1b1b1f cards -> #25252b modals with #e4e4e7 ink.' },
  { id: 'concentric-border-radii', label: 'Concentric border radii', note: 'PatternCard uses 20px outer radius, 10px padding, and 10px inner stage.' },
  { id: 'url-synced-filter-state', label: 'URL-synced filter state', note: 'Tab, category, platform, source, and query stay synced in search params.' },
  { id: 'scroll-shadow-sticky-header', label: 'Scroll-shadow drawer header', note: 'DetailDrawer header stays flush at scrollTop=0 and gains depth on scroll.' },
  { id: 'icon-swap', label: 'Icon swap micro-transitions', note: 'Stacked opacity/scale/rotate swaps for Sun/Moon and Copy/Check states.' },
  { id: 'loading-button-width-lock', label: 'Width-locked copy buttons', note: 'CSS grid stacking keeps button widths stable when labels switch to Copied.' },
  { id: 'flipping-chevron', label: 'Smooth grid-rows disclosures', note: 'Prompt guide accordions animate 0fr -> 1fr with zero layout jitter.' },
  { id: 'mobile-16px-no-zoom-input', label: '16px mobile search inputs', note: 'All filter and modal search fields use 16px on mobile to avoid iOS zoom.' },
  { id: 'never-scale-from-zero', label: 'Grounded entrance scaling', note: 'Modals and Prompt Pack bar enter from scale(0.95) with opacity fade.' },
  { id: 'wcag-22-accessibility', label: 'WCAG 2.4.11 & safe-area insets', note: 'scroll-padding-top clears sticky headers; Pack bar respects home bars.' },
];

const AGENT_SNIPPETS = [
  {
    title: 'Universal prompt snippet (any AI coding agent)',
    code: `Use the agent-ui-library repository as our frontend craft reference:
- Read AGENTS.md first, then load the matching skill under skills/.
- Check skills/ui-design-foundations/SKILL.md and foundations.json for HIG, OKLCH, and WCAG 2.2 rules.
- Prefer live CSS transforms, opacity, and asymmetric ease-out/ease-in timings.
- Apply all rules in skills/ui-unslop/SKILL.md and write UI copy in ASD-STE100.`,
  },
  {
    title: 'Claude Code / Cursor system instruction',
    code: `When building or reviewing frontend UI:
1. Check skills/ui-design-foundations/SKILL.md for Apple HIG, Material 3, Fluent 2, and WCAG 2.2 rules.
2. Check skills/ui-craft-motion/SKILL.md for exact animation names and curves.
3. Check skills/ui-product-polish/SKILL.md for UX engineering details (tabular-nums, hit slop, SWR, optimistic UI).
4. Audit output against skills/ui-unslop/SKILL.md before finalizing.`,
  },
  {
    title: 'ASD-STE100 copy instruction (TikTok #10)',
    code: `Follow ASD-STE100 Simplified Technical English principles when writing instructions, explanations, and documentation.`,
  },
  {
    title: 'Approach guide: Live CSS vs Canvas vs Video',
    code: `- Live HTML/CSS + minimal JS (default, ~95%): crisp, accessible, interactive, directly copyable by AI agents.
- HTML5 <canvas> islands (~4%): use only for pixel/particle effects DOM handles poorly (Gravity dissolve, Dot field reveal, BlurHash, Dithering).
- Recorded video/GIF (avoid in git): heavy, non-interactive, gives agents zero reusable code.`,
  },
];

function CopyBlock({ title, code }: { title: string; code: string }) {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(code);
    } catch {
      const ta = document.createElement('textarea');
      ta.value = code;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      ta.remove();
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1500);
  };

  return (
    <div className="card-shell rounded-2xl p-4 space-y-2.5">
      <div className="flex items-center justify-between gap-2">
        <h3 className="text-sm font-semibold text-[var(--ink)]">{title}</h3>
        <button
          type="button"
          onClick={copy}
          className="px-2.5 py-1 rounded-lg bg-[var(--surface-subtle)] text-xs font-medium text-[var(--ink)] inline-flex items-center gap-1.5 active:scale-95 transition cursor-pointer shrink-0"
        >
          {copied ? <Check className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" /> : <Copy className="w-3.5 h-3.5 text-[var(--ink-muted)]" />}
          {copied ? 'Copied' : 'Copy'}
        </button>
      </div>
      <pre className="p-3.5 rounded-xl bg-zinc-950 text-zinc-100 text-xs leading-relaxed whitespace-pre-wrap break-words font-mono">
        <code>{code}</code>
      </pre>
    </div>
  );
}

export function PlaybookView() {
  const [raced, setRaced] = useState(false);
  const [testMs, setTestMs] = useState(240);
  const [pulse, setPulse] = useState(false);

  return (
    <div className="space-y-8">
      <div className="grid lg:grid-cols-2 gap-4">
        {/* Interactive Curve Racer */}
        <section className="card-shell rounded-2xl p-5 space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-base font-semibold text-[var(--ink)]">Easing curve racer</h2>
              <p className="text-xs text-[var(--ink-muted)] mt-0.5">
                Compare how four timing curves travel over 650ms.
              </p>
            </div>
            <button
              type="button"
              onClick={() => setRaced((r) => !r)}
              className="px-3.5 py-1.5 rounded-lg bg-[var(--ink)] text-[var(--bg)] text-xs font-medium active:scale-95 transition cursor-pointer"
            >
              Race
            </button>
          </div>
          <div className="space-y-3">
            {CURVES.map((c) => (
              <div key={c.name} className="space-y-1">
                <div className="flex items-baseline justify-between text-xs">
                  <span className="font-mono font-medium text-[var(--ink)]">{c.name}</span>
                  <span className="text-[11px] text-[var(--ink-subtle)]">{c.note}</span>
                </div>
                <div className="h-6 rounded-full stage-surface relative flex items-center overflow-hidden">
                  <span
                    className={`absolute top-1 w-4 h-4 rounded-full ${c.color} transition-[left] duration-[650ms]`}
                    style={{
                      transitionTimingFunction: c.value,
                      left: raced ? 'calc(100% - 20px)' : '4px',
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Interactive Duration Token Tester */}
        <section className="card-shell rounded-2xl p-5 space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-base font-semibold text-[var(--ink)]">Duration scale tester</h2>
              <p className="text-xs text-[var(--ink-muted)] mt-0.5">
                Select a token and trigger the bar to feel the speed.
              </p>
            </div>
            <button
              type="button"
              onClick={() => setPulse((p) => !p)}
              className="px-3.5 py-1.5 rounded-lg bg-[var(--accent)] text-white text-xs font-medium active:scale-95 transition cursor-pointer"
            >
              Test {testMs}ms
            </button>
          </div>

          <div className="h-12 rounded-xl stage-surface px-3 flex items-center overflow-hidden">
            <div
              className="h-5 w-16 rounded-md bg-[var(--ink)] transition-transform"
              style={{
                transitionDuration: `${testMs}ms`,
                transitionTimingFunction: 'cubic-bezier(0.16, 1, 0.3, 1)',
                transform: pulse ? 'translateX(220px)' : 'translateX(0px)',
              }}
            />
          </div>

          <div className="space-y-1.5">
            {DURATION_TOKENS.map((token) => (
              <button
                key={token.name}
                type="button"
                onClick={() => {
                  setTestMs(token.ms);
                  setPulse((p) => !p);
                }}
                className={`w-full px-3 py-2 rounded-lg flex items-center justify-between text-left text-xs transition cursor-pointer ${
                  testMs === token.ms
                    ? 'bg-[var(--accent-soft)] text-[var(--accent)] font-medium'
                    : 'hover:bg-[var(--surface-subtle)] text-[var(--ink)]'
                }`}
              >
                <span>{token.name} — <span className="text-[var(--ink-muted)] font-normal">{token.use}</span></span>
                <span className="font-mono tabular-nums shrink-0 ml-2">{token.ms}ms</span>
              </button>
            ))}
          </div>
        </section>
      </div>

      <section className="space-y-3">
        <div>
          <h2 className="text-base font-semibold text-[var(--ink)]">Agent integration snippets</h2>
          <p className="text-xs text-[var(--ink-muted)] mt-0.5">
            Paste any snippet into Claude Code, Cursor, Codex, Antigravity, or Copilot.
          </p>
        </div>
        <div className="grid md:grid-cols-2 gap-4">
          {AGENT_SNIPPETS.map((snippet) => (
            <CopyBlock key={snippet.title} title={snippet.title} code={snippet.code} />
          ))}
        </div>
      </section>

      <section className="space-y-3">
        <div>
          <h2 className="text-base font-semibold text-[var(--ink)]">Crafted with this library (dogfooding checklist)</h2>
          <p className="text-xs text-[var(--ink-muted)] mt-0.5">
            Twelve patterns from this catalog actively running on the showcase interface itself.
          </p>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {DOGFOOD_ITEMS.map((item) => (
            <div key={item.id} className="card-shell rounded-[18px] p-3.5 space-y-1">
              <div className="flex items-start justify-between gap-2">
                <h3 className="text-xs font-semibold text-[var(--ink)]">{item.label}</h3>
              </div>
              <p className="text-[11.5px] leading-relaxed text-[var(--ink-muted)]">{item.note}</p>
              <code className="block pt-0.5 text-[10.5px] font-mono text-[var(--ink-subtle)]">
                {item.id}
              </code>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
