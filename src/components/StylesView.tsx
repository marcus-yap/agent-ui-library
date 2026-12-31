import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { Check, Copy, Download, Monitor, Plus, Search, Smartphone } from 'lucide-react';
import type {
  CustomAccentSelection,
  FontCategoryId,
  FontPairing,
  LayoutBlueprint,
  StyleKit,
  StylePalette,
} from '../types/catalog';
import { FONT_CATEGORIES } from '../data/fonts';
import { CONTRAST_PRESET_PAIRS, OKLCH_HUE_PRESETS } from '../data/styles';
import { oklchToHex } from '../utils/brandExport';
import { rankFonts, rankStyleKits } from '../utils/smartSearch';

export type StylesSubView = 'kits' | 'fonts' | 'colors' | 'blueprints';

const STYLES_SUB_ORDER: StylesSubView[] = ['kits', 'fonts', 'colors', 'blueprints'];

interface StylesViewProps {
  styleKits: StyleKit[];
  fontPairings: FontPairing[];
  blueprints: LayoutBlueprint[];
  initialSubView?: StylesSubView;
  onSubViewChange?: (sub: StylesSubView) => void;
  focusedStyleId?: string | null;
  focusedFontId?: string | null;
  selectedStyleKitId?: string | null;
  selectedFontId?: string | null;
  selectedBlueprintId?: string | null;
  savedAccent?: CustomAccentSelection | null;
  onSelectStyleKit?: (id: string) => void;
  onSelectFont?: (id: string) => void;
  onSelectBlueprint?: (id: string) => void;
  onSaveAccent?: (accent: CustomAccentSelection) => void;
}

const TOKEN_PRESETS = [
  { id: 'apple-hig', title: 'Apple HIG Light & Dark', summary: 'SF Pro system stack, soft neutral surfaces, and blue accent pairs.', css: `:root {\n  --bg: #f7f7f9;\n  --surface: #ffffff;\n  --ink: #242428;\n  --accent: #0071e3;\n}\n.dark {\n  --bg: #18181b;\n  --surface: #202024;\n  --ink: #ececf0;\n  --accent: #3b9eff;\n}` },
  { id: 'dark-ladder', title: 'Dark Mode Elevation Ladder', summary: '4-step luminance ramp (#121212 → #383838) with alpha hairlines.', css: `:root.dark {\n  --elev-0: #121212;\n  --elev-1: #1e1e1e;\n  --elev-2: #2d2d2d;\n  --elev-3: #383838;\n}` },
  { id: 'motion', title: 'Motion & Easing Scale', summary: 'ease-out/ease-in curves, press timing, and reduced-motion baseline.', css: `:root {\n  --dur-press: 100ms;\n  --dur-micro: 180ms;\n  --dur-transition: 240ms;\n  --ease-out: cubic-bezier(0.16, 1, 0.3, 1);\n}` },
  { id: 'all', title: 'Complete Starter Tokens', summary: 'Palette, dark elevation ladder, radii, and motion curves combined.', css: `:root {\n  --bg: #f7f7f9;\n  --surface: #ffffff;\n  --ink: #242428;\n  --accent: #0071e3;\n  --radius-md: 12px;\n  --ease-out: cubic-bezier(0.16, 1, 0.3, 1);\n}` },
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
        <Copy className={`w-3.5 h-3.5 absolute transition-[opacity,transform,filter] duration-[180ms] ease-out ${copied ? 'opacity-0 scale-75 blur-[3px]' : 'opacity-100 scale-100 blur-0'}`} />
        <Check className={`w-3.5 h-3.5 absolute text-emerald-700 dark:text-emerald-400 transition-[opacity,transform,filter] duration-[180ms] ease-out ${copied ? 'opacity-100 scale-100 blur-0' : 'opacity-0 scale-75 blur-[3px]'}`} />
      </span>
      <span className={copied ? 'text-emerald-700 dark:text-emerald-400' : ''}>
        {copied ? doneLabel : label}
      </span>
    </button>
  );
}

function BrandSelectButton({
  selected,
  label = 'Brand',
  activeLabel = 'In brand',
  onClick,
}: {
  selected: boolean;
  label?: string;
  activeLabel?: string;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={selected}
      className={`h-8 px-3 rounded-full text-[12px] font-medium inline-flex items-center gap-1 active:scale-[0.97] transition cursor-pointer shrink-0 ${
        selected
          ? 'bg-[var(--accent-soft)] text-[var(--accent-text)]'
          : 'bg-[var(--surface-subtle)] hover:bg-[var(--surface-hover)] text-[var(--ink-muted)] hover:text-[var(--ink)]'
      }`}
    >
      {selected ? <Check className="w-3.5 h-3.5" /> : <Plus className="w-3.5 h-3.5" />}
      <span>{selected ? activeLabel : label}</span>
    </button>
  );
}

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
  return (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05);
}

function KitScene({ kit, palette, onToggleDark, darkVariant }: { kit: StyleKit; palette: StylePalette; onToggleDark: () => void; darkVariant: boolean }) {
  const kind = kit.previewKind ?? 'apple-hig';
  const accentIsLight = (hexToLuminance(palette.accent) ?? 0) > 0.42;
  const accentInk = accentIsLight ? '#111111' : '#FFFFFF';
  const displayFont = kit.displayFontCss;
  const bodyFont = kit.bodyFontCss;

  const DarkBtn = kit.dark ? (
    <button
      type="button"
      onClick={onToggleDark}
      className="px-2 py-0.5 rounded-full text-[9.5px] font-medium cursor-pointer shrink-0"
      style={{ backgroundColor: palette.surface, color: palette.muted, border: `1px solid ${palette.border}` }}
    >
      {darkVariant ? 'Light' : 'Dark'}
    </button>
  ) : null;

  if (kind === 'brutalist') {
    return (
      <div
        className="h-44 p-4 flex flex-col justify-between"
        style={{
          backgroundColor: palette.bg,
          color: palette.ink,
          border: '2px solid #111111',
          borderRadius: '2px',
          boxShadow: '5px 5px 0 #111111',
          fontFamily: bodyFont,
        }}
      >
        <div className="flex items-center justify-between gap-2">
          <span className="px-2 py-0.5 text-[10px] font-bold bg-[#FFE600] text-[#111111] border-2 border-[#111111]">
            ISSUE 04
          </span>
          <span className="text-[10px] font-bold">ZINE / 2026</span>
        </div>
        <div className="text-[22px] font-bold leading-[0.98] tracking-[-0.03em]" style={{ fontFamily: displayFont }}>
          LOUD PRINT.<br />ZERO SUBTLE.
        </div>
        <div className="flex items-center gap-2">
          <span
            className="px-3 py-1 text-[10.5px] font-bold border-2 border-[#111111]"
            style={{ backgroundColor: palette.accent, color: accentInk, boxShadow: '2px 2px 0 #111111' }}
          >
            SHIP IT →
          </span>
          <span className="px-2 py-1 text-[10px] font-bold bg-white border-2 border-[#111111]">
            DOCS
          </span>
        </div>
      </div>
    );
  }

  if (kind === 'clay3d') {
    return (
      <div
        className="h-44 p-4 flex flex-col justify-between"
        style={{
          backgroundColor: palette.bg,
          color: palette.ink,
          borderRadius: '24px',
          boxShadow: 'inset 0 0 0 1px rgba(43,36,32,0.08), 0 10px 24px -14px rgba(43,36,32,0.2)',
          fontFamily: bodyFont,
        }}
      >
        <div className="flex items-center justify-between">
          <span className="px-2.5 py-1 rounded-full text-[10px] font-bold bg-[#1CA39A]/15 text-[#147972]">
            Streak · 12 days
          </span>
          <span className="w-6 h-6 rounded-full bg-[#FF6B4A]/20 flex items-center justify-center text-[11px]">★</span>
        </div>
        <div className="p-3 rounded-[18px] bg-white shadow-[0_6px_0_rgba(43,36,32,0.08)] flex items-center justify-between gap-2">
          <div>
            <div className="text-[14px] font-bold leading-tight" style={{ fontFamily: displayFont }}>Daily Practice</div>
            <div className="text-[10px] opacity-65 mt-0.5">3 quick rounds left</div>
          </div>
          <span
            className="px-3 py-1.5 rounded-[14px] text-[11px] font-bold text-white"
            style={{ backgroundColor: palette.accent, boxShadow: '0 4px 0 #d94b2d' }}
          >
            Start
          </span>
        </div>
      </div>
    );
  }

  if (kind === 'hardware-te') {
    return (
      <div
        className="h-44 p-4 flex flex-col justify-between"
        style={{
          backgroundColor: palette.bg,
          color: palette.ink,
          borderRadius: '14px',
          boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.65), inset 0 -2px 0 rgba(0,0,0,0.12), 0 0 0 1px rgba(0,0,0,0.16)',
          fontFamily: bodyFont,
        }}
      >
        <div className="flex items-center justify-between text-[9.5px] font-medium tracking-wide opacity-75">
          <span>OP-04 FIELD</span>
          <span>BPM 124</span>
        </div>
        <div
          className="h-14 rounded-[4px] px-3 flex items-center justify-between"
          style={{ backgroundColor: '#C4CEB5', color: '#1B2418', boxShadow: 'inset 0 2px 4px rgba(0,0,0,0.22)' }}
        >
          <span className="text-[18px] font-semibold tracking-tight tabular-nums">04:18.2</span>
          <div className="flex items-end gap-1 h-7">
            {[40, 80, 55, 100, 65].map((h, i) => (
              <span key={i} className="w-1.5 bg-[#1B2418]" style={{ height: `${h}%` }} />
            ))}
          </div>
        </div>
        <div className="flex items-center justify-between gap-2">
          <div className="flex gap-2">
            {['#FF4F00', '#232623', '#F5F5F0', '#F5C400'].map((c, i) => (
              <span
                key={i}
                className="w-7 h-7 rounded-full"
                style={{ backgroundColor: c, boxShadow: '0 2px 0 rgba(0,0,0,0.28), inset 0 1px 1px rgba(255,255,255,0.35)' }}
              />
            ))}
          </div>
          <span className="text-[9px] font-semibold opacity-70">REC ●</span>
        </div>
      </div>
    );
  }

  if (kind === 'maison') {
    return (
      <div
        className="h-44 p-5 flex flex-col justify-between"
        style={{
          backgroundColor: palette.bg,
          color: palette.ink,
          borderRadius: '0px',
          boxShadow: `inset 0 0 0 1px ${palette.border}`,
          fontFamily: bodyFont,
        }}
      >
        <div className="flex items-center justify-between text-[9px] tracking-[0.22em] uppercase opacity-70">
          <span>Collection VIII</span>
          {DarkBtn ?? <span>Paris</span>}
        </div>
        <div className="text-center space-y-1">
          <div className="text-[24px] font-medium tracking-[0.06em] uppercase leading-none" style={{ fontFamily: displayFont }}>
            Maison Sol
          </div>
          <div className="text-[10px] tracking-[0.16em] uppercase" style={{ color: palette.accent }}>
            Autumn / Winter
          </div>
        </div>
        <div className="flex items-center justify-between pt-2" style={{ borderTop: `1px solid ${palette.border}` }}>
          <span className="text-[9.5px] tracking-[0.12em] uppercase opacity-70">0px Geometry</span>
          <span className="text-[9.5px] tracking-[0.14em] uppercase" style={{ color: palette.accent }}>Explore →</span>
        </div>
      </div>
    );
  }

  if (kind === 'crt-terminal') {
    return (
      <div
        className="relative h-44 p-4 flex flex-col justify-between overflow-hidden"
        style={{
          backgroundColor: palette.bg,
          color: palette.ink,
          borderRadius: '4px',
          boxShadow: `inset 0 0 0 1px ${palette.border}`,
          fontFamily: bodyFont,
        }}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-[0.06]"
          style={{ backgroundImage: 'repeating-linear-gradient(0deg, #FFB000 0px, #FFB000 1px, transparent 1px, transparent 3px)' }}
        />
        <div className="relative flex justify-between text-[10px]" style={{ color: palette.accent }}>
          <span>[SYS:ONLINE]</span>
          <span>tty0 · 9600bps</span>
        </div>
        <div className="relative space-y-1 text-[11px] leading-snug">
          <div><span style={{ color: palette.accent }}>&gt;</span> mount --tokens --amber</div>
          <div className="opacity-75">OK: 16 kits loaded in 4ms</div>
          <div><span style={{ color: palette.accent }}>&gt;</span> status _</div>
        </div>
        <div className="relative text-[9.5px] flex justify-between opacity-75">
          <span>MEM 64KB FREE</span>
          <span style={{ color: palette.accent }}>READY</span>
        </div>
      </div>
    );
  }

  if (kind === 'spatial-glass') {
    return (
      <div
        className="relative h-44 p-4 flex flex-col justify-between overflow-hidden"
        style={{
          borderRadius: '20px',
          background: 'radial-gradient(circle at 20% 20%, #3b4b7a 0%, #172038 55%, #0d121f 100%)',
          color: palette.ink,
          fontFamily: bodyFont,
        }}
      >
        <div className="flex items-center justify-between">
          <span className="px-2.5 py-0.5 rounded-full text-[10px] bg-white/12 backdrop-blur-xl border border-white/25">
            Spatial Window
          </span>
          <span className="w-2 h-2 rounded-full" style={{ backgroundColor: palette.accent }} />
        </div>
        <div className="rounded-[16px] p-3 bg-white/12 backdrop-blur-2xl border border-white/25 shadow-[inset_0_1px_0_rgba(255,255,255,0.35)] flex items-center justify-between gap-2">
          <div>
            <div className="text-[14px] font-semibold leading-tight" style={{ fontFamily: displayFont }}>
              Layered Depth
            </div>
            <div className="text-[10px] opacity-75 mt-0.5">blur(28px) · specular rim</div>
          </div>
          <span className="px-2.5 py-1 rounded-full text-[10px] font-semibold bg-white/20 border border-white/30">
            Open
          </span>
        </div>
        <div className="mx-auto w-20 h-1 rounded-full bg-white/35" />
      </div>
    );
  }

  if (kind === 'editorial-press' || kind === 'japandi-stone') {
    return (
      <div
        className="h-44 p-4 flex flex-col justify-between"
        style={{
          backgroundColor: palette.bg,
          color: palette.ink,
          borderRadius: `${kit.radiusPx ?? 8}px`,
          boxShadow: `inset 0 0 0 1px ${palette.border}`,
          fontFamily: bodyFont,
        }}
      >
        <div className="flex items-center justify-between pb-2 text-[9.5px]" style={{ borderBottom: `1px solid ${palette.border}`, color: palette.muted }}>
          <span>{kind === 'editorial-press' ? 'QUARTERLY REVIEW' : 'Studio Journal'}</span>
          {DarkBtn ?? <span style={{ color: palette.accent }}>{kind === 'editorial-press' ? 'Vol. 12' : 'No. 04'}</span>}
        </div>
        <div className="space-y-1.5">
          <div className="text-[20px] font-semibold leading-[1.1] tracking-[-0.02em]" style={{ fontFamily: displayFont }}>
            {kind === 'editorial-press' ? 'Essays on durable software.' : 'Quiet spaces, warm light.'}
          </div>
          <p className="text-[10px] leading-relaxed max-w-[34ch]" style={{ color: palette.muted }}>
            {kind === 'editorial-press' ? 'Unhurried serif rhythm framed by crisp hairline rules.' : 'Double whitespace and low-contrast natural stone.'}
          </p>
        </div>
        <span className="text-[10px] font-medium" style={{ color: palette.accent }}>Read chapter →</span>
      </div>
    );
  }

  if (kind === 'swiss-braun' || kind === 'archival-manual') {
    return (
      <div
        className="h-44 p-4 flex flex-col justify-between"
        style={{
          backgroundColor: palette.bg,
          color: palette.ink,
          borderRadius: `${kit.radiusPx ?? 4}px`,
          boxShadow: `inset 0 0 0 1px ${palette.border}`,
          fontFamily: bodyFont,
        }}
      >
        <div className="grid grid-cols-3 text-[9px] font-mono pb-1.5" style={{ borderBottom: `1px solid ${palette.border}` }}>
          <span>REF 04-B</span>
          <span className="text-center">GRID 4PX</span>
          <span className="text-right font-semibold" style={{ color: palette.accent }}>ACTIVE</span>
        </div>
        <div className="flex items-end justify-between gap-2">
          <div className="text-[19px] font-semibold leading-none tracking-[-0.03em]" style={{ fontFamily: displayFont }}>
            {kind === 'swiss-braun' ? 'Form follows grid.' : 'Spec Sheet 2.1'}
          </div>
          <span className="w-7 h-7 shrink-0" style={{ backgroundColor: palette.accent, borderRadius: kind === 'swiss-braun' ? '9999px' : '2px' }} />
        </div>
        <div className="grid grid-cols-3 gap-2 pt-2 text-[9px] font-mono tabular-nums" style={{ borderTop: `1px solid ${palette.border}` }}>
          <div><div style={{ color: palette.muted }}>TOL</div><div>±0.2mm</div></div>
          <div><div style={{ color: palette.muted }}>WT</div><div>412g</div></div>
          <div><div style={{ color: palette.muted }}>TEMP</div><div>21°C</div></div>
        </div>
      </div>
    );
  }

  if (kind === 'telemetry-night') {
    return (
      <div
        className="h-44 p-4 flex flex-col justify-between"
        style={{ backgroundColor: palette.bg, color: palette.ink, borderRadius: '14px', boxShadow: `inset 0 0 0 1px ${palette.border}`, fontFamily: bodyFont }}
      >
        <div className="flex items-center justify-between text-[10px]">
          <span className="font-semibold">SQ 21 → EWR</span>
          <span className="px-2 py-0.5 rounded-full text-[9.5px] font-semibold" style={{ backgroundColor: 'rgba(52,199,89,0.16)', color: '#34C759' }}>
            ON TIME
          </span>
        </div>
        <div className="flex items-baseline justify-between">
          <span className="text-[28px] font-bold font-mono tabular-nums leading-none" style={{ fontFamily: displayFont }}>06:14</span>
          <span className="text-[11px] font-mono" style={{ color: palette.muted }}>GATE B4</span>
        </div>
        <div className="h-1.5 rounded-full bg-white/10 overflow-hidden">
          <div className="h-full w-2/3 rounded-full" style={{ backgroundColor: palette.accent }} />
        </div>
      </div>
    );
  }

  // Distinct default/remaining layouts (apple-hig, linear-dark, arch-mono, cobalt-consumer, fintech-slate)
  return (
    <div
      className="h-44 p-4 flex flex-col justify-between transition-colors duration-200"
      style={{
        backgroundColor: palette.bg,
        color: palette.ink,
        borderRadius: `${kit.radiusPx ?? 14}px`,
        boxShadow: `inset 0 0 0 1px ${palette.border}`,
        fontFamily: bodyFont,
      }}
    >
      <div className="flex items-center justify-between pb-2 text-[10.5px]" style={{ borderBottom: `1px solid ${palette.border}` }}>
        <span className="font-semibold tracking-tight">{kit.name}</span>
        <div className="flex items-center gap-2">
          {DarkBtn}
          <span className="w-2 h-2 rounded-full" style={{ backgroundColor: palette.accent }} />
        </div>
      </div>
      <div className="grid grid-cols-12 gap-3 items-center">
        <div className="col-span-7 space-y-1.5">
          <div className="text-[15px] font-semibold tracking-[-0.025em] leading-tight" style={{ fontFamily: displayFont }}>
            {kit.vibe}
          </div>
          <div className="flex items-center gap-1.5 pt-1">
            <span
              className="px-2.5 py-1 text-[10px] font-semibold"
              style={{
                borderRadius: kind === 'linear-dark' || kind === 'fintech-slate' ? '6px' : '9999px',
                backgroundColor: palette.accent,
                color: accentInk,
              }}
            >
              Get started
            </span>
          </div>
        </div>
        <div
          className="col-span-5 p-2.5 flex flex-col justify-between h-16"
          style={{
            backgroundColor: palette.surface,
            border: `1px solid ${palette.border}`,
            borderRadius: `${Math.max(4, (kit.radiusPx ?? 12) - 4)}px`,
          }}
        >
          <span className="text-[8.5px] font-mono" style={{ color: palette.muted }}>
            {kind === 'fintech-slate' ? 'SETTLED' : 'LATENCY'}
          </span>
          <span className="text-[15px] font-semibold font-mono tabular-nums leading-none">
            {kind === 'fintech-slate' ? '$48.2k' : '14ms'}
          </span>
        </div>
      </div>
    </div>
  );
}

function BrandKitCard({
  kit,
  highlighted = false,
  selected = false,
  onSelectBrand,
}: {
  kit: StyleKit;
  highlighted?: boolean;
  selected?: boolean;
  onSelectBrand?: (id: string) => void;
}) {
  const [darkVariant, setDarkVariant] = useState(Boolean(kit.defaultDark));
  const palette = darkVariant && kit.dark ? kit.dark : kit.light;

  return (
    <article
      id={`style-${kit.id}`}
      className={`flex flex-col gap-3 min-w-0 rounded-[18px] scroll-mt-24 ${highlighted ? 'focus-highlight' : ''}`}
    >
      <KitScene kit={kit} palette={palette} darkVariant={darkVariant} onToggleDark={() => setDarkVariant((d) => !d)} />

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
          {onSelectBrand && (
            <BrandSelectButton
              selected={selected}
              onClick={() => onSelectBrand(kit.id)}
            />
          )}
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
        <div className="flex-1 grid grid-cols-2 gap-1.5"><div className={block} /><div className={block} /><div className={block} /><div className={block} /></div>
      </div>
    );
  }
  if (kind === 'bento-hero') {
    return (
      <div className={`${frameClass} h-28 flex flex-col justify-between gap-2`}>
        <div className="mx-auto w-2/3 h-3 rounded bg-[var(--ink)]/20" />
        <div className={`flex-1 grid ${mobile ? 'grid-cols-2' : 'grid-cols-3'} gap-1.5`}><div className={accent} /><div className={block} /><div className={block} /><div className={block} /><div className={block} /><div className={block} /></div>
        <div className="mx-auto w-1/4 h-1.5 rounded bg-[var(--ring-strong)]" />
      </div>
    );
  }
  if (kind === 'split-ide') {
    return (
      <div className={`${frameClass} h-28 flex flex-col gap-1.5`}>
        <div className={`h-3.5 ${block}`} />
        <div className="flex-1 flex gap-1.5">{!mobile && <div className={`w-1/5 ${block}`} />}<div className={`flex-1 ${accent}`} />{!mobile && <div className={`w-1/4 ${block}`} />}</div>
        <div className={`h-2.5 ${block}`} />
      </div>
    );
  }
  if (kind === 'settings-sheet') {
    return (
      <div className={`${frameClass} h-28 flex items-center justify-center`}>
        <div className={`${mobile ? 'w-full' : 'w-3/5'} ${block} p-2 space-y-2`}>
          {[0, 1, 2].map((i) => (
            <div key={i} className="flex items-center justify-between"><span className="h-2 w-1/2 rounded bg-[var(--ring-strong)]" /><span className={`h-2.5 w-6 rounded-full ${i === 0 ? 'bg-[var(--accent)]' : 'bg-[var(--ring)]'}`} /></div>
          ))}
        </div>
      </div>
    );
  }
  if (kind === 'editorial-reader') {
    return (
      <div className={`${frameClass} h-28 flex items-center justify-center`}>
        <div className={`${mobile ? 'w-full' : 'w-1/2'} space-y-2`}><div className="h-3.5 w-4/5 rounded bg-[var(--ink)]/25" /><div className="h-2 w-full rounded bg-[var(--ring-strong)]" /><div className="h-2 w-11/12 rounded bg-[var(--ring-strong)]" /><div className={`h-7 ${accent}`} /></div>
      </div>
    );
  }
  return (
    <div className={`${frameClass} h-28 relative flex flex-col justify-center`}>
      {!mobile && <div className={`absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-4 rounded-full ${accent}`} />}
      <div className={`grid ${mobile ? 'grid-cols-1' : 'grid-cols-2'} gap-1.5`}><div className={`h-10 ${block}`} /><div className={`h-10 ${block}`} /></div>
      {mobile && <div className="absolute bottom-0 inset-x-0 flex items-center justify-center gap-1"><div className={`flex-1 h-4 rounded-full ${accent}`} /><div className={`w-4 h-4 rounded-full ${accent}`} /></div>}
    </div>
  );
}

export function StylesView({
  styleKits,
  fontPairings,
  blueprints,
  initialSubView = 'kits',
  onSubViewChange,
  focusedStyleId,
  focusedFontId,
  selectedStyleKitId,
  selectedFontId,
  selectedBlueprintId,
  savedAccent,
  onSelectStyleKit,
  onSelectFont,
  onSelectBlueprint,
  onSaveAccent,
}: StylesViewProps) {
  const [subView, setSubView] = useState<StylesSubView>(initialSubView);
  const [subMotion, setSubMotion] = useState<{ dir: -1 | 0 | 1; seq: number }>({ dir: 0, seq: 0 });
  const [highlightedId, setHighlightedId] = useState<string | null>(null);
  const [highlightedFontId, setHighlightedFontId] = useState<string | null>(null);
  const [query, setQuery] = useState('');

  // Fonts Studio state
  const [fontCat, setFontCat] = useState<'all' | FontCategoryId>('all');
  const [sampleText, setSampleText] = useState('Calm craft, engineered to last.');
  const [fontScale, setFontScale] = useState<'display' | 'ui' | 'compact'>('display');

  // Colors & OKLCH state
  const [hue, setHue] = useState(savedAccent?.hue ?? 252);
  const [chroma, setChroma] = useState(savedAccent?.chroma ?? 0.18);
  const [fgHex, setFgHex] = useState('#242428');
  const [bgHex, setBgHex] = useState('#F7F7F9');
  const [copiedSwatch, setCopiedSwatch] = useState<string | null>(null);
  const [accentSavedFlash, setAccentSavedFlash] = useState(false);

  // Blueprints viewport toggle
  const [bpMobile, setBpMobile] = useState(false);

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
      window.scrollTo({ top: Math.max(0, el.getBoundingClientRect().top + window.scrollY - 96), behavior: 'smooth' });
    };
    const r1 = window.requestAnimationFrame(() => window.requestAnimationFrame(scrollTarget));
    const t1 = window.setTimeout(scrollTarget, 180);
    const tClear = window.setTimeout(() => setHighlightedId((c) => (c === focusedStyleId ? null : c)), 1400);
    return () => {
      window.cancelAnimationFrame(r1);
      window.clearTimeout(t1);
      window.clearTimeout(tClear);
    };
  }, [focusedStyleId, onSubViewChange]);

  useEffect(() => {
    if (!focusedFontId) return;
    setSubView((prev) => {
      if (prev === 'fonts') return prev;
      const dir: -1 | 1 = STYLES_SUB_ORDER.indexOf('fonts') > STYLES_SUB_ORDER.indexOf(prev) ? 1 : -1;
      setSubMotion((m) => ({ dir, seq: m.seq + 1 }));
      return 'fonts';
    });
    onSubViewChange?.('fonts');
    setFontCat('all');
    setQuery('');
    setHighlightedFontId(focusedFontId);
    const scrollTarget = () => {
      const el = document.getElementById(`font-${focusedFontId}`);
      if (!el) return;
      window.scrollTo({ top: Math.max(0, el.getBoundingClientRect().top + window.scrollY - 96), behavior: 'smooth' });
    };
    const r1 = window.requestAnimationFrame(() => window.requestAnimationFrame(scrollTarget));
    const t1 = window.setTimeout(scrollTarget, 180);
    const tClear = window.setTimeout(() => setHighlightedFontId((c) => (c === focusedFontId ? null : c)), 1400);
    return () => {
      window.cancelAnimationFrame(r1);
      window.clearTimeout(t1);
      window.clearTimeout(tClear);
    };
  }, [focusedFontId, onSubViewChange]);

  const switchSubView = (next: StylesSubView) => {
    if (next === subView) return;
    const dir: -1 | 1 = STYLES_SUB_ORDER.indexOf(next) > STYLES_SUB_ORDER.indexOf(subView) ? 1 : -1;
    setSubMotion((m) => ({ dir, seq: m.seq + 1 }));
    setSubView(next);
    onSubViewChange?.(next);
  };

  const filteredKits = useMemo(() => rankStyleKits(styleKits, query).map((m) => m.item), [styleKits, query]);
  const filteredFonts = useMemo(() => {
    const scoped = fontCat === 'all' ? fontPairings : fontPairings.filter((f) => f.category === fontCat);
    return rankFonts(scoped, query).map((m) => m.item);
  }, [fontPairings, fontCat, query]);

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
  const accent500Hex = oklchToHex(0.55, chroma, hue);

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

  return (
    <div className="space-y-7">
      <div className="pb-5 border-b border-[var(--ring)] flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div className="space-y-1 min-w-0">
          <h2 className="font-display text-[22px] sm:text-[26px] font-semibold tracking-[-0.025em] leading-tight text-[var(--ink)]">
            Styles
          </h2>
          <p className="text-[13.5px] text-[var(--ink-muted)]">
            Kits, fonts, color, and layouts.
          </p>
        </div>

        {(subView === 'kits' || subView === 'fonts') && (
          <div className="relative sm:w-56 shrink-0">
            <Search className="w-3.5 h-3.5 text-[var(--ink-subtle)] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={subView === 'fonts' ? 'Filter SF Pro, serif…' : 'Filter brand kit, vibe…'}
              aria-label={subView === 'fonts' ? 'Filter font pairings' : 'Filter style kits'}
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
              ['fonts', `Fonts ${fontPairings.length}`],
              ['colors', 'Colors'],
              ['blueprints', `Layouts ${blueprints.length}`],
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
                subView === id ? 'text-[var(--ink)]' : 'text-[var(--ink-muted)] hover:text-[var(--ink)]'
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
                  <BrandKitCard
                    key={kit.id}
                    kit={kit}
                    highlighted={highlightedId === kit.id}
                    selected={selectedStyleKitId === kit.id}
                    onSelectBrand={onSelectStyleKit}
                  />
                ))}
              </div>
            )
          )}

          {/* 2. Fonts Studio (inline Family dropdown — max 2 nav levels) */}
          {subView === 'fonts' && (
            <div className="space-y-6">
              <div className="rounded-[18px] bg-[var(--surface-subtle)] p-3.5 flex flex-col sm:flex-row sm:items-center gap-2.5 justify-between">
                <input
                  type="text"
                  value={sampleText}
                  onChange={(e) => setSampleText(e.target.value)}
                  placeholder="Type headline to preview…"
                  aria-label="Live font specimen text"
                  className="flex-1 h-9 px-3 rounded-[10px] bg-[var(--surface)] shadow-[0_0_0_1px_var(--ring)] text-base sm:text-[13.5px] text-[var(--ink)] outline-none focus:ring-2 focus:ring-[var(--accent)]/40"
                />
                <div className="flex flex-wrap items-center gap-2 shrink-0">
                  <select
                    aria-label="Filter fonts by family"
                    value={fontCat}
                    onChange={(e) => setFontCat(e.target.value as 'all' | FontCategoryId)}
                    className="h-9 px-3 rounded-[10px] bg-[var(--surface)] shadow-[0_0_0_1px_var(--ring)] text-[12px] font-medium text-[var(--ink)] outline-none focus:ring-2 focus:ring-[var(--accent)]/40 cursor-pointer"
                  >
                    <option value="all">All families ({fontPairings.length})</option>
                    {FONT_CATEGORIES.map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.label}
                      </option>
                    ))}
                  </select>
                  <div className="inline-flex items-center p-[3px] rounded-full bg-[var(--surface)] shadow-[0_0_0_1px_var(--ring)] shrink-0">
                    {([['display', 'Display'], ['ui', 'UI'], ['compact', 'Compact']] as const).map(([id, label]) => (
                      <button
                        key={id}
                        type="button"
                        onClick={() => setFontScale(id)}
                        className={`px-3 py-1 rounded-full text-[11.5px] font-medium cursor-pointer ${
                          fontScale === id ? 'bg-[var(--ink)] text-[var(--bg)]' : 'text-[var(--ink-muted)] hover:text-[var(--ink)]'
                        }`}
                      >
                        {label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-x-7 gap-y-9">
                {filteredFonts.map((font) => (
                  <article
                    key={font.id}
                    id={`font-${font.id}`}
                    className={`flex flex-col gap-3 min-w-0 rounded-[18px] scroll-mt-24 ${highlightedFontId === font.id ? 'focus-highlight' : ''}`}
                  >
                    <div className="rounded-[18px] bg-[var(--surface)] shadow-[var(--shadow-card)] p-5 space-y-3">
                      <div className="flex items-center justify-between gap-2 text-[10.5px]">
                        <span className="px-2 py-0.5 rounded-full bg-[var(--surface-subtle)] font-medium text-[var(--ink-muted)]">
                          {font.category === 'apple-sf' ? 'Apple SF · Mac / iOS' : `${font.displayFont} + ${font.bodyFont}`}
                        </span>
                        <span className="font-mono text-[var(--ink-subtle)]">{font.trackingSpec}</span>
                      </div>
                      <div
                        className={`font-semibold tracking-[-0.025em] leading-[1.12] text-[var(--ink)] break-words ${
                          fontScale === 'display' ? 'text-[26px] sm:text-[30px]' : fontScale === 'ui' ? 'text-[20px]' : 'text-[16px]'
                        }`}
                        style={{ fontFamily: font.displayCss }}
                      >
                        {sampleText.trim() || 'Calm craft, engineered to last.'}
                      </div>
                      <p className="text-[13px] leading-[1.52] text-[var(--ink-muted)]" style={{ fontFamily: font.bodyCss }}>
                        {font.summary}
                      </p>
                      {font.swiftUiSnippet && (
                        <pre className="p-2.5 rounded-lg bg-[#18181b] text-[#ececf0] font-mono text-[10px] leading-[1.45] overflow-x-auto">
                          <code>{font.swiftUiSnippet}</code>
                        </pre>
                      )}
                    </div>

                    <div className="flex flex-col gap-1.5 px-0.5">
                      <div className="flex items-baseline justify-between gap-2">
                        <h3 className="font-display text-[15px] font-semibold text-[var(--ink)]">{font.name}</h3>
                        <span className="text-[11px] text-[var(--ink-subtle)]">{font.leadingSpec}</span>
                      </div>
                      <div className="text-[11.5px] text-[var(--ink-subtle)]">Best for: {font.bestFor}</div>
                      <div className="flex flex-wrap items-center gap-1.5 pt-0.5">
                        <CopyButton text={font.cssTokens} label="Copy CSS" doneLabel="Copied" />
                        <CopyButton text={font.prompt} label="Copy prompt" doneLabel="Copied" />
                        {font.swiftUiSnippet && (
                          <CopyButton text={font.swiftUiSnippet} label="SwiftUI" doneLabel="Copied" />
                        )}
                        {onSelectFont && (
                          <BrandSelectButton
                            selected={selectedFontId === font.id}
                            onClick={() => onSelectFont(font.id)}
                          />
                        )}
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          )}

          {/* 3. Colors & OKLCH Workbench */}
          {subView === 'colors' && (
            <div className="space-y-8">
              <section className="rounded-[18px] bg-[var(--surface-subtle)] p-5 space-y-4">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <h3 className="font-display text-[17px] font-semibold text-[var(--ink)]">
                      Single-hue OKLCH ramp
                    </h3>
                    <p className="text-[12.5px] text-[var(--ink-muted)] mt-0.5">
                      Perceptually uniform lightness across 7 steps. Click any swatch to copy its CSS value.
                    </p>
                  </div>
                  <div className="flex flex-wrap items-center gap-1.5">
                    <CopyButton text={oklchCss} label="Copy CSS ramp" doneLabel="Copied" />
                    {onSaveAccent && (
                      <button
                        type="button"
                        onClick={() => {
                          onSaveAccent({ hue, chroma, hex: accent500Hex });
                          setAccentSavedFlash(true);
                          window.setTimeout(() => setAccentSavedFlash(false), 1500);
                        }}
                        className="h-8 px-3 rounded-full bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-white text-[12px] font-semibold inline-flex items-center gap-1.5 active:scale-[0.97] transition cursor-pointer"
                      >
                        {accentSavedFlash ? <Check className="w-3.5 h-3.5" /> : <Plus className="w-3.5 h-3.5" />}
                        <span>{accentSavedFlash ? 'Saved to Brand' : 'Save accent to Brand'}</span>
                      </button>
                    )}
                  </div>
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
                      <span className="font-mono tabular-nums text-[var(--ink)]">{hue}° · {accent500Hex}</span>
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
                          value={/^#[0-9a-fA-F]{6}$/.test(fgHex.trim()) ? fgHex.trim() : '#242428'}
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

                <div className="rounded-[18px] bg-[var(--surface-subtle)] p-5 space-y-5">
                  <div className="space-y-2.5">
                    <h3 className="font-display text-[17px] font-semibold text-[var(--ink)]">
                      Dark mode luminance ladder
                    </h3>
                    <div className="grid grid-cols-4 gap-2">
                      {[['Base', '#121212'], ['Card', '#1E1E1E'], ['Pop', '#2D2D2D'], ['Hover', '#383838']].map(([lbl, hex]) => (
                        <div key={hex} className="h-16 rounded-xl p-2 flex flex-col justify-between text-white shadow-[inset_0_0_0_1px_rgba(255,255,255,0.1)]" style={{ backgroundColor: hex }}>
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
                      <div className="relative h-24 rounded-xl overflow-hidden flex items-end p-2.5 text-white" style={{ background: 'linear-gradient(135deg, #2563eb, #f59e0b)' }}>
                        <div className="absolute inset-0" style={{ background: 'linear-gradient(to bottom, transparent 35%, rgba(0,0,0,0.72) 100%)' }} />
                        <span className="relative text-[11px] font-medium">2-stop (harsh band)</span>
                      </div>
                      <div className="relative h-24 rounded-xl overflow-hidden flex items-end p-2.5 text-white" style={{ background: 'linear-gradient(135deg, #2563eb, #f59e0b)' }}>
                        <div className="absolute inset-0" style={{ background: 'linear-gradient(to bottom, rgba(0,0,0,0) 0%, rgba(0,0,0,0.03) 26%, rgba(0,0,0,0.12) 48%, rgba(0,0,0,0.3) 68%, rgba(0,0,0,0.54) 85%, rgba(0,0,0,0.72) 100%)' }} />
                        <span className="relative text-[11px] font-medium">6-stop eased (smooth)</span>
                      </div>
                    </div>
                  </div>
                </div>
              </section>

              {/* Starter CSS Token Presets (consolidated into Colors) */}
              <section className="space-y-4">
                <div>
                  <h3 className="font-display text-[19px] font-semibold text-[var(--ink)]">Starter token presets</h3>
                  <p className="text-[12.5px] text-[var(--ink-muted)] mt-0.5">Copy or download ready-to-import CSS tokens.</p>
                </div>
                <div className="grid sm:grid-cols-2 gap-x-8 gap-y-5">
                  {TOKEN_PRESETS.map((preset) => (
                    <div key={preset.id} className="border-t border-[var(--ring)] pt-3.5 flex flex-col gap-2">
                      <div>
                        <h4 className="text-[13.5px] font-semibold text-[var(--ink)]">{preset.title}</h4>
                        <p className="text-[12px] text-[var(--ink-muted)] mt-0.5">{preset.summary}</p>
                      </div>
                      <div className="flex flex-wrap items-center gap-2">
                        <CopyButton text={preset.css} label="Copy CSS" doneLabel="Copied" />
                        <a href={`/api/tokens?preset=${encodeURIComponent(preset.id)}&download=1`} download={`${preset.id}-tokens.css`} className="h-8 px-3 rounded-full border border-[var(--ring-strong)] hover:bg-[var(--surface-subtle)] text-[12px] font-medium text-[var(--ink-muted)] hover:text-[var(--ink)] inline-flex items-center gap-1.5 transition-colors">
                          <Download className="w-3.5 h-3.5" />
                          .css
                        </a>
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            </div>
          )}

          {/* 4. Page Blueprints */}
          {subView === 'blueprints' && (
            <div className="space-y-5">
              <div className="flex items-center justify-between">
                <p className="text-[13px] text-[var(--ink-muted)]">
                  Tested web and mobile app shells.
                </p>
                <div className="inline-flex items-center p-[3px] rounded-full bg-[var(--surface-subtle)]">
                  <button type="button" onClick={() => setBpMobile(false)} className={`h-7 px-2.5 rounded-full text-[11.5px] font-medium inline-flex items-center gap-1 cursor-pointer ${!bpMobile ? 'bg-[var(--surface)] text-[var(--ink)] shadow-sm' : 'text-[var(--ink-muted)]'}`}>
                    <Monitor className="w-3.5 h-3.5" /> Desktop
                  </button>
                  <button type="button" onClick={() => setBpMobile(true)} className={`h-7 px-2.5 rounded-full text-[11.5px] font-medium inline-flex items-center gap-1 cursor-pointer ${bpMobile ? 'bg-[var(--surface)] text-[var(--ink)] shadow-sm' : 'text-[var(--ink-muted)]'}`}>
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
                      <h3 className="font-display text-[15px] font-semibold text-[var(--ink)]">{bp.name}</h3>
                      <p className="text-[12.5px] leading-[1.45] text-[var(--ink-muted)] line-clamp-1">{bp.summary}</p>
                      <div className="flex flex-wrap gap-1.5 pt-1">
                        <CopyButton text={bp.prompt} label="Copy prompt" doneLabel="Copied" />
                        <CopyButton text={bp.tailwindSnippet} label="Copy shell" doneLabel="Copied" />
                        {onSelectBlueprint && (
                          <BrandSelectButton
                            selected={selectedBlueprintId === bp.id}
                            onClick={() => onSelectBlueprint(bp.id)}
                          />
                        )}
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
