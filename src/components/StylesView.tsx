import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { Check, Copy, Download, Monitor, Search, Smartphone } from 'lucide-react';
import type { LayoutBlueprint, StyleKit } from '../types/catalog';
import { CONTRAST_PRESET_PAIRS, OKLCH_HUE_PRESETS } from '../data/styles';
import { rankStyleKits } from '../utils/smartSearch';

export type StylesSubView = 'kits' | 'colors' | 'blueprints' | 'motion';

const STYLES_SUB_ORDER: StylesSubView[] = ['kits', 'colors', 'blueprints', 'motion'];

interface StylesViewProps {
  styleKits: StyleKit[];
  blueprints: LayoutBlueprint[];
  initialSubView?: StylesSubView;
  onSubViewChange?: (sub: StylesSubView) => void;
  focusedStyleId?: string | null;
}

const DURATION_TOKENS = [
  { name: 'Press / active', ms: 100, use: 'Pointer-down compression, color tap' },
  { name: 'Micro swap', ms: 180, use: 'Icon swaps, hover lifts, exit fades' },
  { name: 'Transition', ms: 240, use: 'Tabs, chevrons, dropdowns, modals in' },
  { name: 'Spatial morph', ms: 340, use: 'Drawer slides, FLIP cards, overshoot toggles' },
  { name: 'Arc / hero', ms: 520, use: 'Add-to-cart arcs, BlurHash crossfades' },
];

const CURVES = [
  { name: 'ease-out', value: 'cubic-bezier(0.16, 1, 0.3, 1)', note: 'Default for entrances and state changes', color: 'bg-[var(--accent)]' },
  { name: 'ease-in', value: 'cubic-bezier(0.7, 0, 0.84, 0)', note: 'Fast exits (~40% shorter than enter)', color: 'bg-amber-600 dark:bg-amber-500' },
  { name: 'overshoot', value: 'cubic-bezier(0.34, 1.56, 0.64, 1)', note: 'Sparingly on toggles and badge pops', color: 'bg-emerald-600 dark:bg-emerald-500' },
  { name: 'linear', value: 'linear', note: 'Only for spinners, progress bars, color cycles', color: 'bg-stone-500' },
];

const TOKEN_PRESETS = [
  {
    id: 'apple-hig',
    title: 'Apple HIG Light & Dark',
    summary: 'SF Pro system stack, white/gray semantic surfaces, and #0071E3 / #2997FF accent pairs.',
    css: `:root {\n  --bg: #ffffff;\n  --surface-subtle: #f5f5f7;\n  --ink: #1d1d1f;\n  --accent: #0071e3;\n  --ring: rgba(0, 0, 0, 0.08);\n}\n.dark {\n  --bg: #161617;\n  --surface: #1d1d1f;\n  --ink: #f5f5f7;\n  --accent: #2997ff;\n  --ring: rgba(255, 255, 255, 0.1);\n}`,
  },
  {
    id: 'dark-ladder',
    title: 'Dark Mode Luminance Ladder',
    summary: '4-step elevation ramp (#121212 -> #383838) with translucent white hairlines.',
    css: `:root.dark {\n  --elev-0: #121212;\n  --elev-1: #1e1e1e;\n  --elev-2: #2d2d2d;\n  --elev-3: #383838;\n  --hairline: rgba(255, 255, 255, 0.09);\n  --text-primary: #e4e4e7;\n}`,
  },
  {
    id: 'motion',
    title: 'Motion & Easing Scale',
    summary: 'Asymmetric ease-out/ease-in curves, crisp press timing, and reduced-motion baseline.',
    css: `:root {\n  --dur-press: 100ms;\n  --dur-micro: 180ms;\n  --dur-transition: 240ms;\n  --ease-out: cubic-bezier(0.16, 1, 0.3, 1);\n  --ease-in: cubic-bezier(0.7, 0, 0.84, 0);\n}`,
  },
  {
    id: 'all',
    title: 'Complete Starter Tokens',
    summary: 'Semantic palette, dark luminance ladder, radii, and motion curves combined.',
    css: `:root {\n  --bg: #ffffff;\n  --surface-subtle: #f5f5f7;\n  --ink: #1d1d1f;\n  --accent: #0071e3;\n  --radius-md: 12px;\n  --ease-out: cubic-bezier(0.16, 1, 0.3, 1);\n}`,
  },
];

const DOGFOOD_ITEMS = [
  { id: 'adaptive-glass-island-dock', label: 'Glass Island + Mobile Dock', note: 'Top floating pill on desktop (≥768px) switching into a thumb-zone bottom frosted dock + detached Search orb on phones.' },
  { id: 'apple-hig-system-type', label: 'SF Pro optical system type', note: 'Pure zero-FOUT system font stack: SF Pro Display/Text and SF Mono.' },
  { id: 'apple-semantic-palette', label: 'Apple semantic system colors', note: '#FFFFFF / #F5F5F7 / #1D1D1F with #0071E3 blue in light; #161617 / #1D1D1F / #2997FF in dark.' },
  { id: 'liquid-glass-control-layer', label: 'Frosted translucent chrome', note: 'Saturate(180%) blur(20px) floating controls with prefers-reduced-transparency solid fallback.' },
  { id: 'web-audio-sound-studio', label: 'Procedural Web Audio Studio', note: '14 zero-asset synthesized UI sounds with 1–3ms attacks and ±4% detent pitch variance.' },
  { id: 'macos-source-list-rail', label: 'macOS source-list sidebar', note: 'Sticky left rail with recessed search, blue selection tint, and contiguous zero-gap rows.' },
  { id: 'sliding-segmented-control', label: 'Capsule segmented controls', note: 'Elevated sliding thumb glides cleanly across top island tabs and platform filters.' },
  { id: 'theme-switch-no-transition-flash', label: 'Atomic theme swap', note: 'Locks transitions with .theme-switching across double rAF during light/dark toggles.' },
  { id: 'blur-crossfade-icon-swap', label: 'Blur-crossfade icon swaps', note: 'Sun/Moon and Copy/Check transitions combine opacity, scale, and subtle blur(3px).' },
  { id: 'overscroll-contain-modal', label: 'Contained overlay scroll', note: 'DetailDrawer and CommandMenuModal isolate scroll chaining via overscroll-contain.' },
  { id: 'url-synced-filter-state', label: 'URL-synced filter state', note: 'Tab, render, topic, category, platform, and query stay synced in search params.' },
  { id: 'mobile-16px-no-zoom-input', label: '16px mobile search inputs', note: 'All filter and modal search fields use 16px on mobile to prevent iOS auto-zoom.' },
  { id: 'wcag-22-accessibility', label: 'WCAG 2.2 contrast & focus', note: 'Verified AA+ text/link contrast in light and dark modes with visible focus rings.' },
  { id: 'hero-scroll-resistance-snap', label: 'Hero scroll-resistance snap', note: 'Damped full-viewport chapter boundary separating the 6-card overview from workspace tabs.' },
  { id: 'directional-page-scroll-tabs', label: 'Directional page-scroll tabs', note: 'Horizontal slide transitions aligned with tab index order, paired with sliding capsule pills and reduced-motion fallbacks.' },
];

function CopyButton({ text, label, doneLabel }: { text: string; label: string; doneLabel: string }) {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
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
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1500);
  };

  return (
    <button
      type="button"
      onClick={copy}
      className="h-8 px-3 rounded-full bg-[var(--surface-subtle)] hover:bg-[var(--surface-hover)] text-[12px] font-medium text-[var(--ink)] inline-flex items-center gap-1.5 active:scale-[0.97] transition-[background-color,transform] cursor-pointer shrink-0"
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
        {copied ? doneLabel : label}
      </span>
    </button>
  );
}

// Accurate WCAG 2.2 relative luminance calculation
function hexToLuminance(hex: string): number | null {
  const clean = hex.trim().replace(/^#/, '');
  if (!/^[0-9a-fA-F]{6}$/.test(clean)) return null;
  const r = Number.parseInt(clean.slice(0, 2), 16) / 255;
  const g = Number.parseInt(clean.slice(2, 4), 16) / 255;
  const b = Number.parseInt(clean.slice(4, 6), 16) / 255;
  const toLinear = (c: number) => (c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4));
  return 0.2126 * toLinear(r) + 0.7152 * toLinear(g) + 0.0722 * toLinear(b);
}

function contrastRatio(fg: string, bg: string): number | null {
  const l1 = hexToLuminance(fg);
  const l2 = hexToLuminance(bg);
  if (l1 === null || l2 === null) return null;
  const light = Math.max(l1, l2);
  const dark = Math.min(l1, l2);
  return (light + 0.05) / (dark + 0.05);
}

function BrandKitCard({ kit, highlighted = false }: { kit: StyleKit; highlighted?: boolean }) {
  const [darkVariant, setDarkVariant] = useState(Boolean(kit.defaultDark));
  const palette = darkVariant && kit.dark ? kit.dark : kit.light;
  const isAccentLight = (hexToLuminance(palette.accent) ?? 0) > 0.42;

  return (
    <article
      id={`style-${kit.id}`}
      className={`flex flex-col gap-3 min-w-0 rounded-[18px] ${highlighted ? 'focus-highlight' : ''}`}
    >
      <div
        className="relative rounded-[18px] p-4 sm:p-5 space-y-3 overflow-hidden transition-colors duration-200"
        style={{
          backgroundColor: palette.bg,
          color: palette.ink,
          boxShadow: `inset 0 0 0 1px ${palette.border}`,
        }}
      >
        {/* Miniature app chrome */}
        <div
          className="flex items-center justify-between pb-2.5 text-[11px]"
          style={{ borderBottom: `1px solid ${palette.border}` }}
        >
          <span className="font-semibold tracking-tight">{kit.name}</span>
          <div className="flex items-center gap-2">
            {kit.dark && (
              <button
                type="button"
                onClick={() => setDarkVariant((d) => !d)}
                className="px-2 py-0.5 rounded-full text-[10px] font-medium cursor-pointer"
                style={{ backgroundColor: palette.surface, color: palette.muted, border: `1px solid ${palette.border}` }}
              >
                {darkVariant ? 'Light' : 'Dark'}
              </button>
            )}
            <span className="w-2 h-2 rounded-full" style={{ backgroundColor: palette.accent }} />
          </div>
        </div>

        {/* Miniature hero + card preview */}
        <div className="grid grid-cols-12 gap-3 items-stretch">
          <div className="col-span-7 space-y-2 flex flex-col justify-center">
            <div className="text-[15px] font-semibold tracking-[-0.025em] leading-tight">
              {kit.vibe}
            </div>
            <div className="text-[11px] leading-[1.4]" style={{ color: palette.muted }}>
              Clean visual rhythm, high contrast, zero template noise.
            </div>
            <div className="pt-1 flex items-center gap-1.5">
              <span
                className="px-2.5 py-1 rounded-full text-[10px] font-semibold"
                style={{
                  backgroundColor: palette.accent,
                  color: isAccentLight ? '#111111' : '#FFFFFF',
                }}
              >
                Get started
              </span>
              <span
                className="px-2 py-1 rounded-full text-[10px]"
                style={{ color: palette.muted, border: `1px solid ${palette.border}` }}
              >
                Docs
              </span>
            </div>
          </div>

          <div
            className="col-span-5 rounded-[12px] p-2.5 flex flex-col justify-between"
            style={{ backgroundColor: palette.surface, border: `1px solid ${palette.border}` }}
          >
            <span className="text-[10px] font-mono tabular-nums" style={{ color: palette.muted }}>
              LATENCY
            </span>
            <span className="text-[18px] font-semibold font-mono tabular-nums leading-none">
              14ms
            </span>
            <div className="h-1.5 rounded-full overflow-hidden" style={{ backgroundColor: palette.border }}>
              <div className="h-full w-3/4 rounded-full" style={{ backgroundColor: palette.accent }} />
            </div>
          </div>
        </div>
      </div>

      {/* Unboxed metadata caption */}
      <div className="flex flex-col gap-2 px-0.5">
        <div className="flex items-start justify-between gap-2">
          <div>
            <h3 className="font-display text-[15.5px] font-semibold tracking-[-0.015em] text-[var(--ink)]">
              {kit.name}
            </h3>
            <p className="text-[12.5px] text-[var(--ink-muted)] mt-0.5">{kit.summary}</p>
          </div>
          <div className="flex items-center gap-1 pt-1 shrink-0" aria-label="Color swatches">
            {[palette.bg, palette.surface, palette.accent, palette.ink].map((hex, i) => (
              <span
                key={`${hex}-${i}`}
                title={hex}
                className="w-3 h-3 rounded-full shadow-[inset_0_0_0_0.5px_rgba(128,128,128,0.45)]"
                style={{ backgroundColor: hex }}
              />
            ))}
          </div>
        </div>
        <div className="text-[11.5px] text-[var(--ink-subtle)] space-y-0.5">
          <div><strong className="text-[var(--ink-muted)] font-medium">Type:</strong> {kit.fontPair}</div>
          <div><strong className="text-[var(--ink-muted)] font-medium">Radii:</strong> {kit.radiusSpec} · <strong className="text-[var(--ink-muted)] font-medium">Motion:</strong> {kit.motionSpec}</div>
        </div>
        <div className="flex flex-wrap items-center gap-1.5 pt-0.5">
          <CopyButton text={kit.designMdPrompt} label="Copy DESIGN.md" doneLabel="Copied" />
          <CopyButton text={kit.cssTokens} label="Copy CSS" doneLabel="CSS copied" />
        </div>
      </div>
    </article>
  );
}

function BlueprintWireframe({ kind, mobile }: { kind: LayoutBlueprint['kind']; mobile: boolean }) {
  const frameClass = mobile ? 'w-24 mx-auto' : 'w-full';
  const block = 'rounded bg-[var(--surface)] shadow-[0_0_0_1px_var(--ring)]';
  const accent = 'rounded bg-[var(--accent)]/20 shadow-[0_0_0_1px_var(--accent)]/40';

  if (kind === 'source-list') {
    return (
      <div className={`${frameClass} h-28 flex gap-2`}>
        {!mobile && <div className={`w-1/4 ${block} p-1.5 space-y-1`}><div className="h-2 rounded bg-[var(--ring-strong)]" /><div className={`h-2 ${accent}`} /><div className="h-2 rounded bg-[var(--ring)]" /></div>}
        <div className="flex-1 grid grid-cols-2 gap-1.5">
          <div className={block} /><div className={block} /><div className={block} /><div className={block} />
        </div>
      </div>
    );
  }
  if (kind === 'bento-hero') {
    return (
      <div className={`${frameClass} h-28 flex flex-col justify-between gap-2`}>
        <div className="mx-auto w-2/3 h-3 rounded bg-[var(--ink)]/20" />
        <div className={`flex-1 grid ${mobile ? 'grid-cols-2' : 'grid-cols-3'} gap-1.5`}>
          <div className={accent} /><div className={block} /><div className={block} />
          <div className={block} /><div className={block} /><div className={block} />
        </div>
        <div className="mx-auto w-1/4 h-1.5 rounded bg-[var(--ring-strong)]" />
      </div>
    );
  }
  if (kind === 'split-ide') {
    return (
      <div className={`${frameClass} h-28 flex flex-col gap-1.5`}>
        <div className={`h-3.5 ${block}`} />
        <div className="flex-1 flex gap-1.5">
          {!mobile && <div className={`w-1/5 ${block}`} />}
          <div className={`flex-1 ${accent}`} />
          {!mobile && <div className={`w-1/4 ${block}`} />}
        </div>
        <div className={`h-2.5 ${block}`} />
      </div>
    );
  }
  if (kind === 'settings-sheet') {
    return (
      <div className={`${frameClass} h-28 flex items-center justify-center`}>
        <div className={`${mobile ? 'w-full' : 'w-3/5'} ${block} p-2 space-y-2`}>
          {[0, 1, 2].map((i) => (
            <div key={i} className="flex items-center justify-between">
              <span className="h-2 w-1/2 rounded bg-[var(--ring-strong)]" />
              <span className={`h-2.5 w-6 rounded-full ${i === 0 ? 'bg-[var(--accent)]' : 'bg-[var(--ring)]'}`} />
            </div>
          ))}
        </div>
      </div>
    );
  }
  if (kind === 'editorial-reader') {
    return (
      <div className={`${frameClass} h-28 flex items-center justify-center`}>
        <div className={`${mobile ? 'w-full' : 'w-1/2'} space-y-2`}>
          <div className="h-3.5 w-4/5 rounded bg-[var(--ink)]/25" />
          <div className="h-2 w-full rounded bg-[var(--ring-strong)]" />
          <div className="h-2 w-11/12 rounded bg-[var(--ring-strong)]" />
          <div className="h-2 w-2/3 rounded bg-[var(--ring)]" />
          <div className={`h-7 ${accent}`} />
        </div>
      </div>
    );
  }
  return (
    <div className={`${frameClass} h-28 relative flex flex-col justify-center`}>
      {!mobile && <div className={`absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-4 rounded-full ${accent}`} />}
      <div className={`grid ${mobile ? 'grid-cols-1' : 'grid-cols-2'} gap-1.5`}>
        <div className={`h-10 ${block}`} /><div className={`h-10 ${block}`} />
      </div>
      {mobile && (
        <div className="absolute bottom-0 inset-x-0 flex items-center justify-center gap-1">
          <div className={`flex-1 h-4 rounded-full ${accent}`} />
          <div className={`w-4 h-4 rounded-full ${accent}`} />
        </div>
      )}
    </div>
  );
}

export function StylesView({
  styleKits,
  blueprints,
  initialSubView = 'kits',
  onSubViewChange,
  focusedStyleId,
}: StylesViewProps) {
  const [subView, setSubView] = useState<StylesSubView>(initialSubView);
  const [subMotion, setSubMotion] = useState<{ dir: -1 | 0 | 1; seq: number }>({ dir: 0, seq: 0 });
  const [highlightedId, setHighlightedId] = useState<string | null>(null);
  const [query, setQuery] = useState('');
  const [copiedSwatch, setCopiedSwatch] = useState<string | null>(null);

  const subPillRef = useRef<HTMLDivElement | null>(null);
  const subBtnRefs = useRef<Partial<Record<StylesSubView, HTMLButtonElement | null>>>({});
  const [subThumb, setSubThumb] = useState<{ left: number; width: number }>({ left: 0, width: 0 });

  useEffect(() => {
    setSubView((prev) => {
      if (prev === initialSubView) return prev;
      const dir: -1 | 1 = STYLES_SUB_ORDER.indexOf(initialSubView) > STYLES_SUB_ORDER.indexOf(prev) ? 1 : -1;
      setSubMotion((m) => ({ dir, seq: m.seq + 1 }));
      return initialSubView;
    });
  }, [initialSubView]);

  useLayoutEffect(() => {
    const updateThumb = () => {
      const btn = subBtnRefs.current[subView];
      if (!btn || btn.offsetWidth === 0) {
        setSubThumb({ left: 0, width: 0 });
        return;
      }
      setSubThumb({ left: btn.offsetLeft, width: btn.offsetWidth });
    };
    updateThumb();
    const ro = new ResizeObserver(updateThumb);
    if (subPillRef.current) ro.observe(subPillRef.current);
    window.addEventListener('resize', updateThumb);
    document.fonts?.ready?.then(updateThumb).catch(() => {});
    return () => {
      ro.disconnect();
      window.removeEventListener('resize', updateThumb);
    };
  }, [subView]);

  useEffect(() => {
    if (!focusedStyleId) return;
    setSubView((prev) => {
      if (prev === 'kits') return prev;
      setSubMotion((m) => ({ dir: -1, seq: m.seq + 1 }));
      return 'kits';
    });
    onSubViewChange?.('kits');
    setQuery('');
    setHighlightedId(focusedStyleId);
    const scrollTarget = () => {
      const el = document.getElementById(`style-${focusedStyleId}`);
      if (!el) return;
      const top = el.getBoundingClientRect().top + window.scrollY - 96;
      window.scrollTo({ top: Math.max(0, top), behavior: 'smooth' });
    };
    const r1 = window.requestAnimationFrame(() => window.requestAnimationFrame(scrollTarget));
    const t1 = window.setTimeout(scrollTarget, 180);
    const tClear = window.setTimeout(
      () => setHighlightedId((curr) => (curr === focusedStyleId ? null : curr)),
      1400,
    );
    return () => {
      window.cancelAnimationFrame(r1);
      window.clearTimeout(t1);
      window.clearTimeout(tClear);
    };
  }, [focusedStyleId, onSubViewChange]);

  const switchSubView = (next: StylesSubView) => {
    if (next === subView) return;
    const dir: -1 | 1 = STYLES_SUB_ORDER.indexOf(next) > STYLES_SUB_ORDER.indexOf(subView) ? 1 : -1;
    setSubMotion((m) => ({ dir, seq: m.seq + 1 }));
    setSubView(next);
    onSubViewChange?.(next);
  };

  const copyOklchSwatch = async (step: string, value: string) => {
    try {
      await navigator.clipboard.writeText(value);
    } catch {
      const ta = document.createElement('textarea');
      ta.value = value;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      ta.remove();
    }
    setCopiedSwatch(step);
    window.setTimeout(() => setCopiedSwatch((curr) => (curr === step ? null : curr)), 1200);
  };

  // Colors & OKLCH state
  const [hue, setHue] = useState(252);
  const [chroma, setChroma] = useState(0.18);
  const [fgHex, setFgHex] = useState('#1D1D1F');
  const [bgHex, setBgHex] = useState('#FFFFFF');

  // Blueprints viewport toggle
  const [bpMobile, setBpMobile] = useState(false);

  // Motion & Tokens state
  const [raced, setRaced] = useState(false);
  const [testMs, setTestMs] = useState(240);
  const [pulse, setPulse] = useState(false);

  const filteredKits = useMemo(() => rankStyleKits(styleKits, query).map((m) => m.item), [styleKits, query]);

  const oklchSteps = useMemo(() => {
    const lightnesses = [0.96, 0.88, 0.76, 0.62, 0.5, 0.38, 0.24];
    const labels = ['100', '200', '300', '400', '500', '600', '700'];
    return lightnesses.map((l, idx) => ({
      step: labels[idx],
      value: `oklch(${l.toFixed(2)} ${(chroma * (l > 0.85 ? 0.35 : l < 0.3 ? 0.72 : 1)).toFixed(3)} ${hue})`,
      darkText: l > 0.66,
    }));
  }, [hue, chroma]);

  const oklchCss = `:root {\n${oklchSteps.map((s) => `  --accent-${s.step}: ${s.value};`).join('\n')}\n}`;
  const ratio = contrastRatio(fgHex, bgHex);

  return (
    <div className="space-y-7">
      <div className="pb-5 border-b border-[var(--ring)] flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div className="space-y-1 min-w-0">
          <h2 className="font-display text-[22px] sm:text-[26px] font-semibold tracking-[-0.025em] leading-tight text-[var(--ink)]">
            Styles &amp; Token Studio
          </h2>
          <p className="text-[13.5px] leading-[1.47] text-[var(--ink-muted)] max-w-[62ch]">
            Complete brand aesthetic kits, OKLCH color calibration, page layout blueprints, and interactive motion/token labs.
          </p>
        </div>

        {subView === 'kits' && (
          <div className="relative sm:w-56 shrink-0">
            <Search className="w-3.5 h-3.5 text-[var(--ink-subtle)] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Filter brand kit, vibe…"
              aria-label="Filter style kits"
              spellCheck={false}
              className="w-full h-9 pl-8 pr-3 rounded-[10px] bg-[var(--surface-subtle)] text-base sm:text-[13px] text-[var(--ink)] placeholder:text-[var(--ink-subtle)] outline-none focus:ring-2 focus:ring-[var(--accent)]/40"
            />
          </div>
        )}
      </div>

      {/* Sub-view segmented capsules */}
      <div className="overflow-x-auto demo-no-scrollbar pb-1">
        <div
          ref={subPillRef}
          role="tablist"
          aria-label="Styles sections"
          className="relative inline-flex items-center p-[3px] rounded-full bg-[var(--surface-subtle)] min-w-max"
        >
          <span
            aria-hidden="true"
            className="pointer-events-none absolute top-[3px] bottom-[3px] left-0 rounded-full bg-[var(--surface)] dark:bg-[#3a3a3c] shadow-sm transition-[transform,width,opacity] duration-[240ms] ease-[cubic-bezier(0.22,1,0.36,1)]"
            style={{
              transform: `translateX(${subThumb.left}px)`,
              width: subThumb.width,
              opacity: subThumb.width > 0 ? 1 : 0,
            }}
          />
          {(
            [
              ['kits', `Brand Kits ${styleKits.length}`],
              ['colors', 'Colors & OKLCH'],
              ['blueprints', `Page Blueprints ${blueprints.length}`],
              ['motion', 'Motion & Tokens'],
            ] as [StylesSubView, string][]
          ).map(([id, label]) => (
            <button
              key={id}
              ref={(el) => {
                subBtnRefs.current[id] = el;
              }}
              type="button"
              role="tab"
              aria-selected={subView === id}
              onClick={() => switchSubView(id)}
              className={`relative z-10 px-3.5 py-1.5 rounded-full text-[12.5px] font-medium whitespace-nowrap transition-colors cursor-pointer ${
                subView === id
                  ? 'text-[var(--ink)]'
                  : 'text-[var(--ink-muted)] hover:text-[var(--ink)]'
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      <div className="overflow-x-clip">
        <div
          key={`${subView}-${subMotion.seq}`}
          className={
            subMotion.seq === 0
              ? undefined
              : subMotion.dir > 0
              ? 'page-scroll-sub-next'
              : 'page-scroll-sub-prev'
          }
        >
      {/* 1. Brand Kits */}
      {subView === 'kits' && (
        filteredKits.length === 0 ? (
          <div className="rounded-[18px] bg-[var(--surface-subtle)] py-16 text-center text-[13px] text-[var(--ink-muted)]">
            No matching brand kits for &ldquo;{query}&rdquo;.
          </div>
        ) : (
          <div className="grid sm:grid-cols-2 gap-x-7 gap-y-10">
            {filteredKits.map((kit) => (
              <BrandKitCard key={kit.id} kit={kit} highlighted={highlightedId === kit.id} />
            ))}
          </div>
        )
      )}

      {/* 2. Colors & OKLCH Workbench */}
      {subView === 'colors' && (
        <div className="space-y-8">
          {/* OKLCH Ramp Builder */}
          <section className="rounded-[18px] bg-[var(--surface-subtle)] p-5 space-y-4">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <h3 className="font-display text-[17px] font-semibold text-[var(--ink)]">
                  Single-hue OKLCH ramp
                </h3>
                <p className="text-[12.5px] text-[var(--ink-muted)] mt-0.5">
                  Perceptually uniform lightness across 7 steps with zero hue drift.
                </p>
              </div>
              <CopyButton text={oklchCss} label="Copy CSS ramp" doneLabel="Copied" />
            </div>

            <div className="flex flex-wrap gap-1.5">
              {OKLCH_HUE_PRESETS.map((p) => (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => {
                    setHue(p.hue);
                    setChroma(p.chroma);
                  }}
                  className="px-3 py-1 rounded-full bg-[var(--surface)] shadow-[0_0_0_1px_var(--ring)] hover:bg-[var(--surface-hover)] text-[11.5px] font-medium text-[var(--ink)] cursor-pointer"
                >
                  {p.label}
                </button>
              ))}
            </div>

            <div className="grid sm:grid-cols-2 gap-4 text-[12px]">
              <label className="space-y-1.5">
                <div className="flex justify-between">
                  <span className="text-[var(--ink-muted)] font-medium">Hue</span>
                  <span className="font-mono tabular-nums text-[var(--ink)]">{hue}°</span>
                </div>
                <input
                  type="range"
                  min={0}
                  max={360}
                  value={hue}
                  onChange={(e) => setHue(Number(e.target.value))}
                  className="w-full accent-[var(--accent)] cursor-pointer"
                />
              </label>
              <label className="space-y-1.5">
                <div className="flex justify-between">
                  <span className="text-[var(--ink-muted)] font-medium">Chroma</span>
                  <span className="font-mono tabular-nums text-[var(--ink)]">{chroma.toFixed(2)}</span>
                </div>
                <input
                  type="range"
                  min={0.02}
                  max={0.26}
                  step={0.01}
                  value={chroma}
                  onChange={(e) => setChroma(Number(e.target.value))}
                  className="w-full accent-[var(--accent)] cursor-pointer"
                />
              </label>
            </div>

            <div className="grid grid-cols-7 gap-2">
              {oklchSteps.map((s) => (
                <button
                  key={s.step}
                  type="button"
                  title={`Copy ${s.value}`}
                  onClick={() => copyOklchSwatch(s.step, s.value)}
                  className="h-16 rounded-xl flex items-end justify-center pb-1.5 font-mono text-[10px] font-semibold transition-transform active:scale-95 hover:scale-[1.03] cursor-pointer"
                  style={{
                    backgroundColor: s.value,
                    color: s.darkText ? '#111111' : '#FFFFFF',
                  }}
                >
                  {copiedSwatch === s.step ? 'Copied' : s.step}
                </button>
              ))}
            </div>
          </section>

          {/* WCAG 2.2 Contrast Checker */}
          <section className="grid lg:grid-cols-2 gap-6">
            <div className="rounded-[18px] bg-[var(--surface-subtle)] p-5 space-y-4">
              <div className="space-y-0.5">
                <h3 className="font-display text-[17px] font-semibold text-[var(--ink)]">
                  WCAG 2.2 contrast checker
                </h3>
                <p className="text-[12.5px] text-[var(--ink-muted)]">
                  Verify AA Normal (4.5:1), AA Large/UI (3:1), and AAA (7:1) luminance math.
                </p>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {CONTRAST_PRESET_PAIRS.map((pair) => (
                  <button
                    key={pair.label}
                    type="button"
                    onClick={() => {
                      setFgHex(pair.fg);
                      setBgHex(pair.bg);
                    }}
                    className="px-2.5 py-1 rounded-full bg-[var(--surface)] shadow-[0_0_0_1px_var(--ring)] text-[11px] font-medium text-[var(--ink-muted)] hover:text-[var(--ink)] cursor-pointer"
                  >
                    {pair.label}
                  </button>
                ))}
              </div>
              <div className="grid grid-cols-2 gap-3 text-[12px]">
                <label className="space-y-1">
                  <span className="text-[var(--ink-muted)]">Foreground hex</span>
                  <div className="h-9 px-2 rounded-[9px] bg-[var(--surface)] shadow-[0_0_0_1px_var(--ring)] flex items-center gap-2">
                    <input
                      type="color"
                      aria-label="Pick foreground color"
                      value={/^#[0-9a-fA-F]{6}$/.test(fgHex.trim()) ? fgHex.trim() : '#1D1D1F'}
                      onChange={(e) => setFgHex(e.target.value.toUpperCase())}
                      className="w-5 h-5 rounded border-0 bg-transparent p-0 cursor-pointer shrink-0"
                    />
                    <input
                      type="text"
                      value={fgHex}
                      onChange={(e) => setFgHex(e.target.value)}
                      spellCheck={false}
                      className="w-full bg-transparent font-mono text-base sm:text-[12.5px] text-[var(--ink)] outline-none min-w-0"
                    />
                  </div>
                </label>
                <label className="space-y-1">
                  <span className="text-[var(--ink-muted)]">Background hex</span>
                  <div className="h-9 px-2 rounded-[9px] bg-[var(--surface)] shadow-[0_0_0_1px_var(--ring)] flex items-center gap-2">
                    <input
                      type="color"
                      aria-label="Pick background color"
                      value={/^#[0-9a-fA-F]{6}$/.test(bgHex.trim()) ? bgHex.trim() : '#FFFFFF'}
                      onChange={(e) => setBgHex(e.target.value.toUpperCase())}
                      className="w-5 h-5 rounded border-0 bg-transparent p-0 cursor-pointer shrink-0"
                    />
                    <input
                      type="text"
                      value={bgHex}
                      onChange={(e) => setBgHex(e.target.value)}
                      spellCheck={false}
                      className="w-full bg-transparent font-mono text-base sm:text-[12.5px] text-[var(--ink)] outline-none min-w-0"
                    />
                  </div>
                </label>
              </div>
              <div
                className="rounded-xl p-4 flex items-center justify-between gap-3"
                style={{ backgroundColor: bgHex, color: fgHex, boxShadow: 'inset 0 0 0 1px var(--ring)' }}
              >
                <div>
                  <div className="text-[15px] font-semibold">Sample UI headline</div>
                  <div className="text-[12.5px]">Normal body copy legibility check.</div>
                </div>
                <span className="font-mono text-[22px] font-semibold tabular-nums shrink-0">
                  {ratio ? `${ratio.toFixed(1)}:1` : '—'}
                </span>
              </div>
              {ratio !== null && (
                <div className="flex flex-wrap gap-2 text-[11px] font-medium">
                  {[
                    ['AA Large / UI (3:1)', ratio >= 3],
                    ['AA Normal (4.5:1)', ratio >= 4.5],
                    ['AAA (7:1)', ratio >= 7],
                  ].map(([lbl, pass]) => (
                    <span
                      key={lbl as string}
                      className={`px-2.5 py-1 rounded-full ${
                        pass
                          ? 'bg-emerald-500/14 text-emerald-700 dark:text-emerald-400'
                          : 'bg-red-500/14 text-red-700 dark:text-red-400'
                      }`}
                    >
                      {pass ? 'PASS' : 'FAIL'} · {lbl as string}
                    </span>
                  ))}
                </div>
              )}
            </div>

            {/* Dark Elevation Ladder + Eased Scrim Comparison */}
            <div className="rounded-[18px] bg-[var(--surface-subtle)] p-5 space-y-5">
              <div className="space-y-2.5">
                <h3 className="font-display text-[17px] font-semibold text-[var(--ink)]">
                  Dark mode luminance ladder
                </h3>
                <div className="grid grid-cols-4 gap-2">
                  {[
                    ['Base', '#121212'],
                    ['Card', '#1E1E1E'],
                    ['Pop', '#2D2D2D'],
                    ['Hover', '#383838'],
                  ].map(([lbl, hex]) => (
                    <div
                      key={hex}
                      className="h-16 rounded-xl p-2 flex flex-col justify-between text-white shadow-[inset_0_0_0_1px_rgba(255,255,255,0.1)]"
                      style={{ backgroundColor: hex }}
                    >
                      <span className="text-[10px] opacity-75">{lbl}</span>
                      <span className="font-mono text-[10px]">{hex}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="space-y-2.5">
                <h3 className="font-display text-[15px] font-semibold text-[var(--ink)]">
                  2-stop linear vs. 6-stop eased scrim
                </h3>
                <div className="grid grid-cols-2 gap-2.5">
                  <div
                    className="relative h-24 rounded-xl overflow-hidden flex items-end p-2.5 text-white"
                    style={{ background: 'linear-gradient(135deg, #2563eb, #f59e0b)' }}
                  >
                    <div
                      className="absolute inset-0"
                      style={{ background: 'linear-gradient(to bottom, transparent 35%, rgba(0,0,0,0.72) 100%)' }}
                    />
                    <span className="relative text-[11px] font-medium">2-stop (harsh band)</span>
                  </div>
                  <div
                    className="relative h-24 rounded-xl overflow-hidden flex items-end p-2.5 text-white"
                    style={{ background: 'linear-gradient(135deg, #2563eb, #f59e0b)' }}
                  >
                    <div
                      className="absolute inset-0"
                      style={{
                        background:
                          'linear-gradient(to bottom, rgba(0,0,0,0) 0%, rgba(0,0,0,0.03) 26%, rgba(0,0,0,0.12) 48%, rgba(0,0,0,0.3) 68%, rgba(0,0,0,0.54) 85%, rgba(0,0,0,0.72) 100%)',
                      }}
                    />
                    <span className="relative text-[11px] font-medium">6-stop eased (smooth)</span>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </div>
      )}

      {/* 3. Page Blueprints */}
      {subView === 'blueprints' && (
        <div className="space-y-5">
          <div className="flex items-center justify-between">
            <p className="text-[13px] text-[var(--ink-muted)]">
              Copy-ready application shells tested for web and mobile proportions.
            </p>
            <div className="inline-flex items-center p-[3px] rounded-full bg-[var(--surface-subtle)]">
              <button
                type="button"
                onClick={() => setBpMobile(false)}
                className={`h-7 px-2.5 rounded-full text-[11.5px] font-medium inline-flex items-center gap-1 cursor-pointer ${
                  !bpMobile ? 'bg-[var(--surface)] text-[var(--ink)] shadow-sm' : 'text-[var(--ink-muted)]'
                }`}
              >
                <Monitor className="w-3.5 h-3.5" /> Desktop
              </button>
              <button
                type="button"
                onClick={() => setBpMobile(true)}
                className={`h-7 px-2.5 rounded-full text-[11.5px] font-medium inline-flex items-center gap-1 cursor-pointer ${
                  bpMobile ? 'bg-[var(--surface)] text-[var(--ink)] shadow-sm' : 'text-[var(--ink-muted)]'
                }`}
              >
                <Smartphone className="w-3.5 h-3.5" /> Mobile
              </button>
            </div>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-x-7 gap-y-9">
            {blueprints.map((bp) => (
              <article key={bp.id} className="flex flex-col gap-3">
                <div className="rounded-[18px] specimen-stage p-4">
                  <BlueprintWireframe kind={bp.kind} mobile={bpMobile} />
                </div>
                <div className="space-y-1.5 px-0.5">
                  <h3 className="font-display text-[15px] font-semibold text-[var(--ink)]">
                    {bp.name}
                  </h3>
                  <p className="text-[12.5px] leading-[1.45] text-[var(--ink-muted)]">{bp.summary}</p>
                  <div className="text-[11px] font-mono text-[var(--ink-subtle)]">{bp.gridSpec}</div>
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    <CopyButton text={bp.prompt} label="Copy prompt" doneLabel="Copied" />
                    <CopyButton text={bp.tailwindSnippet} label="Copy shell" doneLabel="Copied" />
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      )}

      {/* 4. Motion & Tokens (absorbed from Playbook) */}
      {subView === 'motion' && (
        <div className="space-y-10">
          <div className="grid lg:grid-cols-2 gap-6">
            <section className="rounded-[18px] bg-[var(--surface-subtle)] p-5 space-y-4">
              <div className="flex items-center justify-between gap-3">
                <div>
                  <h3 className="font-display text-[16px] font-semibold text-[var(--ink)]">
                    Easing curve racer
                  </h3>
                  <p className="text-[12.5px] text-[var(--ink-muted)] mt-0.5">
                    Compare how four timing curves travel over 650ms.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setRaced((r) => !r)}
                  className="px-3.5 py-1.5 rounded-full bg-[var(--ink)] text-[var(--bg)] text-xs font-medium active:scale-95 transition cursor-pointer"
                >
                  Race
                </button>
              </div>
              <div className="space-y-3">
                {CURVES.map((c) => (
                  <div key={c.name} className="space-y-1">
                    <div className="flex items-baseline justify-between text-xs gap-2">
                      <span className="font-mono font-medium text-[var(--ink)]">{c.name}</span>
                      <span className="text-[11px] text-[var(--ink-subtle)] text-right">{c.note}</span>
                    </div>
                    <div className="h-6 rounded-full bg-[var(--surface)] shadow-[inset_0_0_0_1px_var(--ring)] relative flex items-center overflow-hidden">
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

            <section className="rounded-[18px] bg-[var(--surface-subtle)] p-5 space-y-4">
              <div className="flex items-center justify-between gap-3">
                <div>
                  <h3 className="font-display text-[16px] font-semibold text-[var(--ink)]">
                    Duration scale tester
                  </h3>
                  <p className="text-[12.5px] text-[var(--ink-muted)] mt-0.5">
                    Select a token and trigger the bar to feel the speed.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setPulse((p) => !p)}
                  className="px-3.5 py-1.5 rounded-full bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-white text-xs font-medium active:scale-95 transition cursor-pointer"
                >
                  Test {testMs}ms
                </button>
              </div>
              <div className="h-12 rounded-[12px] bg-[var(--surface)] shadow-[inset_0_0_0_1px_var(--ring)] px-3 flex items-center overflow-hidden">
                <div
                  className="h-5 w-16 rounded-md bg-[var(--ink)] transition-transform"
                  style={{
                    transitionDuration: `${testMs}ms`,
                    transitionTimingFunction: 'cubic-bezier(0.16, 1, 0.3, 1)',
                    transform: pulse ? 'translateX(220px)' : 'translateX(0px)',
                  }}
                />
              </div>
              <div className="flex flex-col">
                {DURATION_TOKENS.map((token) => (
                  <button
                    key={token.name}
                    type="button"
                    onClick={() => {
                      setTestMs(token.ms);
                      setPulse((p) => !p);
                    }}
                    className={`w-full px-3 py-2 rounded-[9px] flex items-center justify-between text-left text-xs transition-colors cursor-pointer ${
                      testMs === token.ms
                        ? 'bg-[var(--accent-soft)] text-[var(--accent-text)] font-medium'
                        : 'hover:bg-[var(--surface-hover)] text-[var(--ink)]'
                    }`}
                  >
                    <span>
                      {token.name} — <span className="text-[var(--ink-muted)] font-normal">{token.use}</span>
                    </span>
                    <span className="font-mono tabular-nums shrink-0 ml-2">{token.ms}ms</span>
                  </button>
                ))}
              </div>
            </section>
          </div>

          <section className="space-y-4">
            <div>
              <h3 className="font-display text-[20px] font-semibold text-[var(--ink)]">
                Starter CSS &amp; token presets
              </h3>
              <p className="text-[13px] text-[var(--ink-muted)] mt-0.5">
                Copy semantic custom properties directly or download a ready-to-import stylesheet.
              </p>
            </div>
            <div className="grid sm:grid-cols-2 gap-x-8 gap-y-6">
              {TOKEN_PRESETS.map((preset) => (
                <div key={preset.id} className="border-t border-[var(--ring)] pt-4 flex flex-col gap-2.5">
                  <div>
                    <h4 className="text-[14px] font-semibold text-[var(--ink)]">{preset.title}</h4>
                    <p className="text-[12.5px] text-[var(--ink-muted)] mt-0.5">{preset.summary}</p>
                  </div>
                  <div className="flex flex-wrap items-center gap-2">
                    <CopyButton text={preset.css} label="Copy CSS" doneLabel="CSS copied" />
                    <a
                      href={`/api/tokens?preset=${encodeURIComponent(preset.id)}&download=1`}
                      download={`${preset.id}-tokens.css`}
                      className="h-8 px-3 rounded-full border border-[var(--ring-strong)] hover:bg-[var(--surface-subtle)] text-[12px] font-medium text-[var(--ink-muted)] hover:text-[var(--ink)] inline-flex items-center gap-1.5 transition-colors"
                    >
                      <Download className="w-3.5 h-3.5" />
                      Download .css
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section className="space-y-4">
            <div>
              <h3 className="font-display text-[20px] font-semibold text-[var(--ink)]">
                Crafted with this library
              </h3>
              <p className="text-[13px] text-[var(--ink-muted)] mt-0.5">
                {DOGFOOD_ITEMS.length} Apple HIG, audio, and interaction patterns running on this site itself.
              </p>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-5">
              {DOGFOOD_ITEMS.map((item, idx) => (
                <div key={item.id} className="border-t border-[var(--ring)] pt-3.5 space-y-1">
                  <div className="flex items-baseline justify-between gap-2">
                    <h4 className="text-[13.5px] font-semibold text-[var(--ink)]">{item.label}</h4>
                    <span className="font-mono text-[10.5px] text-[var(--ink-subtle)] tabular-nums">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                  </div>
                  <p className="text-[12.5px] leading-[1.5] text-[var(--ink-muted)]">{item.note}</p>
                  <code className="block pt-0.5 text-[10.5px] font-mono text-[var(--accent-text)]">
                    {item.id}
                  </code>
                </div>
              ))}
            </div>
          </section>
        </div>
      )}
        </div>
      </div>
    </div>
  );
}
