import { Bell, Shield, Sparkles, Zap } from 'lucide-react';
import { SlopCompareStage } from '../components/SlopCompareStage';
import { DitheringSlopDemo } from './canvas/DitheringSlopDemo';

function SlopTagsAndPills() {
  return (
    <SlopCompareStage
      slop={
        <div className="w-56 p-3 rounded-xl bg-[var(--surface)] shadow-[0_0_0_1px_var(--ring)] space-y-2">
          <div className="text-xs font-semibold text-[var(--ink)]">Deploy workflow</div>
          <div className="flex flex-wrap gap-1">
            {['NEW', 'AI', 'FAST', 'BETA', 'PRO', 'v2.1'].map((t, i) => (
              <span
                key={t}
                className={`px-1.5 py-0.5 rounded-full text-[9px] font-semibold ${
                  [
                    'bg-purple-100 text-purple-700',
                    'bg-blue-100 text-blue-700',
                    'bg-emerald-100 text-emerald-700',
                    'bg-amber-100 text-amber-700',
                    'bg-rose-100 text-rose-700',
                    'bg-cyan-100 text-cyan-700',
                  ][i]
                }`}
              >
                {t}
              </span>
            ))}
          </div>
        </div>
      }
      crafted={
        <div className="w-56 p-3 rounded-xl bg-[var(--surface)] shadow-[0_0_0_1px_var(--ring)] space-y-1">
          <div className="text-xs font-semibold text-[var(--ink)]">Deploy workflow</div>
          <p className="text-[11px] text-[var(--ink-muted)]">Actions · Updated 2d ago · v2.1</p>
        </div>
      }
    />
  );
}

function SlopExcessiveItalics() {
  return (
    <SlopCompareStage
      slop={
        <div className="w-56 text-center space-y-1">
          <div className="text-sm font-semibold text-[var(--ink)]">
            Build <em className="font-serif">faster</em> apps with <em className="font-serif">effortless</em> calm
          </div>
          <p className="text-[11px] italic text-[var(--ink-muted)]">
            Designed for modern <span className="font-semibold">creative</span> builders.
          </p>
        </div>
      }
      crafted={
        <div className="w-56 text-center space-y-1">
          <div className="text-sm font-semibold tracking-tight text-[var(--ink)]">
            Build faster apps with calm defaults
          </div>
          <p className="text-[11px] text-[var(--ink-muted)]">
            Designed for frontend teams.
          </p>
        </div>
      }
    />
  );
}

function SlopInstrumentSerif() {
  return (
    <SlopCompareStage
      slop={
        <div className="w-56 p-3 rounded-xl bg-[var(--surface)] shadow-[0_0_0_1px_var(--ring)]">
          <div className="text-xl leading-tight font-serif italic text-[var(--ink)]">
            Dashboard Telemetry
          </div>
          <div className="text-[10px] text-[var(--ink-muted)] mt-1">Default AI serif mismatch</div>
        </div>
      }
      crafted={
        <div className="w-56 p-3 rounded-xl bg-[var(--surface)] shadow-[0_0_0_1px_var(--ring)]">
          <div className="text-base font-semibold tracking-tight text-[var(--ink)]">
            System overview
          </div>
          <div className="text-[11px] text-[var(--ink-muted)] mt-0.5">Coherent UI sans hierarchy</div>
        </div>
      }
    />
  );
}

function SlopNegativeKerning() {
  return (
    <SlopCompareStage
      slop={
        <div className="w-56 text-center">
          <div className="text-xl font-bold text-[var(--ink)]" style={{ letterSpacing: '-0.09em' }}>
            LET&apos;S MAKE IT move
          </div>
          <div className="text-[10px] text-red-600 dark:text-red-400 mt-1 font-mono">tracking: -0.09em</div>
        </div>
      }
      crafted={
        <div className="w-56 text-center">
          <div className="text-lg font-semibold text-[var(--ink)]" style={{ letterSpacing: '-0.02em' }}>
            Make interfaces clear
          </div>
          <div className="text-[10px] text-emerald-700 dark:text-emerald-400 mt-1 font-mono">tracking: -0.02em</div>
        </div>
      }
    />
  );
}

function SlopOverDetailedUi() {
  return (
    <SlopCompareStage
      slop={
        <div className="w-56 p-2.5 rounded-xl bg-zinc-950 text-zinc-200 text-[9px] font-mono space-y-1.5 shadow">
          <div className="flex justify-between">
            <span>SYS: OK</span>
            <span>LAT: 12ms</span>
            <span>MEM: 41%</span>
          </div>
          <div className="grid grid-cols-4 gap-1">
            {['TX', 'RX', 'IO', 'HZ'].map((k) => (
              <div key={k} className="p-1 rounded bg-zinc-900 border border-zinc-800 text-center">
                {k} 98
              </div>
            ))}
          </div>
          <div className="text-[8px] text-emerald-400">● NODE_04 SYNCED · 4.2GB/S</div>
        </div>
      }
      crafted={
        <div className="w-56 p-3.5 rounded-xl bg-[var(--surface)] shadow-[0_0_0_1px_var(--ring)] flex items-baseline justify-between">
          <div>
            <div className="text-[11px] text-[var(--ink-muted)]">Active users</div>
            <div className="text-xl font-semibold tabular-nums text-[var(--ink)]">1,482</div>
          </div>
          <span className="text-[11px] text-emerald-700 dark:text-emerald-400 font-medium">Healthy</span>
        </div>
      }
    />
  );
}

function SlopOverusingDividers() {
  return (
    <SlopCompareStage
      slop={
        <div className="w-52 rounded-xl bg-[var(--surface)] border border-zinc-300 dark:border-zinc-700 text-xs">
          {['Profile', 'Billing', 'Team', 'Keys'].map((r, i) => (
            <div key={r} className={`px-3 py-1.5 text-[var(--ink)] ${i < 3 ? 'border-b border-zinc-300 dark:border-zinc-700' : ''}`}>
              {r}
            </div>
          ))}
        </div>
      }
      crafted={
        <div className="w-52 p-2.5 rounded-xl bg-[var(--surface)] shadow-[0_0_0_1px_var(--ring)] space-y-1.5 text-xs">
          {['Profile', 'Billing', 'Team', 'Keys'].map((r) => (
            <div key={r} className="px-2 py-0.5 text-[var(--ink)]">
              {r}
            </div>
          ))}
        </div>
      }
    />
  );
}

function SlopColorShadesOpacities() {
  return (
    <SlopCompareStage
      slop={
        <div className="w-56 grid grid-cols-4 gap-1.5">
          {['bg-purple-500/20 text-purple-600', 'bg-teal-500/20 text-teal-600', 'bg-amber-500/25 text-amber-700', 'bg-pink-500/20 text-pink-600'].map((c, i) => (
            <div key={i} className={`h-12 rounded-lg ${c} flex items-center justify-center text-[10px] font-semibold`}>
              {['A', 'B', 'C', 'D'][i]}
            </div>
          ))}
        </div>
      }
      crafted={
        <div className="w-56 grid grid-cols-4 gap-1.5">
          {['A', 'B', 'C', 'D'].map((lbl, i) => (
            <div
              key={lbl}
              className={`h-12 rounded-lg flex items-center justify-center text-[10px] font-semibold ${
                i === 0
                  ? 'bg-[var(--accent)] text-white'
                  : 'bg-[var(--surface)] text-[var(--ink-muted)] shadow-[0_0_0_1px_var(--ring)]'
              }`}
            >
              {lbl}
            </div>
          ))}
        </div>
      }
    />
  );
}

function SlopContainersWithBorders() {
  return (
    <SlopCompareStage
      slop={
        <div className="w-56 p-2 rounded-xl border border-zinc-400 dark:border-zinc-600">
          <div className="p-2 rounded-lg border border-zinc-400 dark:border-zinc-600">
            <div className="p-2 rounded-md border border-zinc-400 dark:border-zinc-600 text-[11px] text-[var(--ink)]">
              Box inside box inside box
            </div>
          </div>
        </div>
      }
      crafted={
        <div className="w-56 p-3.5 rounded-xl bg-[var(--surface)] shadow-[0_0_0_1px_var(--ring)]">
          <div className="text-xs font-semibold text-[var(--ink)]">Billing</div>
          <p className="text-[11px] text-[var(--ink-muted)] mt-1">Next invoice arrives Jan 12.</p>
        </div>
      }
    />
  );
}

function SlopOverlyDetailedDiagrams() {
  return (
    <SlopCompareStage
      slop={
        <div className="w-56 grid grid-cols-3 gap-1 text-[8px] font-mono text-[var(--ink)]">
          {['AUTH', 'EDGE', 'GW', 'SVC1', 'BUS', 'SVC2', 'DB1', 'CACHE', 'LOG'].map((n) => (
            <div key={n} className="py-1.5 rounded border border-dashed border-zinc-400 dark:border-zinc-600 text-center">
              {n} →
            </div>
          ))}
        </div>
      }
      crafted={
        <div className="w-56 flex items-center justify-between text-[11px] font-medium text-[var(--ink)]">
          <span className="px-2.5 py-1.5 rounded-lg bg-[var(--surface)] shadow-[0_0_0_1px_var(--ring)]">Input</span>
          <span className="text-[var(--ink-subtle)]">→</span>
          <span className="px-2.5 py-1.5 rounded-lg bg-[var(--accent-soft)] text-[var(--accent)]">Process</span>
          <span className="text-[var(--ink-subtle)]">→</span>
          <span className="px-2.5 py-1.5 rounded-lg bg-[var(--surface)] shadow-[0_0_0_1px_var(--ring)]">Output</span>
        </div>
      }
    />
  );
}

function SlopVerboseRedundantText() {
  return (
    <SlopCompareStage
      slop={
        <div className="w-56 p-3 rounded-xl bg-[var(--surface)] shadow-[0_0_0_1px_var(--ring)]">
          <div className="text-xs font-semibold text-[var(--ink)]">Export CSV</div>
          <p className="text-[10px] text-[var(--ink-muted)] mt-1 leading-snug">
            Easily export your CSV data using our simple CSV export tool so you can download your CSV quickly.
          </p>
        </div>
      }
      crafted={
        <div className="w-56 p-3 rounded-xl bg-[var(--surface)] shadow-[0_0_0_1px_var(--ring)]">
          <div className="text-xs font-semibold text-[var(--ink)]">Export CSV</div>
          <p className="text-[11px] text-[var(--ink-muted)] mt-1">
            Download the current table rows.
          </p>
        </div>
      }
    />
  );
}

function SlopCodeBreadcrumbs() {
  return (
    <SlopCompareStage
      slop={
        <div className="w-56 p-3 rounded-xl bg-[var(--surface)] shadow-[0_0_0_1px_var(--ring)]">
          <div className="text-[9px] font-mono text-[var(--ink-subtle)]">src / core / auth / refresh.py</div>
          <div className="text-xs font-semibold text-[var(--ink)] mt-1">Team scheduling</div>
        </div>
      }
      crafted={
        <div className="w-56 p-3 rounded-xl bg-[var(--surface)] shadow-[0_0_0_1px_var(--ring)]">
          <div className="text-xs font-semibold text-[var(--ink)]">Team scheduling</div>
          <div className="text-[11px] text-[var(--ink-muted)] mt-0.5">Share weekly availability links.</div>
        </div>
      }
    />
  );
}

function SlopSectionNumbering() {
  return (
    <SlopCompareStage
      slop={
        <div className="w-52 space-y-1.5 text-xs">
          {['01 / FEATURES', '02 / PRICING', '03 / CONTACT'].map((t) => (
            <div key={t} className="font-mono text-[var(--ink-muted)]">{t}</div>
          ))}
        </div>
      }
      crafted={
        <div className="w-52 space-y-1.5 text-xs font-medium text-[var(--ink)]">
          <div>Features</div>
          <div>Pricing</div>
          <div>Contact</div>
        </div>
      }
    />
  );
}

function SlopEyebrows() {
  return (
    <SlopCompareStage
      slop={
        <div className="w-56 text-center space-y-1.5">
          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-blue-500/10 text-[var(--accent)] text-[9px] font-semibold uppercase tracking-wider">
            <Sparkles className="w-2.5 h-2.5" /> Next-gen engine
          </span>
          <div className="text-sm font-semibold text-[var(--ink)]">Keyboard shortcuts</div>
        </div>
      }
      crafted={
        <div className="w-56 text-center space-y-1">
          <div className="text-sm font-semibold text-[var(--ink)]">Keyboard shortcuts</div>
          <div className="text-[11px] text-[var(--ink-muted)]">Navigate faster with ⌘K.</div>
        </div>
      }
    />
  );
}

function SlopAsciiImages() {
  return (
    <SlopCompareStage
      slop={
        <pre className="w-52 p-2 rounded-lg bg-zinc-950 text-zinc-400 text-[9px] leading-tight font-mono overflow-hidden">
{`  /\\_/\\
 ( o.o )  [AI]
  > ^ <   =====`}
        </pre>
      }
      crafted={
        <div className="w-52 p-3 rounded-xl bg-[var(--surface)] shadow-[0_0_0_1px_var(--ring)] flex items-center justify-between text-xs">
          <span className="font-medium text-[var(--ink)]">Build status</span>
          <span className="text-emerald-700 dark:text-emerald-400 font-medium tabular-nums">100% passing</span>
        </div>
      }
    />
  );
}

function SlopSquircles() {
  return (
    <SlopCompareStage
      slop={
        <div className="flex gap-2.5">
          {[Zap, Shield, Bell].map((Icon, i) => (
            <div key={i} className="w-12 h-12 rounded-[18px] bg-blue-500/12 ring-1 ring-blue-500/20 flex items-center justify-center text-[var(--accent)]">
              <Icon className="w-4 h-4" />
            </div>
          ))}
        </div>
      }
      crafted={
        <div className="flex gap-4 text-xs font-medium text-[var(--ink)]">
          <span className="inline-flex items-center gap-1.5"><Zap className="w-3.5 h-3.5 text-[var(--ink-muted)]" /> Fast</span>
          <span className="inline-flex items-center gap-1.5"><Shield className="w-3.5 h-3.5 text-[var(--ink-muted)]" /> Safe</span>
          <span className="inline-flex items-center gap-1.5"><Bell className="w-3.5 h-3.5 text-[var(--ink-muted)]" /> Alerts</span>
        </div>
      }
    />
  );
}

function SlopExcessiveMonoFonts() {
  return (
    <SlopCompareStage
      slop={
        <div className="w-56 p-3 rounded-xl bg-[var(--surface)] shadow-[0_0_0_1px_var(--ring)] font-mono">
          <div className="text-xs font-bold text-[var(--ink)]">RELEASE NOTES</div>
          <p className="text-[10px] text-[var(--ink-muted)] mt-1">
            Updated onboarding guides for new members.
          </p>
        </div>
      }
      crafted={
        <div className="w-56 p-3 rounded-xl bg-[var(--surface)] shadow-[0_0_0_1px_var(--ring)]">
          <div className="text-xs font-semibold text-[var(--ink)]">Release notes</div>
          <p className="text-[11px] text-[var(--ink-muted)] mt-1">
            Run <code className="px-1 rounded bg-[var(--surface-subtle)] text-[10px]">npm run dev</code> locally.
          </p>
        </div>
      }
    />
  );
}

function SlopAllCapsSubtitles() {
  return (
    <SlopCompareStage
      slop={
        <div className="w-56 text-center space-y-1">
          <div className="text-sm font-semibold text-[var(--ink)]">Design system</div>
          <div className="text-[9px] uppercase tracking-[0.16em] text-[var(--ink-muted)]">
            Build faster with total confidence
          </div>
        </div>
      }
      crafted={
        <div className="w-56 text-center space-y-1">
          <div className="text-sm font-semibold text-[var(--ink)]">Design system</div>
          <div className="text-[11px] text-[var(--ink-muted)]">
            Build faster with clear defaults.
          </div>
        </div>
      }
    />
  );
}

function SlopGradientBackgrounds() {
  return (
    <SlopCompareStage
      slop={
        <div
          className="w-56 h-24 rounded-xl p-3 flex items-center justify-center text-center"
          style={{
            background: 'linear-gradient(120deg, #fbcfe8 0%, #c7d2fe 50%, #fde68a 100%)',
          }}
        >
          <span className="text-xs font-semibold text-zinc-900">Washed mesh template</span>
        </div>
      }
      crafted={
        <div className="w-56 h-24 rounded-xl bg-[var(--surface)] shadow-[0_0_0_1px_var(--ring)] p-3 flex items-center justify-center text-center">
          <span className="text-xs font-semibold text-[var(--ink)]">Solid neutral surface</span>
        </div>
      }
    />
  );
}

function SlopPeriodsInTitles() {
  return (
    <SlopCompareStage
      slop={
        <div className="w-56 text-center">
          <div className="text-sm font-bold text-[var(--ink)]">Plans first. Acts second.</div>
          <div className="text-[11px] text-[var(--ink-muted)] mt-1">Diff-first, always.</div>
        </div>
      }
      crafted={
        <div className="w-56 text-center">
          <div className="text-sm font-semibold text-[var(--ink)]">Plan before execution</div>
          <div className="text-[11px] text-[var(--ink-muted)] mt-1">Review every diff before applying.</div>
        </div>
      }
    />
  );
}

function SlopPurpleCyanGlow() {
  return (
    <SlopCompareStage
      slop={
        <div className="w-56 h-24 rounded-xl bg-indigo-950 p-3 flex flex-col items-center justify-center gap-2">
          <span className="text-xs font-semibold text-white">AI Workspace</span>
          <span
            className="px-3.5 py-1 rounded-full text-[11px] font-semibold text-white"
            style={{
              background: 'linear-gradient(90deg, #9333ea, #06b6d4)',
              boxShadow: '0 0 18px rgba(168,85,247,0.6)',
            }}
          >
            Launch Magic
          </span>
        </div>
      }
      crafted={
        <div className="w-56 h-24 rounded-xl bg-[var(--surface)] shadow-[0_0_0_1px_var(--ring)] p-3 flex flex-col items-center justify-center gap-2">
          <span className="text-xs font-semibold text-[var(--ink)]">Workspace</span>
          <span className="px-3.5 py-1 rounded-lg bg-[var(--ink)] text-[var(--bg)] text-[11px] font-medium">
            Open project
          </span>
        </div>
      }
    />
  );
}

function SlopThreeColumnIconGrid() {
  return (
    <SlopCompareStage
      slop={
        <div className="w-56 grid grid-cols-3 gap-1.5 text-center">
          {['Speed', 'Scale', 'Smart'].map((t) => (
            <div key={t} className="p-2 rounded-lg bg-[var(--surface)] shadow-[0_0_0_1px_var(--ring)] flex flex-col items-center gap-1">
              <span className="w-6 h-6 rounded-md bg-blue-500/15 text-[var(--accent)] flex items-center justify-center">
                <Zap className="w-3 h-3" />
              </span>
              <span className="text-[10px] font-medium text-[var(--ink)]">{t}</span>
            </div>
          ))}
        </div>
      }
      crafted={
        <div className="w-56 p-3 rounded-xl bg-[var(--surface)] shadow-[0_0_0_1px_var(--ring)] flex items-center justify-between text-xs">
          <div>
            <div className="font-semibold text-[var(--ink)]">Search speed</div>
            <div className="text-[10px] text-[var(--ink-muted)]">Median query response</div>
          </div>
          <span className="text-base font-semibold tabular-nums text-[var(--ink)]">14ms</span>
        </div>
      }
    />
  );
}

function SlopLowContrastGlassmorphism() {
  return (
    <SlopCompareStage
      slop={
        <div
          className="relative w-56 h-24 rounded-xl overflow-hidden flex items-center justify-center"
          style={{ background: 'linear-gradient(135deg, #0ea5e9, #f43f5e, #f59e0b)' }}
        >
          <div className="px-4 py-2 rounded-xl bg-white/20 backdrop-blur-md border border-white/30 text-white/90 text-xs font-medium">
            Low contrast glass
          </div>
        </div>
      }
      crafted={
        <div className="w-56 h-24 rounded-xl bg-[var(--surface)] shadow-[0_0_0_1px_var(--ring)] flex items-center justify-center">
          <div className="text-center">
            <div className="text-xs font-semibold text-[var(--ink)]">Crisp solid card</div>
            <div className="text-[10px] text-[var(--ink-muted)] mt-0.5">Contrast ratio &gt; 10:1</div>
          </div>
        </div>
      }
    />
  );
}

function SlopFloatingAmbientOrbs() {
  return (
    <SlopCompareStage
      slop={
        <div className="relative w-56 h-24 rounded-xl bg-zinc-950 overflow-hidden flex flex-col items-center justify-center text-white">
          <div aria-hidden="true" className="demo-orb-drift absolute -top-4 -left-4 w-20 h-20 rounded-full bg-purple-600/50 blur-xl" />
          <div aria-hidden="true" className="demo-orb-drift absolute -bottom-4 -right-4 w-20 h-20 rounded-full bg-cyan-500/50 blur-xl" />
          <div className="relative z-10 text-lg font-bold tabular-nums">99.99%</div>
          <div className="relative z-10 text-[9px] text-zinc-300">AI Synergy Score</div>
        </div>
      }
      crafted={
        <div className="w-56 h-24 rounded-xl bg-[var(--surface)] shadow-[0_0_0_1px_var(--ring)] p-3.5 flex flex-col justify-center">
          <div className="text-[10px] text-[var(--ink-muted)]">p95 search latency · Nov 29</div>
          <div className="text-xl font-semibold tabular-nums text-[var(--ink)] mt-0.5">142 ms</div>
        </div>
      }
    />
  );
}

function SlopGenericAiBuzzwords() {
  return (
    <SlopCompareStage
      slop={
        <div className="w-56 p-3 rounded-xl bg-[var(--surface)] shadow-[0_0_0_1px_var(--ring)]">
          <div className="text-xs font-semibold text-[var(--ink)]">Supercharge your inbox</div>
          <p className="text-[11px] text-[var(--ink-muted)] mt-1">
            Less work, more control. Decide what comes to you.
          </p>
        </div>
      }
      crafted={
        <div className="w-56 p-3 rounded-xl bg-[var(--surface)] shadow-[0_0_0_1px_var(--ring)]">
          <div className="text-xs font-semibold text-[var(--ink)]">Inbox agent</div>
          <p className="text-[11px] text-[var(--ink-muted)] mt-1">
            Sorts emails into receipts, failed payments, and reply drafts.
          </p>
        </div>
      }
    />
  );
}

function SlopBentoAndEmDashOverload() {
  return (
    <SlopCompareStage
      slop={
        <div
          className="w-56 p-2 rounded-xl grid grid-cols-2 gap-1.5 text-[9.5px]"
          style={{ background: 'linear-gradient(120deg, #e0e7ff, #fae8ff)' }}
        >
          <div className="col-span-2 p-2 rounded-lg bg-white/45 backdrop-blur border border-white/50 text-zinc-900 font-medium">
            Built for speed — crafted for scale — made for you.
          </div>
          <div className="p-1.5 rounded-lg bg-white/45 backdrop-blur text-zinc-800">Glass tile</div>
          <div className="p-1.5 rounded-lg bg-white/45 backdrop-blur text-zinc-800">Bento box</div>
        </div>
      }
      crafted={
        <div className="w-56 p-3.5 rounded-xl bg-[var(--surface)] shadow-[0_0_0_1px_var(--ring)] space-y-1">
          <div className="text-xs font-semibold text-[var(--ink)]">Built for fast teams</div>
          <p className="text-[11px] text-[var(--ink-muted)]">One layout, calm surfaces, plain punctuation.</p>
        </div>
      }
    />
  );
}

function SlopFakeTestimonialsAndPricingGlow() {
  return (
    <SlopCompareStage
      slop={
        <div className="w-56 space-y-1.5 text-center">
          <div className="p-2 rounded-lg bg-indigo-950 text-white shadow-[0_0_16px_rgba(168,85,247,0.5)] scale-[1.03]">
            <div className="text-[8px] font-bold text-cyan-300 uppercase">Most popular</div>
            <div className="text-xs font-bold tabular-nums">$29 / mo</div>
          </div>
          <div className="text-[9.5px] italic text-[var(--ink-muted)]">
            &ldquo;Game changer!&rdquo; — Sarah, Head of Growth
          </div>
        </div>
      }
      crafted={
        <div className="w-56 grid grid-cols-2 gap-2 text-left">
          <div className="p-2.5 rounded-lg bg-[var(--surface)] shadow-[0_0_0_1px_var(--ring)]">
            <div className="text-[10.5px] font-medium text-[var(--ink-muted)]">Starter</div>
            <div className="text-sm font-semibold tabular-nums text-[var(--ink)] mt-0.5">$0</div>
          </div>
          <div className="p-2.5 rounded-lg bg-[var(--surface)] shadow-[0_0_0_1.5px_var(--accent)]">
            <div className="text-[10.5px] font-medium text-[var(--accent)]">Pro</div>
            <div className="text-sm font-semibold tabular-nums text-[var(--ink)] mt-0.5">$29</div>
          </div>
        </div>
      }
    />
  );
}

function SlopClaudeTerracottaTemplate() {
  return (
    <SlopCompareStage
      slop={
        <div className="w-56 p-2.5 rounded-xl bg-[#FAF6F0] text-[#292524] shadow-[0_0_0_1px_rgba(0,0,0,0.08)] space-y-1.5">
          <div className="text-[12px] font-semibold leading-tight">
            Build <span className="italic font-serif font-normal">faster</span> today
          </div>
          <div className="flex items-center justify-between">
            <span className="px-2 py-0.5 rounded bg-[#C96442] text-white text-[9.5px] font-medium">
              Start free
            </span>
            <span className="text-[9.5px] font-mono text-emerald-700 bg-white/80 px-1.5 py-0.5 rounded">
              1,284 ↑12.4%
            </span>
          </div>
        </div>
      }
      crafted={
        <div className="w-56 p-2.5 rounded-xl bg-[#1C2620] text-[#F4F1E9] shadow-[0_0_0_1px_rgba(255,255,255,0.1)] space-y-1.5">
          <div className="text-[14px] font-semibold tracking-[-0.04em] leading-tight">
            North Ridge Trail
          </div>
          <div className="flex items-center justify-between text-[10px] text-[#D1CFC8]">
            <span>June – Sept · 74 km</span>
            <span className="underline underline-offset-2 text-[#F4F1E9]">Dates</span>
          </div>
        </div>
      }
    />
  );
}

function SlopAutonomousBouncingUi() {
  return (
    <SlopCompareStage
      slop={
        <div className="w-56 flex flex-col items-center gap-2">
          <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-blue-500/15 text-blue-600 dark:text-blue-400 text-[9.5px] font-medium">
            <span className="w-1.5 h-1.5 rounded-full bg-blue-500 animate-ping" />
            Live AI magic
          </span>
          <span className="px-3 py-1 rounded-lg bg-[var(--accent)] text-white text-[10.5px] font-medium animate-bounce">
            Try it now!
          </span>
        </div>
      }
      crafted={
        <div className="w-56 flex flex-col items-center gap-2">
          <span className="text-[10.5px] text-[var(--ink-muted)]">
            Calm at rest · responds on hover
          </span>
          <button
            type="button"
            className="px-3.5 py-1.5 rounded-lg bg-[var(--ink)] text-[var(--bg)] text-[11px] font-medium active:scale-[0.97] transition-transform duration-150 ease-[cubic-bezier(0.22,1,0.36,1)] cursor-pointer"
          >
            Start workspace
          </button>
        </div>
      }
    />
  );
}

export const ANTI_PATTERN_DEMOS = {
  'slop-tags-and-pills': SlopTagsAndPills,
  'slop-excessive-italics': SlopExcessiveItalics,
  'slop-instrument-serif': SlopInstrumentSerif,
  'slop-negative-kerning': SlopNegativeKerning,
  'slop-over-detailed-ui': SlopOverDetailedUi,
  'slop-overusing-dividers': SlopOverusingDividers,
  'slop-color-shades-opacities': SlopColorShadesOpacities,
  'slop-containers-with-borders': SlopContainersWithBorders,
  'slop-overly-detailed-diagrams': SlopOverlyDetailedDiagrams,
  'slop-verbose-redundant-text': SlopVerboseRedundantText,
  'slop-code-breadcrumbs': SlopCodeBreadcrumbs,
  'slop-section-numbering': SlopSectionNumbering,
  'slop-eyebrows': SlopEyebrows,
  'slop-dithering': DitheringSlopDemo,
  'slop-ascii-images': SlopAsciiImages,
  'slop-squircles': SlopSquircles,
  'slop-excessive-mono-fonts': SlopExcessiveMonoFonts,
  'slop-all-caps-subtitles': SlopAllCapsSubtitles,
  'slop-gradient-backgrounds': SlopGradientBackgrounds,
  'slop-periods-in-titles': SlopPeriodsInTitles,
  'slop-purple-cyan-glow': SlopPurpleCyanGlow,
  'slop-three-column-icon-grid': SlopThreeColumnIconGrid,
  'slop-low-contrast-glassmorphism': SlopLowContrastGlassmorphism,
  'slop-floating-ambient-orbs': SlopFloatingAmbientOrbs,
  'slop-generic-ai-buzzwords': SlopGenericAiBuzzwords,
  'slop-bento-and-em-dash-overload': SlopBentoAndEmDashOverload,
  'slop-fake-testimonials-and-pricing-glow': SlopFakeTestimonialsAndPricingGlow,
  'slop-claude-terracotta-template': SlopClaudeTerracottaTemplate,
  'slop-autonomous-bouncing-ui': SlopAutonomousBouncingUi,
};
