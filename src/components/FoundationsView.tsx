import { useEffect, useMemo, useState } from 'react';
import {
  Check,
  ChevronDown,
  Copy,
  Home,
  Inbox,
  Plus,
  Search,
  User,
} from 'lucide-react';
import type { FoundationCategoryId, FoundationChapter } from '../types/catalog';
import { rankFoundations } from '../utils/smartSearch';
import { ClearableSearchInput } from './ClearableSearchInput';

interface FoundationsViewProps {
  chapters: FoundationChapter[];
  selectedFoundationIds: Set<string>;
  onTogglePack: (id: string) => void;
  focusedFoundationId?: string | null;
}

const FOUNDATION_FILTER_TABS: { id: 'all' | FoundationCategoryId; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'platform-hig', label: 'Platform HIGs' },
  { id: 'web-interface', label: 'Web & Motion' },
  { id: 'color-surface', label: 'Color & Dark' },
  { id: 'typography-layout', label: 'Type & Grid' },
  { id: 'accessibility', label: 'WCAG 2.2' },
  { id: 'ux-laws', label: 'Gestalt & UX' },
];

// 1. Apple HIG & Liquid Glass interactive widget
function AppleHigWidget() {
  const [reduceTransparency, setReduceTransparency] = useState(false);
  const [typeScale, setTypeScale] = useState<'large-title' | 'body' | 'caption'>('body');

  const specs = {
    'large-title': { label: 'Large Title · 34pt Bold', cls: 'text-[26px] font-bold tracking-[-0.03em] leading-tight' },
    body: { label: 'Body · 17pt Regular (baseline)', cls: 'text-[17px] font-normal leading-snug' },
    caption: { label: 'Caption 2 · 11pt floor (iOS)', cls: 'text-[11px] font-medium leading-tight' },
  };

  return (
    <div className="rounded-xl bg-[var(--stage)] p-4 space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="text-[11px] font-semibold text-[var(--ink)]">
          Control layer (glass) vs. Content layer (solid)
        </span>
        <button
          type="button"
          onClick={() => setReduceTransparency((v) => !v)}
          className={`px-2.5 py-1 rounded-full text-[11px] font-medium transition cursor-pointer ${
            reduceTransparency
              ? 'bg-[var(--ink)] text-[var(--bg)]'
              : 'bg-[var(--surface)] text-[var(--ink-muted)] shadow-[0_0_0_1px_var(--ring-strong)]'
          }`}
        >
          Reduce Transparency: {reduceTransparency ? 'ON' : 'OFF'}
        </button>
      </div>

      {/* Simulated iOS scrolling screen */}
      <div className="relative h-40 rounded-2xl overflow-hidden bg-gradient-to-br from-blue-500/20 via-slate-200/60 to-amber-500/20 dark:from-blue-950/60 dark:via-zinc-900 dark:to-indigo-950/40 p-3 flex flex-col gap-2">
        <div className="rounded-xl bg-[var(--surface)] shadow-[0_0_0_1px_var(--ring)] p-2.5">
          <div className="text-[10px] font-medium text-[var(--accent-text)]">Content Layer · Solid surface</div>
          <div className={`text-[var(--ink)] mt-0.5 truncate ${specs[typeScale].cls}`}>
            Inbox summary
          </div>
        </div>
        <div className="rounded-xl bg-[var(--surface)] shadow-[0_0_0_1px_var(--ring)] p-2.5 text-[11px] text-[var(--ink-muted)]">
          Never wrap content rows in translucent glass.
        </div>

        {/* Floating Liquid Glass control pill */}
        <div
          className={`absolute bottom-2.5 left-1/2 -translate-x-1/2 px-2 py-1 rounded-full flex items-center gap-1 transition-[background-color,box-shadow] duration-200 ${
            reduceTransparency
              ? 'bg-[var(--surface)] shadow-[0_0_0_1px_var(--ring-strong),0_8px_18px_-8px_rgba(0,0,0,0.28)]'
              : 'bg-white/62 dark:bg-zinc-900/58 backdrop-blur-xl shadow-[0_0_0_1px_rgba(255,255,255,0.45),0_8px_22px_-8px_rgba(0,0,0,0.24)] dark:shadow-[0_0_0_1px_rgba(255,255,255,0.16),0_8px_22px_-8px_rgba(0,0,0,0.5)]'
          }`}
        >
          {[Home, Search, Inbox].map((Icon, i) => (
            <span
              key={i}
              className={`w-9 h-7 rounded-full flex items-center justify-center ${
                i === 0 ? 'bg-[var(--accent)] text-white' : 'text-[var(--ink)]'
              }`}
            >
              <Icon className="w-3.5 h-3.5" />
            </span>
          ))}
        </div>
      </div>

      {/* Dynamic Type preview buttons */}
      <div className="flex flex-wrap items-center gap-1.5">
        {(['large-title', 'body', 'caption'] as const).map((t) => (
          <button
            key={t}
            type="button"
            onClick={() => setTypeScale(t)}
            className={`px-2.5 py-1 rounded-lg text-[11px] font-medium cursor-pointer transition ${
              typeScale === t
                ? 'bg-[var(--accent-soft)] text-[var(--accent-text)]'
                : 'bg-[var(--surface)] text-[var(--ink-muted)] shadow-[0_0_0_1px_var(--ring)]'
            }`}
          >
            {specs[t].label}
          </button>
        ))}
      </div>
    </div>
  );
}

// 2. Material Design 3 Adaptive Size Class + Spatial vs Effects widget
function Material3Widget() {
  const [sizeClass, setSizeClass] = useState<'compact' | 'medium' | 'expanded'>('compact');
  const [pulse, setPulse] = useState(false);

  return (
    <div className="rounded-xl bg-[var(--stage)] p-4 space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap gap-1">
          {(
            [
              ['compact', 'Compact <600dp'],
              ['medium', 'Medium 600–839dp'],
              ['expanded', 'Expanded ≥840dp'],
            ] as const
          ).map(([id, label]) => (
            <button
              key={id}
              type="button"
              onClick={() => setSizeClass(id)}
              className={`px-2.5 py-1 rounded-lg text-[11px] font-medium cursor-pointer transition ${
                sizeClass === id
                  ? 'bg-[var(--ink)] text-[var(--bg)]'
                  : 'bg-[var(--surface)] text-[var(--ink-muted)] shadow-[0_0_0_1px_var(--ring)]'
              }`}
            >
              {label}
            </button>
          ))}
        </div>
        <button
          type="button"
          onClick={() => setPulse((p) => !p)}
          className="px-2.5 py-1 rounded-lg text-[11px] font-medium bg-[var(--accent)] text-white cursor-pointer"
        >
          Compare springs
        </button>
      </div>

      {/* Adaptive scaffold preview */}
      <div className="h-28 rounded-xl bg-[var(--surface)] shadow-[0_0_0_1px_var(--ring)] overflow-hidden flex flex-col">
        <div className="flex-1 flex min-h-0">
          {sizeClass === 'medium' && (
            <div className="w-11 border-r border-[var(--ring)] bg-[var(--surface-subtle)] flex flex-col items-center justify-center gap-2 text-[var(--ink-muted)]">
              <Home className="w-3.5 h-3.5 text-[var(--accent-text)]" />
              <Search className="w-3.5 h-3.5" />
              <User className="w-3.5 h-3.5" />
            </div>
          )}
          {sizeClass === 'expanded' && (
            <div className="w-28 border-r border-[var(--ring)] bg-[var(--surface-subtle)] p-2 space-y-1 text-[10.5px]">
              <div className="px-2 py-1 rounded bg-[var(--accent-soft)] text-[var(--accent-text)] font-medium">Home</div>
              <div className="px-2 py-1 text-[var(--ink-muted)]">Search</div>
              <div className="px-2 py-1 text-[var(--ink-muted)]">Profile</div>
            </div>
          )}
          <div className="flex-1 p-3 flex flex-col justify-between">
            <div className="text-[11px] font-semibold text-[var(--ink)]">
              {sizeClass === 'compact'
                ? 'Bottom bar navigation'
                : sizeClass === 'medium'
                ? 'Compact navigation rail'
                : 'Permanent side drawer'}
            </div>
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <span className="text-[10px] text-[var(--ink-subtle)] w-24 shrink-0">Spatial (ζ 0.8)</span>
                <div className="flex-1 h-2 rounded-full bg-[var(--surface-subtle)] relative overflow-hidden">
                  <span
                    className="absolute top-0 bottom-0 w-6 rounded-full bg-[var(--accent)]"
                    style={{
                      left: pulse ? 'calc(100% - 24px)' : '0px',
                      transition: 'left 420ms cubic-bezier(0.34, 1.38, 0.64, 1)',
                    }}
                  />
                </div>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-[10px] text-[var(--ink-subtle)] w-24 shrink-0">Effects (ζ 1.0)</span>
                <div className="flex-1 h-2 rounded-full bg-[var(--surface-subtle)] relative overflow-hidden">
                  <span
                    className="absolute inset-0 rounded-full bg-emerald-500"
                    style={{
                      opacity: pulse ? 1 : 0.25,
                      transition: 'opacity 260ms cubic-bezier(0.2, 0, 0, 1)',
                    }}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
        {sizeClass === 'compact' && (
          <div className="h-8 border-t border-[var(--ring)] bg-[var(--surface-subtle)] flex items-center justify-around text-[var(--ink-muted)]">
            <Home className="w-3.5 h-3.5 text-[var(--accent-text)]" />
            <Search className="w-3.5 h-3.5" />
            <User className="w-3.5 h-3.5" />
          </div>
        )}
      </div>
    </div>
  );
}

// 3. Fluent 2 macOS vs Windows dialog widget
function Fluent2Widget() {
  const [os, setOs] = useState<'macos' | 'windows'>('macos');

  return (
    <div className="rounded-xl bg-[var(--stage)] p-4 space-y-3">
      <div className="flex items-center justify-between gap-2">
        <div className="inline-flex rounded-lg p-0.5 bg-[var(--surface)] shadow-[0_0_0_1px_var(--ring)] text-[11px] font-medium">
          <button
            type="button"
            onClick={() => setOs('macos')}
            className={`px-2.5 py-1 rounded-md cursor-pointer ${
              os === 'macos' ? 'bg-[var(--ink)] text-[var(--bg)]' : 'text-[var(--ink-muted)]'
            }`}
          >
            macOS (HIG)
          </button>
          <button
            type="button"
            onClick={() => setOs('windows')}
            className={`px-2.5 py-1 rounded-md cursor-pointer ${
              os === 'windows' ? 'bg-[var(--ink)] text-[var(--bg)]' : 'text-[var(--ink-muted)]'
            }`}
          >
            Windows (Fluent 2)
          </button>
        </div>
        <span className="text-[11px] font-mono text-[var(--ink-subtle)]">
          {os === 'macos' ? 'SF Pro · ⌘S' : 'Segoe UI · Ctrl+S'}
        </span>
      </div>

      <div className="rounded-xl bg-[var(--surface)] shadow-[0_0_0_1px_var(--ring-strong),0_10px_24px_-12px_rgba(0,0,0,0.18)] p-4 space-y-3">
        <div className="flex items-center justify-between">
          <span
            className="text-sm font-semibold text-[var(--ink)]"
            style={{ fontFamily: os === 'macos' ? '-apple-system, BlinkMacSystemFont, sans-serif' : '"Segoe UI", system-ui, sans-serif' }}
          >
            Save changes to draft?
          </span>
          <kbd className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-[var(--surface-subtle)] text-[var(--ink-subtle)]">
            Esc
          </kbd>
        </div>
        <p className="text-xs text-[var(--ink-muted)]">
          One filled primary action. Focus traps inside the dialog and returns to the trigger on close.
        </p>
        <div className="flex items-center justify-end gap-2 pt-1">
          {os === 'macos' ? (
            <>
              <button type="button" className="px-3 py-1.5 rounded-lg text-xs font-medium bg-[var(--surface-subtle)] text-[var(--ink)]">
                Cancel
              </button>
              <button type="button" className="px-3 py-1.5 rounded-lg text-xs font-medium bg-[var(--accent)] text-white inline-flex items-center gap-1.5">
                Save <kbd className="text-[10px] opacity-80 font-mono">⌘S</kbd>
              </button>
            </>
          ) : (
            <>
              <button type="button" className="px-3 py-1.5 rounded-lg text-xs font-medium bg-[var(--accent)] text-white inline-flex items-center gap-1.5">
                Save <kbd className="text-[10px] opacity-80 font-mono">Ctrl+S</kbd>
              </button>
              <button type="button" className="px-3 py-1.5 rounded-lg text-xs font-medium bg-[var(--surface-subtle)] text-[var(--ink)]">
                Cancel
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

// 4. Vercel Web Interface + Emil's 7 Laws interactive QA checklist + scale(0) vs scale(0.94)
function VercelEmilWidget() {
  const checks = [
    'Mobile inputs >= 16px (no iOS zoom)',
    'Never block onPaste',
    'Never transition: all',
    'Zero scale(0) entrances',
    'Native <a>/<Link> for navigation',
    'URL query params hold filter state',
  ];
  const [checked, setChecked] = useState<boolean[]>([true, true, false, true, false, true]);
  const [openPop, setOpenPop] = useState(false);
  const score = checked.filter(Boolean).length;

  return (
    <div className="rounded-xl bg-[var(--stage)] p-4 space-y-3">
      <div className="grid sm:grid-cols-2 gap-3">
        <div className="space-y-1.5">
          <div className="flex items-center justify-between text-[11px]">
            <span className="font-semibold text-[var(--ink)]">Release QA checklist</span>
            <span className="tabular-nums font-medium text-[var(--accent-text)]">
              {score}/{checks.length} passed
            </span>
          </div>
          {checks.map((label, i) => (
            <label key={label} className="flex items-center gap-2 text-[11px] text-[var(--ink)] cursor-pointer select-none">
              <input
                type="checkbox"
                checked={checked[i]}
                onChange={() => setChecked((prev) => prev.map((v, idx) => (idx === i ? !v : v)))}
                className="accent-[var(--accent)] cursor-pointer"
              />
              <span className={checked[i] ? 'text-[var(--ink)]' : 'text-[var(--ink-muted)]'}>{label}</span>
            </label>
          ))}
        </div>

        <div className="rounded-lg bg-[var(--surface)] shadow-[0_0_0_1px_var(--ring)] p-3 flex flex-col justify-between gap-2">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-semibold text-[var(--ink)]">scale(0) vs scale(0.94)</span>
            <button
              type="button"
              onClick={() => setOpenPop((o) => !o)}
              className="px-2 py-0.5 rounded-md bg-[var(--accent)] text-white text-[10.5px] font-medium cursor-pointer"
            >
              {openPop ? 'Close' : 'Pop'}
            </button>
          </div>
          <div className="grid grid-cols-2 gap-2 text-center text-[10px]">
            <div className="h-14 rounded-lg bg-[var(--surface-subtle)] flex flex-col items-center justify-center overflow-hidden">
              <span
                className="px-2 py-1 rounded bg-red-600/90 text-white font-medium transition-[transform,opacity] duration-260 ease-out"
                style={{ transform: openPop ? 'scale(1)' : 'scale(0)', opacity: openPop ? 1 : 0 }}
              >
                From 0
              </span>
            </div>
            <div className="h-14 rounded-lg bg-[var(--surface-subtle)] flex flex-col items-center justify-center overflow-hidden">
              <span
                className="px-2 py-1 rounded bg-emerald-600 text-white font-medium transition-[transform,opacity] duration-200 ease-out"
                style={{ transform: openPop ? 'scale(1)' : 'scale(0.94)', opacity: openPop ? 1 : 0 }}
              >
                From 0.94
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// 5. OKLCH & Dark Mode Elevation Ladder widget
function OklchDarkWidget() {
  const levels = [
    { name: 'Level 0 · Canvas', hex: '#121212', text: '#E4E4E7' },
    { name: 'Level 1 · Card', hex: '#1E1E1E', text: '#E4E4E7' },
    { name: 'Level 2 · Popover', hex: '#2D2D2D', text: '#E4E4E7' },
    { name: 'Level 3 · Modal', hex: '#383838', text: '#E4E4E7' },
  ];
  const swatches = [
    { label: 'Neutral', oklch: 'oklch(20% 0.008 260)' },
    { label: 'Cobalt', oklch: 'oklch(55% 0.21 262)' },
    { label: 'Emerald', oklch: 'oklch(55% 0.16 155)' },
    { label: 'Amber', oklch: 'oklch(55% 0.15 70)' },
  ];

  return (
    <div className="rounded-xl bg-[var(--stage)] p-4 space-y-3">
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
        {levels.map((lvl) => (
          <div
            key={lvl.hex}
            style={{ backgroundColor: lvl.hex, color: lvl.text }}
            className="rounded-xl p-2.5 shadow-[0_0_0_1px_rgba(255,255,255,0.1)] hover:brightness-110 transition cursor-default"
          >
            <div className="text-[10px] opacity-75">{lvl.name}</div>
            <div className="text-xs font-mono font-semibold mt-1">{lvl.hex}</div>
          </div>
        ))}
      </div>
      <div className="flex flex-wrap items-center gap-2 pt-1">
        {swatches.map((s) => (
          <div key={s.label} className="inline-flex items-center gap-1.5 px-2 py-1 rounded-lg bg-[var(--surface)] shadow-[0_0_0_1px_var(--ring)] text-[10.5px]">
            <span className="w-3.5 h-3.5 rounded-full shrink-0" style={{ backgroundColor: s.oklch }} />
            <span className="font-medium text-[var(--ink)]">{s.label}</span>
            <span className="font-mono text-[var(--ink-subtle)] hidden sm:inline">{s.oklch}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

// 6. Typography measure, line-height & Z-index stack widget
function TypographyZIndexWidget() {
  const [measure, setMeasure] = useState(65);
  const [leading, setLeading] = useState(1.55);
  const inSweetSpot = measure >= 45 && measure <= 75;
  const zTiers = [
    { z: '0', label: 'Base canvas' },
    { z: '10', label: 'Sticky header' },
    { z: '100', label: 'Popover / Tooltip' },
    { z: '200', label: 'Drawer' },
    { z: '300', label: 'Modal' },
    { z: '999', label: 'Toast / Alert' },
  ];

  return (
    <div className="rounded-xl bg-[var(--stage)] p-4 space-y-3">
      <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-[11px]">
        <label className="flex items-center gap-2">
          <span className="text-[var(--ink-muted)]">Measure:</span>
          <input
            type="range"
            min={40}
            max={95}
            value={measure}
            onChange={(e) => setMeasure(Number(e.target.value))}
            className="w-24 accent-[var(--accent)]"
          />
          <span className={`font-mono font-semibold tabular-nums ${inSweetSpot ? 'text-emerald-600 dark:text-emerald-400' : 'text-amber-600 dark:text-amber-400'}`}>
            {measure}ch {inSweetSpot ? '✓' : ''}
          </span>
        </label>
        <label className="flex items-center gap-2">
          <span className="text-[var(--ink-muted)]">Line-height:</span>
          <input
            type="range"
            min={1.1}
            max={1.9}
            step={0.05}
            value={leading}
            onChange={(e) => setLeading(Number(e.target.value))}
            className="w-20 accent-[var(--accent)]"
          />
          <span className="font-mono font-semibold tabular-nums text-[var(--ink)]">{leading.toFixed(2)}</span>
        </label>
      </div>

      <div className="rounded-lg bg-[var(--surface)] shadow-[0_0_0_1px_var(--ring)] p-3 overflow-hidden">
        <p
          className="text-xs text-[var(--ink)]"
          style={{ maxWidth: `${measure}ch`, lineHeight: leading }}
        >
          Readable body paragraphs stay between 45 and 75 characters wide. Long full-screen lines tire the eye during the return sweep from the end of one line to the next.
        </p>
      </div>

      <div className="flex flex-wrap gap-1.5">
        {zTiers.map((tier, idx) => (
          <div
            key={tier.z}
            className="px-2 py-1 rounded-md bg-[var(--surface)] shadow-[0_0_0_1px_var(--ring)] text-[10.5px] inline-flex items-center gap-1.5"
            style={{ opacity: 0.72 + idx * 0.055 }}
          >
            <span className="font-mono font-semibold text-[var(--accent-text)] tabular-nums">z-{tier.z}</span>
            <span className="text-[var(--ink-muted)]">{tier.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

// 7. WCAG 2.2 real luminance contrast ratio & target size checker
function hexToLuminance(hex: string): number {
  const clean = hex.replace('#', '');
  const r = parseInt(clean.slice(0, 2), 16) / 255;
  const g = parseInt(clean.slice(2, 4), 16) / 255;
  const b = parseInt(clean.slice(4, 6), 16) / 255;
  const toLinear = (c: number) => (c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4));
  return 0.2126 * toLinear(r) + 0.7152 * toLinear(g) + 0.0722 * toLinear(b);
}

function getContrastRatio(fg: string, bg: string): number {
  const l1 = hexToLuminance(fg);
  const l2 = hexToLuminance(bg);
  const bright = Math.max(l1, l2);
  const dark = Math.min(l1, l2);
  return (bright + 0.05) / (dark + 0.05);
}

function Wcag22Widget() {
  const pairs = [
    { label: 'Body AA', fg: '#111113', bg: '#FFFFFF' },
    { label: 'Dark Safe', fg: '#E4E4E7', bg: '#121212' },
    { label: 'Cobalt CTA', fg: '#FFFFFF', bg: '#2563EB' },
    { label: 'Low Contrast', fg: '#A1A1AA', bg: '#FFFFFF' },
  ];
  const [selectedIdx, setSelectedIdx] = useState(0);
  const [enhancedTarget, setEnhancedTarget] = useState(true);
  const active = pairs[selectedIdx];
  const ratio = getContrastRatio(active.fg, active.bg);
  const passNormal = ratio >= 4.5;
  const passLarge = ratio >= 3.0;

  return (
    <div className="rounded-xl bg-[var(--stage)] p-4 space-y-3">
      <div className="flex flex-wrap gap-1.5">
        {pairs.map((p, i) => (
          <button
            key={p.label}
            type="button"
            onClick={() => setSelectedIdx(i)}
            className={`px-2.5 py-1 rounded-lg text-[11px] font-medium cursor-pointer ${
              i === selectedIdx
                ? 'bg-[var(--ink)] text-[var(--bg)]'
                : 'bg-[var(--surface)] text-[var(--ink-muted)] shadow-[0_0_0_1px_var(--ring)]'
            }`}
          >
            {p.label}
          </button>
        ))}
      </div>

      <div className="grid sm:grid-cols-[1fr_auto] gap-3 items-center">
        <div
          style={{ backgroundColor: active.bg, color: active.fg }}
          className="rounded-xl p-3 shadow-[0_0_0_1px_var(--ring-strong)] flex items-center justify-between gap-3"
        >
          <div>
            <div className="text-sm font-semibold">Sample text</div>
            <div className="text-[11px] font-mono opacity-85">{active.fg} on {active.bg}</div>
          </div>
          <div className="text-right">
            <div className="text-base font-bold tabular-nums">{ratio.toFixed(2)}:1</div>
            <div className="text-[10px] font-semibold">
              {passNormal ? 'AA Normal ✓' : passLarge ? 'Large Only' : 'Fail ✕'}
            </div>
          </div>
        </div>

        <button
          type="button"
          onClick={() => setEnhancedTarget((e) => !e)}
          className="rounded-xl bg-[var(--surface)] shadow-[0_0_0_1px_var(--ring)] p-2.5 flex items-center gap-2.5 cursor-pointer"
        >
          <span
            className={`rounded-lg bg-[var(--accent-soft)] ring-1 ring-dashed ring-[var(--accent)] flex items-center justify-center text-[var(--accent-text)] transition-[width,height] duration-150 ${
              enhancedTarget ? 'w-11 h-11' : 'w-6 h-6'
            }`}
          >
            <Plus className="w-3.5 h-3.5" />
          </span>
          <span className="text-[11px] text-left">
            <span className="block font-semibold text-[var(--ink)] tabular-nums">
              {enhancedTarget ? '44×44px' : '24×24px'}
            </span>
            <span className="text-[var(--ink-muted)]">
              {enhancedTarget ? 'Enhanced' : 'AA min'}
            </span>
          </span>
        </button>
      </div>
    </div>
  );
}

// 8. Gestalt Law of Proximity comparator widget
function GestaltWidget() {
  const [grouped, setGrouped] = useState(true);

  return (
    <div className="rounded-xl bg-[var(--stage)] p-4 space-y-3">
      <div className="flex items-center justify-between">
        <span className="text-[11px] font-semibold text-[var(--ink)]">
          Law of Proximity: {grouped ? '4px label / 20px field gap' : 'Uniform 12px gap (ambiguous)'}
        </span>
        <button
          type="button"
          onClick={() => setGrouped((g) => !g)}
          className="px-2.5 py-1 rounded-full text-[11px] font-medium bg-[var(--accent)] text-white cursor-pointer"
        >
          {grouped ? 'Show flat spacing' : 'Fix with proximity'}
        </button>
      </div>

      <div
        className="rounded-xl bg-[var(--surface)] shadow-[0_0_0_1px_var(--ring)] p-3 max-w-sm"
        style={{ display: 'flex', flexDirection: 'column', gap: grouped ? 20 : 12 }}
      >
        <div style={{ display: 'flex', flexDirection: 'column', gap: grouped ? 4 : 12 }}>
          <span className="text-[11px] font-medium text-[var(--ink)]">Workspace name</span>
          <div className="h-8 rounded-lg bg-[var(--surface-subtle)] px-2.5 flex items-center text-xs text-[var(--ink-muted)]">
            Acme Studio
          </div>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: grouped ? 4 : 12 }}>
          <span className="text-[11px] font-medium text-[var(--ink)]">Billing email</span>
          <div className="h-8 rounded-lg bg-[var(--surface-subtle)] px-2.5 flex items-center text-xs text-[var(--ink-muted)]">
            team@acme.example
          </div>
        </div>
      </div>
    </div>
  );
}

// 9. Accent Color Polarity, Chroma & Non-AI Typography widget
function AccentAndTypeWidget() {
  const [surface, setSurface] = useState<'warm' | 'cool'>('cool');
  const [polarity, setPolarity] = useState<'light' | 'dark'>('light');
  const [chroma, setChroma] = useState(0.18);
  const [typeDir, setTypeDir] = useState<'swiss' | 'editorial' | 'utilitarian' | 'japandi'>('swiss');

  const hue = surface === 'cool' ? 28 : 252;
  const accentL = polarity === 'dark' ? 72 : 52;
  const bgHex =
    polarity === 'light'
      ? surface === 'warm'
        ? '#f5f2eb'
        : '#f4f6fa'
      : surface === 'warm'
      ? '#171512'
      : '#12151a';
  const cardHex =
    polarity === 'light'
      ? '#ffffff'
      : surface === 'warm'
      ? '#211e1a'
      : '#1b1f27';
  const inkHex = polarity === 'light' ? '#141416' : '#e4e4e7';
  const mutedHex = polarity === 'light' ? '#52525b' : '#a1a1aa';
  const accentOklch = `oklch(${accentL}% ${chroma.toFixed(2)} ${hue})`;

  const fonts: Record<typeof typeDir, { pair: string; sample: string; cls: string }> = {
    swiss: { pair: 'Switzer / ABC Diatype', sample: 'Calm technical precision.', cls: 'font-sans tracking-[-0.02em]' },
    editorial: { pair: 'Tiempos / EB Garamond', sample: 'Stories built to breathe.', cls: 'font-serif tracking-[-0.01em]' },
    utilitarian: { pair: 'IBM Plex Mono / Commit Mono', sample: 'SPEC 04 · 12.4 MS', cls: 'font-mono text-xs tracking-wide' },
    japandi: { pair: 'Cormorant Garamond / Mulish', sample: 'Quiet space, warm tone.', cls: 'font-serif tracking-normal font-normal' },
  };

  return (
    <div className="rounded-xl bg-[var(--stage)] p-4 space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2 text-[11px]">
        <div className="flex flex-wrap gap-1.5">
          <button
            type="button"
            onClick={() => setSurface((s) => (s === 'cool' ? 'warm' : 'cool'))}
            className="px-2.5 py-1 rounded-lg bg-[var(--surface)] shadow-[0_0_0_1px_var(--ring)] font-medium text-[var(--ink)] cursor-pointer capitalize"
          >
            Canvas: {surface}
          </button>
          <button
            type="button"
            onClick={() => setPolarity((p) => (p === 'light' ? 'dark' : 'light'))}
            className="px-2.5 py-1 rounded-lg bg-[var(--surface)] shadow-[0_0_0_1px_var(--ring)] font-medium text-[var(--ink)] cursor-pointer capitalize"
          >
            Mode: {polarity}
          </button>
        </div>
        <label className="flex items-center gap-2">
          <span className="text-[var(--ink-muted)]">Chroma:</span>
          <input
            type="range"
            min={0.06}
            max={0.24}
            step={0.01}
            value={chroma}
            onChange={(e) => setChroma(Number(e.target.value))}
            className="w-20 accent-[var(--accent)]"
          />
          <span className="font-mono tabular-nums text-[var(--ink)]">{chroma.toFixed(2)}</span>
        </label>
      </div>

      <div
        style={{ backgroundColor: bgHex, color: inkHex }}
        className="rounded-xl p-3.5 shadow-[0_0_0_1px_var(--ring)] grid sm:grid-cols-[1fr_auto] gap-3 items-center"
      >
        <div style={{ backgroundColor: cardHex }} className="rounded-lg p-3 space-y-1 shadow-[0_0_0_1px_rgba(128,128,128,0.18)]">
          <div className={`text-sm font-semibold leading-[1.1] ${fonts[typeDir].cls}`}>
            {fonts[typeDir].sample}
          </div>
          <div style={{ color: mutedHex }} className="text-[11px] leading-[1.6]">
            60% canvas · 30% surface · 10% accent · {fonts[typeDir].pair}
          </div>
        </div>
        <div className="flex flex-col items-start sm:items-end gap-1">
          <span
            style={{ backgroundColor: accentOklch, color: polarity === 'dark' ? '#111113' : '#ffffff' }}
            className="px-3 py-1.5 rounded-lg text-xs font-semibold"
          >
            Focal CTA
          </span>
          <span style={{ color: mutedHex }} className="font-mono text-[10px]">
            {accentOklch}
          </span>
        </div>
      </div>

      <div className="flex flex-wrap gap-1.5">
        {(['swiss', 'editorial', 'utilitarian', 'japandi'] as const).map((k) => (
          <button
            key={k}
            type="button"
            onClick={() => setTypeDir(k)}
            className={`px-2.5 py-1 rounded-lg text-[11px] font-medium capitalize cursor-pointer ${
              typeDir === k
                ? 'bg-[var(--ink)] text-[var(--bg)]'
                : 'bg-[var(--surface)] text-[var(--ink-muted)] shadow-[0_0_0_1px_var(--ring)]'
            }`}
          >
            {k}
          </button>
        ))}
      </div>
    </div>
  );
}

// 10. Motion Vocabulary & Sync/Focus Choreography widget
function MotionVocabWidget() {
  const groups: Record<string, { term: string; cue: string }[]> = {
    Entrances: [
      { term: 'Pop-in', cue: 'scale(0.94 -> 1) + opacity 180ms ease-out' },
      { term: 'Stagger', cue: '30-70ms delay per sibling row' },
      { term: 'Mask transition', cue: 'clip-path inset reveal along motion axis' },
      { term: 'Line draw', cue: 'SVG stroke-dashoffset to 0' },
      { term: 'Exploded view', cue: 'separate stacked Z layers smoothly on scroll' },
    ],
    Transitions: [
      { term: 'Shape morph', cue: 'shared SVG path or FLIP layout morph' },
      { term: 'Arc path', cue: 'curved trajectory with slight peak scale 1.25' },
      { term: 'Push transition', cue: 'directional horizontal slide + push' },
      { term: 'Blinds transition', cue: 'slatted clip-path curtain reveal' },
      { term: 'Zoom through', cue: 'scale camera into focal frame' },
    ],
    'Kinetic Type': [
      { term: 'Text scramble', cue: 'cycle random glyphs left-to-right into word' },
      { term: 'Odometer', cue: 'vertical digit reel with tabular-nums' },
      { term: 'Typewriter', cue: 'character reveal with calm blinking caret' },
      { term: 'Wave text', cue: 'phase-shifted baseline sine offset' },
      { term: 'Variable font shift', cue: 'animate font-variation-settings weight/width' },
    ],
    'Tactile & Physics': [
      { term: 'Overshoot', cue: 'cubic-bezier(0.34, 1.56, 0.64, 1)' },
      { term: 'Impact shake', cue: 'damped translateX 360ms on rejection' },
      { term: 'Rubber-band', cue: 'logarithmic damping past scroll bounds' },
      { term: 'Stop-motion', cue: 'steps() timing at ~8fps' },
      { term: 'Light sweep', cue: 'diagonal sheen across focal CTA once' },
    ],
  };
  const [group, setGroup] = useState<string>('Entrances');
  const [copiedTerm, setCopiedTerm] = useState<string | null>(null);
  const [focusMode, setFocusMode] = useState(true);
  const [activeStep, setActiveStep] = useState(0);

  const copyTerm = async (term: string, cue: string) => {
    const text = `Use "${term}" (${cue}).`;
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      // ignore fallback
    }
    setCopiedTerm(term);
    window.setTimeout(() => setCopiedTerm((c) => (c === term ? null : c)), 1400);
  };

  return (
    <div className="rounded-xl bg-[var(--stage)] p-4 space-y-3">
      <div className="flex flex-wrap gap-1.5">
        {Object.keys(groups).map((g) => (
          <button
            key={g}
            type="button"
            onClick={() => setGroup(g)}
            className={`px-2.5 py-1 rounded-lg text-[11px] font-medium cursor-pointer ${
              group === g
                ? 'bg-[var(--ink)] text-[var(--bg)]'
                : 'bg-[var(--surface)] text-[var(--ink-muted)] shadow-[0_0_0_1px_var(--ring)]'
            }`}
          >
            {g}
          </button>
        ))}
      </div>

      <div className="flex flex-wrap gap-1.5">
        {groups[group].map((item) => (
          <button
            key={item.term}
            type="button"
            onClick={() => copyTerm(item.term, item.cue)}
            title={item.cue}
            className="px-2.5 py-1 rounded-full bg-[var(--surface)] shadow-[0_0_0_1px_var(--ring)] hover:bg-[var(--accent-soft)] hover:text-[var(--accent-text)] text-[11px] font-medium text-[var(--ink)] transition-colors cursor-pointer"
          >
            {copiedTerm === item.term ? `Copied "${item.term}"` : item.term}
          </button>
        ))}
      </div>

      <div className="pt-2 border-t border-[var(--ring)] flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-1.5">
          {['1. Hook', '2. Demo', '3. Proof'].map((step, i) => {
            const lit = focusMode ? activeStep === i : true;
            return (
              <button
                key={step}
                type="button"
                onClick={() => setActiveStep(i)}
                className={`px-2.5 py-1 rounded-lg text-[10.5px] font-medium transition-[background-color,color,opacity,box-shadow] duration-150 cursor-pointer ${
                  lit
                    ? 'bg-[var(--accent-soft)] text-[var(--accent-text)] ring-1 ring-[var(--accent)]/35'
                    : 'bg-[var(--surface)] text-[var(--ink-subtle)] opacity-55'
                }`}
              >
                {step}
              </button>
            );
          })}
        </div>
        <button
          type="button"
          onClick={() => setFocusMode((f) => !f)}
          className="text-[11px] font-medium text-[var(--accent-text)] cursor-pointer"
        >
          {focusMode ? 'Focus rule: 1 target' : 'All at once (noisy)'}
        </button>
      </div>
    </div>
  );
}

const BASELINE_SNIPPETS = [
  { id: 'gutter', label: 'No shift on modal', code: 'html { scrollbar-gutter: stable; }' },
  { id: 'wrap', label: 'Balanced headings', code: 'h1, h2, h3 { text-wrap: balance; }\np { text-wrap: pretty; }' },
  { id: 'dvh', label: 'Dynamic viewport', code: '.app-shell { min-height: 100vh; min-height: 100dvh; }' },
  { id: 'input', label: 'No iOS input zoom', code: '@media (max-width: 767px) { input, select, textarea { font-size: 16px; } }' },
  { id: 'overscroll', label: 'Contain sheet scroll', code: '.modal-body, .drawer-body { overscroll-behavior: contain; }' },
  { id: 'safe-area', label: 'Safe-area insets', code: '.bottom-bar { padding-bottom: max(12px, env(safe-area-inset-bottom)); }' },
  { id: 'smooth', label: 'Reduced-motion smooth', code: '@media (prefers-reduced-motion: no-preference) { html { scroll-behavior: smooth; } }' },
  { id: 'idempotency', label: 'Idempotency-Key', code: '// Header per submit intent:\n"Idempotency-Key": crypto.randomUUID()' },
] as const;

function ProductionBaselineWidget() {
  const [enabled, setEnabled] = useState<Set<string>>(
    () => new Set(BASELINE_SNIPPETS.map((s) => s.id)),
  );
  const [copied, setCopied] = useState(false);

  const toggle = (id: string) => {
    setEnabled((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const assembled = BASELINE_SNIPPETS.filter((s) => enabled.has(s.id))
    .map((s) => s.code)
    .join('\n\n');

  const copyCss = async () => {
    if (!assembled) return;
    try {
      await navigator.clipboard.writeText(assembled);
    } catch {
      // ignore fallback
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1400);
  };

  return (
    <div className="rounded-xl bg-[var(--stage)] p-4 space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="text-[11.5px] text-[var(--ink-muted)] tabular-nums">
          {enabled.size} of {BASELINE_SNIPPETS.length} rules active
        </span>
        <button
          type="button"
          onClick={copyCss}
          disabled={!assembled}
          className="h-7 px-3 rounded-full bg-[var(--ink)] text-[var(--bg)] text-[11px] font-medium inline-flex items-center gap-1.5 disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
        >
          {copied ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
          {copied ? 'Copied CSS' : 'Copy CSS Baseline'}
        </button>
      </div>
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-1.5">
        {BASELINE_SNIPPETS.map((item) => {
          const on = enabled.has(item.id);
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => toggle(item.id)}
              aria-pressed={on}
              className={`px-2.5 py-2 rounded-lg text-left text-[11px] font-medium flex items-center gap-2 transition-colors cursor-pointer ${
                on
                  ? 'bg-[var(--surface)] text-[var(--ink)] shadow-[0_0_0_1px_var(--accent)]'
                  : 'bg-[var(--surface-subtle)] text-[var(--ink-subtle)]'
              }`}
            >
              <span
                className={`w-3.5 h-3.5 rounded flex items-center justify-center shrink-0 ${
                  on ? 'bg-[var(--accent)] text-white' : 'bg-[var(--ring-strong)]'
                }`}
              >
                {on && <Check className="w-2.5 h-2.5" />}
              </span>
              <span className="truncate">{item.label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

const WIDGET_MAP: Record<string, () => React.JSX.Element> = {
  'apple-hig-liquid-glass': AppleHigWidget,
  'material-design-3-expressive': Material3Widget,
  'fluent-2-desktop-conventions': Fluent2Widget,
  'vercel-web-interface-guidelines': VercelEmilWidget,
  'oklch-color-dark-mode': OklchDarkWidget,
  'typography-spacing-zindex': TypographyZIndexWidget,
  'wcag-22-accessibility': Wcag22Widget,
  'gestalt-laws-of-ux': GestaltWidget,
  'accent-color-and-non-ai-typography': AccentAndTypeWidget,
  'motion-vocabulary-and-sync-rules': MotionVocabWidget,
  'production-css-baseline': ProductionBaselineWidget,
};

function FoundationCard({
  chapter,
  index,
  inPack,
  onTogglePack,
}: {
  chapter: FoundationChapter;
  index: number;
  inPack: boolean;
  onTogglePack: (id: string) => void;
}) {
  const [copied, setCopied] = useState(false);
  const Widget = WIDGET_MAP[chapter.id];

  const copyRules = async () => {
    try {
      await navigator.clipboard.writeText(chapter.agentRules);
    } catch {
      const ta = document.createElement('textarea');
      ta.value = chapter.agentRules;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      ta.remove();
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1500);
  };

  const chapterNum = String(index + 1).padStart(2, '0');

  return (
    <article
      id={`foundation-${chapter.id}`}
      className="py-9 border-b border-[var(--ring)] first:pt-2 space-y-6 scroll-mt-32"
    >
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="space-y-1 max-w-2xl">
          <div className="flex flex-wrap items-center gap-2 text-[12px] text-[var(--ink-subtle)]">
            <span className="font-semibold text-[var(--accent-text)] tabular-nums">{chapterNum}</span>
            <span>·</span>
            <span>{chapter.authority}</span>
            <span>·</span>
            <span className="capitalize">{chapter.platforms.join(', ')}</span>
          </div>
          <h2 className="font-display text-[24px] sm:text-[28px] font-semibold tracking-[-0.025em] leading-tight text-[var(--ink)]">
            {chapter.title}
          </h2>
          <p className="text-[13.5px] leading-[1.45] text-[var(--ink-muted)] line-clamp-1">
            {chapter.summary}
          </p>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => onTogglePack(chapter.id)}
            className={`h-8 px-3 rounded-full text-xs font-medium inline-flex items-center gap-1 transition-colors cursor-pointer ${
              inPack
                ? 'bg-[var(--accent-soft)] text-[var(--accent-text)]'
                : 'bg-[var(--surface-subtle)] text-[var(--ink)] hover:bg-[var(--surface-hover)]'
            }`}
          >
            {inPack ? <Check className="w-3.5 h-3.5" /> : <Plus className="w-3.5 h-3.5" />}
            {inPack ? 'In pack' : 'Pack'}
          </button>
          <button
            type="button"
            onClick={copyRules}
            className="inline-grid place-items-center h-8 px-3.5 rounded-full bg-[var(--ink)] text-[var(--bg)] text-xs font-medium active:scale-[0.97] transition-transform duration-150 cursor-pointer"
          >
            <span
              className={`col-start-1 row-start-1 inline-flex items-center gap-1.5 transition-[opacity,transform,filter] duration-150 ${
                copied ? 'opacity-0 scale-95 blur-[2px]' : 'opacity-100 scale-100 blur-0'
              }`}
            >
              <Copy className="w-3.5 h-3.5" />
              Copy Rules for Agent
            </span>
            <span
              className={`col-start-1 row-start-1 inline-flex items-center gap-1.5 transition-[opacity,transform,filter] duration-150 ${
                copied ? 'opacity-100 scale-100 blur-0' : 'opacity-0 scale-95 blur-[2px]'
              }`}
            >
              <Check className="w-3.5 h-3.5" />
              Copied
            </span>
          </button>
        </div>
      </div>

      {/* Live interactive sandbox widget */}
      {Widget && <Widget />}

      {/* Hairline-ruled authoritative metrics (no orphan box holes) */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-4">
        {chapter.metrics.map((m) => (
          <div
            key={m.label}
            className="border-t border-[var(--ring)] pt-2.5 flex flex-col gap-0.5"
          >
            <span className="text-[11px] text-[var(--ink-subtle)]">{m.label}</span>
            <span className="text-[12.5px] font-medium font-mono tabular-nums text-[var(--ink)]">
              {m.value}
            </span>
            {m.note && <span className="text-[11px] text-[var(--ink-muted)]">{m.note}</span>}
          </div>
        ))}
      </div>

      {/* Core rules — visual Avoid/Use first, rationale + pitfalls tucked behind toggle */}
      <div className="space-y-3">
        <div className="grid md:grid-cols-2 gap-x-8 gap-y-4">
          {chapter.rules.map((r) => (
            <div key={r.rule} className="border-t border-[var(--ring)] pt-3 space-y-1">
              <div className="text-[13.5px] font-semibold tracking-[-0.01em] text-[var(--ink)]">{r.rule}</div>
              {(r.bad || r.good) && (
                <div className="space-y-0.5 text-[12px]">
                  {r.bad && (
                    <div className="text-red-700 dark:text-red-400">
                      <span className="font-semibold">Avoid:</span> {r.bad}
                    </div>
                  )}
                  {r.good && (
                    <div className="text-emerald-700 dark:text-emerald-400">
                      <span className="font-semibold">Use:</span> {r.good}
                    </div>
                  )}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Progressive disclosure for rationale & pitfalls */}
      <details className="group/details border-t border-[var(--ring)] pt-3">
        <summary className="inline-flex items-center gap-1.5 text-[12px] font-medium text-[var(--ink-subtle)] hover:text-[var(--ink)] cursor-pointer list-none select-none">
          <span>Details &amp; pitfalls</span>
          <ChevronDown className="w-3.5 h-3.5 transition-transform duration-150 group-open/details:rotate-180" />
        </summary>
        <div className="mt-3 space-y-4 text-[12.5px] text-[var(--ink-muted)]">
          <div className="grid md:grid-cols-2 gap-x-8 gap-y-3">
            {chapter.rules.map((r) => (
              <div key={`${r.rule}-why`} className="space-y-0.5">
                <div className="font-semibold text-[var(--ink)]">{r.rule}</div>
                <p className="leading-[1.48]">{r.rationale}</p>
              </div>
            ))}
          </div>
          <div className="space-y-1">
            <div className="text-[12px] font-semibold text-amber-700 dark:text-amber-400">Common Pitfalls</div>
            <ul className="list-disc list-inside leading-relaxed space-y-0.5">
              {chapter.pitfalls.map((p) => (
                <li key={p}>{p}</li>
              ))}
            </ul>
          </div>
        </div>
      </details>
    </article>
  );
}

export function FoundationsView({
  chapters,
  selectedFoundationIds,
  onTogglePack,
  focusedFoundationId,
}: FoundationsViewProps) {
  const [catFilter, setCatFilter] = useState<'all' | FoundationCategoryId>('all');
  const [query, setQuery] = useState('');

  useEffect(() => {
    if (!focusedFoundationId) return;
    setCatFilter('all');
    setQuery('');
    const scrollTarget = () => {
      const el = document.getElementById(`foundation-${focusedFoundationId}`);
      if (!el) return;
      const top = el.getBoundingClientRect().top + window.scrollY - 120;
      window.scrollTo({ top: Math.max(0, top), behavior: 'smooth' });
    };
    const r1 = window.requestAnimationFrame(() => {
      window.requestAnimationFrame(scrollTarget);
    });
    const t1 = window.setTimeout(scrollTarget, 180);
    return () => {
      window.cancelAnimationFrame(r1);
      window.clearTimeout(t1);
    };
  }, [focusedFoundationId]);

  const filtered = useMemo(() => {
    const scoped = catFilter === 'all' ? chapters : chapters.filter((c) => c.category === catFilter);
    return rankFoundations(scoped, query).map((m) => m.item);
  }, [chapters, catFilter, query]);

  return (
    <div className="space-y-6">
      <div className="pb-5 border-b border-[var(--ring)] flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div className="space-y-1 min-w-0">
          <div className="flex flex-wrap items-baseline gap-2.5">
            <h2 className="font-display text-[22px] sm:text-[26px] font-semibold tracking-[-0.025em] leading-tight text-[var(--ink)]">
              Guidelines
            </h2>
            <span className="text-[13px] text-[var(--ink-subtle)] tabular-nums">
              {catFilter !== 'all' || query.trim() ? `${filtered.length} of ${chapters.length}` : chapters.length}
            </span>
          </div>
          <p className="text-[13.5px] text-[var(--ink-muted)]">
            Interactive platform rules and limits.
          </p>
        </div>

        <ClearableSearchInput
          value={query}
          onChange={setQuery}
          placeholder="Filter chapters…"
          ariaLabel="Filter foundations"
          className="h-9 w-full sm:w-64 shrink-0"
        />
      </div>

      <div className="overflow-x-auto demo-no-scrollbar pb-1">
        <div className="flex items-center gap-1.5 min-w-max">
          {FOUNDATION_FILTER_TABS.map((tab) => {
            const count =
              tab.id === 'all'
                ? chapters.length
                : chapters.filter((c) => c.category === tab.id).length;
            const active = catFilter === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setCatFilter(tab.id)}
                className={`px-3.5 py-1.5 rounded-full text-[12.5px] font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                  active
                    ? 'bg-[var(--ink)] text-[var(--bg)]'
                    : 'bg-[var(--surface-subtle)] hover:bg-[var(--surface-hover)] text-[var(--ink-muted)] hover:text-[var(--ink)]'
                }`}
              >
                {tab.label}{' '}
                <span className={`text-[11px] tabular-nums ml-0.5 ${active ? 'opacity-75' : 'text-[var(--ink-subtle)]'}`}>
                  {count}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      <div>
        {filtered.length === 0 ? (
          <div className="border-b border-[var(--ring)] py-12 text-center text-xs text-[var(--ink-muted)]">
            No matching chapters. Clear your filter to browse all {chapters.length} foundations.
          </div>
        ) : (
          filtered.map((chapter) => (
            <FoundationCard
              key={chapter.id}
              chapter={chapter}
              index={chapters.findIndex((c) => c.id === chapter.id)}
              inPack={selectedFoundationIds.has(chapter.id)}
              onTogglePack={onTogglePack}
            />
          ))
        )}
      </div>
    </div>
  );
}
