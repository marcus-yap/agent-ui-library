import { useState } from 'react';
import { Check, Copy, Download } from 'lucide-react';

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

const DOGFOOD_ITEMS = [
  { id: 'apple-hig-system-type', label: 'SF Pro optical system type', note: 'Pure zero-FOUT system font stack: SF Pro Display/Text and SF Mono.' },
  { id: 'apple-semantic-palette', label: 'Apple semantic system colors', note: '#FFFFFF / #F5F5F7 / #1D1D1F with #0071E3 blue in light; #161617 / #1D1D1F / #2997FF in dark.' },
  { id: 'liquid-glass-control-layer', label: 'Frosted translucent chrome', note: 'Saturate(180%) blur(20px) navigation bar with prefers-reduced-transparency solid fallback.' },
  { id: 'macos-source-list-rail', label: 'macOS source-list sidebar', note: 'Sticky left rail with recessed search, blue selection tint, and contiguous zero-gap rows.' },
  { id: 'sliding-segmented-control', label: 'Capsule segmented controls', note: 'Elevated white sliding thumb glides cleanly across top nav sections and platform filters.' },
  { id: 'theme-switch-no-transition-flash', label: 'Atomic theme swap', note: 'Locks transitions with .theme-switching across double rAF during light/dark toggles.' },
  { id: 'blur-crossfade-icon-swap', label: 'Blur-crossfade icon swaps', note: 'Sun/Moon and Copy/Check transitions combine opacity, scale, and subtle blur(3px).' },
  { id: 'overscroll-contain-modal', label: 'Contained overlay scroll', note: 'DetailDrawer and CommandMenuModal isolate scroll chaining via overscroll-contain.' },
  { id: 'url-synced-filter-state', label: 'URL-synced filter state', note: 'Tab, preset, category, platform, and query stay synced in search params.' },
  { id: 'mobile-16px-no-zoom-input', label: '16px mobile search inputs', note: 'All filter and modal search fields use 16px on mobile to prevent iOS auto-zoom.' },
  { id: 'flipping-chevron', label: 'Smooth grid-rows disclosures', note: 'Mobile filters and prompt guide accordions animate 0fr -> 1fr without jitter.' },
  { id: 'wcag-22-accessibility', label: 'WCAG 2.2 contrast & focus', note: 'Verified AA+ text/link contrast in light and dark modes with visible focus rings.' },
  { id: 'hero-scroll-resistance-snap', label: 'Hero scroll-resistance snap', note: 'Damped full-viewport chapter boundary separating the 6-card overview from workspace tabs.' },
];

const TOKEN_PRESETS = [
  {
    id: 'apple-hig',
    title: 'Apple HIG Light & Dark',
    summary: 'SF Pro system stack, white/gray semantic surfaces, and #0071E3 / #2997FF accent pairs.',
    css: `:root {
  --font-display: -apple-system, BlinkMacSystemFont, "SF Pro Display", "SF Pro Text", "Inter", system-ui, sans-serif;
  --font-body: -apple-system, BlinkMacSystemFont, "SF Pro Text", "Inter", system-ui, sans-serif;
  --bg: #ffffff;
  --surface: #ffffff;
  --surface-subtle: #f5f5f7;
  --surface-hover: #e8e8ed;
  --ink: #1d1d1f;
  --ink-muted: #515154;
  --ink-subtle: #6e6e73;
  --accent: #0071e3;
  --accent-hover: #0062c4;
  --accent-text: #0066cc;
  --accent-soft: rgba(0, 113, 227, 0.1);
  --ring: rgba(0, 0, 0, 0.08);
  --ring-strong: rgba(0, 0, 0, 0.14);
}
.dark {
  --bg: #161617;
  --surface: #1d1d1f;
  --surface-subtle: #242426;
  --surface-hover: #2c2c2e;
  --ink: #f5f5f7;
  --ink-muted: #c7c7cc;
  --ink-subtle: #98989d;
  --accent: #2997ff;
  --accent-hover: #47a6ff;
  --accent-text: #64b5ff;
  --accent-soft: rgba(41, 151, 255, 0.16);
  --ring: rgba(255, 255, 255, 0.1);
  --ring-strong: rgba(255, 255, 255, 0.18);
}`,
  },
  {
    id: 'dark-ladder',
    title: 'Dark Mode Luminance Ladder',
    summary: '4-step elevation ramp (#121212 -> #383838) with translucent white hairlines and soft off-white ink.',
    css: `:root.dark {
  --elev-0: #121212;
  --elev-1: #1e1e1e;
  --elev-2: #2d2d2d;
  --elev-3: #383838;
  --hairline: rgba(255, 255, 255, 0.09);
  --hairline-strong: rgba(255, 255, 255, 0.16);
  --text-primary: #e4e4e7;
  --text-secondary: #a1a1aa;
  --hover-tint: rgba(255, 255, 255, 0.06);
}`,
  },
  {
    id: 'motion',
    title: 'Motion & Easing Scale',
    summary: 'Asymmetric ease-out/ease-in curves, crisp press timing, and reduced-motion safety baseline.',
    css: `:root {
  --dur-press: 100ms;
  --dur-micro: 180ms;
  --dur-transition: 240ms;
  --dur-spatial: 340ms;
  --dur-hero: 520ms;
  --ease-out: cubic-bezier(0.16, 1, 0.3, 1);
  --ease-in: cubic-bezier(0.7, 0, 0.84, 0);
  --ease-overshoot: cubic-bezier(0.34, 1.56, 0.64, 1);
}
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: 0.01ms !important;
    transition-duration: 0.01ms !important;
  }
}`,
  },
  {
    id: 'all',
    title: 'Complete Starter Tokens',
    summary: 'All three presets combined — semantic palette, dark luminance ladder, radii, and motion curves.',
    css: `:root {
  --font-display: -apple-system, BlinkMacSystemFont, "SF Pro Display", "SF Pro Text", "Inter", system-ui, sans-serif;
  --font-body: -apple-system, BlinkMacSystemFont, "SF Pro Text", "Inter", system-ui, sans-serif;
  --bg: #ffffff;
  --surface: #ffffff;
  --surface-subtle: #f5f5f7;
  --ink: #1d1d1f;
  --ink-muted: #515154;
  --accent: #0071e3;
  --ring: rgba(0, 0, 0, 0.08);
  --radius-sm: 8px;
  --radius-md: 12px;
  --radius-lg: 16px;
  --radius-pill: 9999px;
  --dur-press: 100ms;
  --dur-micro: 180ms;
  --dur-transition: 240ms;
  --ease-out: cubic-bezier(0.16, 1, 0.3, 1);
  --ease-in: cubic-bezier(0.7, 0, 0.84, 0);
}
.dark {
  --bg: #161617;
  --surface: #1d1d1f;
  --surface-subtle: #242426;
  --ink: #f5f5f7;
  --ink-muted: #c7c7cc;
  --accent: #2997ff;
  --ring: rgba(255, 255, 255, 0.1);
}`,
  },
];

const AGENT_SNIPPETS = [
  {
    title: 'Self-contained frontend craft system prompt',
    code: `When building or reviewing frontend UI, apply these concrete standards:
- Typography: Use crisp optical system/sans fonts with tight display tracking (-0.025em to -0.03em), 1.45-1.5 body leading, balanced headlines, and tabular-nums on numeric columns/badges.
- Color & Surfaces: Lock one neutral ramp and one primary accent as CSS custom properties. Ensure >=4.5:1 text contrast and >=3:1 UI borders. In dark mode, step surface luminance upward (#121212 -> #1E1E1E -> #2D2D2D) with translucent white hairlines.
- Layout & Touch: Use 4px spacing increments, concentric border radii (inner = outer - padding), >=44x44px touch targets, 16px+ mobile inputs, and safe-area insets.
- Motion: Animate transform/opacity/clip-path only. Enter with ease-out from scale(0.95) (never 0), exit ~40% faster with ease-in, stay under 300ms, and honor prefers-reduced-motion.
- Anti-Slop: Avoid purple/cyan neon glows, fake testimonials, eyebrow pill spam, nested card borders, 3-column icon-box clichés, and buzzword copy ("seamless", "supercharge"). Write copy in ASD-STE100 plain language.`,
  },
  {
    title: 'Live API lookup prompt (web-capable coding agents)',
    code: `Before building or auditing UI, fetch focused design guidance from Agent UI Library:
- Search patterns, HIG rules, prompts, or exemplar sites:
  https://agent-ui-library-three.vercel.app/api/search?q=<topic>&format=md
- Pull ready-to-paste CSS tokens (apple-hig | dark-ladder | motion | all):
  https://agent-ui-library-three.vercel.app/api/tokens?preset=apple-hig&format=css
Apply the returned timing specs, accessibility rules, and anti-slop constraints directly.`,
  },
  {
    title: 'ASD-STE100 copy instruction',
    code: `Follow ASD-STE100 Simplified Technical English principles when writing instructions, explanations, and documentation.`,
  },
  {
    title: 'Approach guide: Live CSS vs Canvas vs Video',
    code: `- Live HTML/CSS + minimal JS (default, ~97%): crisp, accessible, interactive, directly copyable by AI agents.
- HTML5 <canvas> islands (~2%): use only for pixel/particle effects DOM handles poorly (Gravity dissolve, Dot field reveal, BlurHash, Dithering).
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
    <div className="space-y-2.5 border-t border-[var(--ring)] pt-4">
      <div className="flex items-center justify-between gap-2">
        <h3 className="text-[14px] font-semibold tracking-[-0.012em] text-[var(--ink)]">{title}</h3>
        <button
          type="button"
          onClick={copy}
          className="h-7 px-2.5 rounded-full hover:bg-[var(--surface-subtle)] text-[11.5px] font-medium text-[var(--ink-muted)] hover:text-[var(--ink)] inline-flex items-center gap-1.5 active:scale-95 transition-[background-color,color,transform] cursor-pointer shrink-0"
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
            {copied ? 'Copied' : 'Copy'}
          </span>
        </button>
      </div>
      <pre className="p-4 rounded-[14px] bg-[#1d1d1f] text-[#f5f5f7] text-[12px] leading-[1.6] whitespace-pre-wrap break-words font-mono shadow-[inset_0_0_0_1px_rgba(255,255,255,0.08)]">
        <code>{code}</code>
      </pre>
    </div>
  );
}

function TokenPresetRow({ preset }: { preset: (typeof TOKEN_PRESETS)[number] }) {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(preset.css);
    } catch {
      const ta = document.createElement('textarea');
      ta.value = preset.css;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      ta.remove();
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1500);
  };

  return (
    <div className="border-t border-[var(--ring)] pt-4 flex flex-col gap-2.5">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <h3 className="text-[14px] font-semibold tracking-[-0.012em] text-[var(--ink)]">
            {preset.title}
          </h3>
          <p className="text-[12.5px] leading-[1.45] text-[var(--ink-muted)] mt-0.5">
            {preset.summary}
          </p>
        </div>
      </div>
      <div className="flex flex-wrap items-center gap-2 pt-0.5">
        <button
          type="button"
          onClick={copy}
          className="h-8 px-3 rounded-full bg-[var(--surface-subtle)] hover:bg-[var(--surface-hover)] text-[12px] font-medium text-[var(--ink)] inline-flex items-center gap-1.5 active:scale-[0.97] transition-[background-color,transform] cursor-pointer"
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
            {copied ? 'CSS copied' : 'Copy CSS'}
          </span>
        </button>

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
  );
}

export function PlaybookView() {
  const [raced, setRaced] = useState(false);
  const [testMs, setTestMs] = useState(240);
  const [pulse, setPulse] = useState(false);

  return (
    <div className="space-y-10">
      <div className="pb-5 border-b border-[var(--ring)] space-y-1">
        <h2 className="font-display text-[22px] sm:text-[26px] font-semibold tracking-[-0.025em] leading-tight text-[var(--ink)]">
          Motion Lab &amp; Playbook
        </h2>
        <p className="text-[13.5px] leading-[1.47] text-[var(--ink-muted)] max-w-[60ch]">
          Interactive timing curves, duration tokens, agent integration snippets, and the thirteen HIG patterns running on this site.
        </p>
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* Interactive Curve Racer */}
        <section className="rounded-[18px] bg-[var(--surface-subtle)] p-5 space-y-4">
          <div className="flex items-center justify-between gap-3">
            <div>
              <h2 className="font-display text-[16px] font-semibold tracking-[-0.015em] text-[var(--ink)]">
                Easing curve racer
              </h2>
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

        {/* Interactive Duration Token Tester */}
        <section className="rounded-[18px] bg-[var(--surface-subtle)] p-5 space-y-4">
          <div className="flex items-center justify-between gap-3">
            <div>
              <h2 className="font-display text-[16px] font-semibold tracking-[-0.015em] text-[var(--ink)]">
                Duration scale tester
              </h2>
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
          <h2 className="font-display text-[22px] sm:text-[26px] font-semibold tracking-[-0.025em] text-[var(--ink)]">
            Starter CSS &amp; token presets
          </h2>
          <p className="text-[13.5px] text-[var(--ink-muted)] mt-0.5">
            Copy semantic light/dark custom properties directly, or download a ready-to-import stylesheet.
          </p>
        </div>
        <div className="grid sm:grid-cols-2 gap-x-8 gap-y-6">
          {TOKEN_PRESETS.map((preset) => (
            <TokenPresetRow key={preset.id} preset={preset} />
          ))}
        </div>
      </section>

      <section className="space-y-4">
        <div>
          <h2 className="font-display text-[22px] sm:text-[26px] font-semibold tracking-[-0.025em] text-[var(--ink)]">
            Agent integration snippets
          </h2>
          <p className="text-[13.5px] text-[var(--ink-muted)] mt-0.5">
            Paste any snippet into Claude Code, Cursor, Codex, Antigravity, or Copilot.
          </p>
        </div>
        <div className="grid md:grid-cols-2 gap-x-8 gap-y-6">
          {AGENT_SNIPPETS.map((snippet) => (
            <CopyBlock key={snippet.title} title={snippet.title} code={snippet.code} />
          ))}
        </div>
      </section>

      <section className="space-y-4">
        <div>
          <h2 className="font-display text-[22px] sm:text-[26px] font-semibold tracking-[-0.025em] text-[var(--ink)]">
            Crafted with this library
          </h2>
          <p className="text-[13.5px] text-[var(--ink-muted)] mt-0.5">
            Thirteen Apple HIG and interaction patterns actively running on the showcase interface itself.
          </p>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-5">
          {DOGFOOD_ITEMS.map((item, idx) => (
            <div key={item.id} className="border-t border-[var(--ring)] pt-3.5 space-y-1">
              <div className="flex items-baseline justify-between gap-2">
                <h3 className="text-[13.5px] font-semibold tracking-[-0.01em] text-[var(--ink)]">
                  {item.label}
                </h3>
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
  );
}
