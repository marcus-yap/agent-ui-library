import type { ReactNode } from 'react';
import type { StyleKit, StylePalette } from '../../types/catalog';
import { onColor, readableOn } from '../../utils/contrast';
import { ArtLedScene, BentoScene, CollageScene, KineticScene, MaximalistScene, PixelScene, TurnScene } from './TrendScenes';

interface SceneProps {
  kit: StyleKit;
  palette: StylePalette;
  /** Light/dark switch, for kits that have a dark palette. */
  darkToggle: ReactNode;
}

function BrutalistScene({ kit, palette }: SceneProps) {
  return (
    <div
      className="h-44 p-4 flex flex-col justify-between"
      style={{
        backgroundColor: palette.bg,
        color: palette.ink,
        border: '2px solid #111111',
        borderRadius: '2px',
        boxShadow: '5px 5px 0 #111111',
        fontFamily: kit.bodyFontCss,
      }}
    >
      <div className="flex items-center justify-between gap-2">
        <span className="px-2 py-0.5 text-[10px] font-bold bg-[#FFE600] text-[#111111] border-2 border-[#111111]">
          ISSUE 04
        </span>
        <span className="text-[10px] font-bold">ZINE / 2026</span>
      </div>
      <div className="text-[22px] font-bold leading-[0.98] tracking-[-0.03em]" style={{ fontFamily: kit.displayFontCss }}>
        LOUD PRINT.<br />ZERO SUBTLE.
      </div>
      <div className="flex items-center gap-2">
        <span
          className="px-3 py-1 text-[10.5px] font-bold border-2 border-[#111111]"
          style={{ backgroundColor: palette.accent, color: onColor(palette.accent), boxShadow: '2px 2px 0 #111111' }}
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

function ClayScene({ kit, palette }: SceneProps) {
  return (
    <div
      className="h-44 p-4 flex flex-col justify-between"
      style={{
        backgroundColor: palette.bg,
        color: palette.ink,
        borderRadius: '24px',
        boxShadow: 'inset 0 0 0 1px rgba(43,36,32,0.08), 0 10px 24px -14px rgba(43,36,32,0.2)',
        fontFamily: kit.bodyFontCss,
      }}
    >
      <div className="flex items-center justify-between">
        <span className="px-2.5 py-1 rounded-full text-[10px] font-bold bg-[#1CA39A]/15 text-[#0f5f59]">
          Streak · 12 days
        </span>
        <span className="w-6 h-6 rounded-full bg-[#FF6B4A]/20 flex items-center justify-center text-[11px]">★</span>
      </div>
      <div className="p-3 rounded-[18px] bg-white shadow-[0_6px_0_rgba(43,36,32,0.08)] flex items-center justify-between gap-2">
        <div>
          <div className="text-[14px] font-bold leading-tight" style={{ fontFamily: kit.displayFontCss }}>Daily Practice</div>
          <div className="text-[10px] opacity-65 mt-0.5">3 quick rounds left</div>
        </div>
        <span
          className="px-3 py-1.5 rounded-[14px] text-[11px] font-bold"
          style={{ backgroundColor: palette.accent, color: onColor(palette.accent), boxShadow: '0 4px 0 #d94b2d' }}
        >
          Start
        </span>
      </div>
    </div>
  );
}

function MaisonScene({ kit, palette, darkToggle }: SceneProps) {
  const accentText = readableOn(palette.accent, palette.bg);
  return (
    <div
      className="h-44 p-5 flex flex-col justify-between"
      style={{
        backgroundColor: palette.bg,
        color: palette.ink,
        borderRadius: '0px',
        boxShadow: `inset 0 0 0 1px ${palette.border}`,
        fontFamily: kit.bodyFontCss,
      }}
    >
      <div className="flex items-center justify-between text-[9px] tracking-[0.22em] uppercase">
        <span className="opacity-70">Collection VIII</span>
        {darkToggle ?? <span className="opacity-70">Paris</span>}
      </div>
      <div className="text-center space-y-1">
        <div className="text-[24px] font-medium tracking-[0.06em] uppercase leading-none" style={{ fontFamily: kit.displayFontCss }}>
          Maison Sol
        </div>
        <div className="text-[10px] tracking-[0.16em] uppercase" style={{ color: accentText }}>
          Autumn / Winter
        </div>
      </div>
      <div className="flex items-center justify-between pt-2" style={{ borderTop: `1px solid ${palette.border}` }}>
        <span className="text-[9.5px] tracking-[0.12em] uppercase opacity-70">0px Geometry</span>
        <span className="text-[9.5px] tracking-[0.14em] uppercase" style={{ color: accentText }}>Explore →</span>
      </div>
    </div>
  );
}

function TerminalScene({ kit, palette }: SceneProps) {
  const accentText = readableOn(palette.accent, palette.bg);
  return (
    <div
      className="relative h-44 p-4 flex flex-col justify-between overflow-hidden"
      style={{
        backgroundColor: palette.bg,
        color: palette.ink,
        borderRadius: '4px',
        boxShadow: `inset 0 0 0 1px ${palette.border}`,
        fontFamily: kit.bodyFontCss,
      }}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.06]"
        style={{ backgroundImage: 'repeating-linear-gradient(0deg, #FFB000 0px, #FFB000 1px, transparent 1px, transparent 3px)' }}
      />
      <div className="relative flex justify-between text-[10px]" style={{ color: accentText }}>
        <span>[SYS:ONLINE]</span>
        <span>tty0 · 9600bps</span>
      </div>
      <div className="relative space-y-1 text-[11px] leading-snug">
        <div><span style={{ color: accentText }}>&gt;</span> mount --tokens --amber</div>
        <div className="opacity-75">OK: all kits loaded in 4ms</div>
        <div><span style={{ color: accentText }}>&gt;</span> status _</div>
      </div>
      <div className="relative text-[9.5px] flex justify-between opacity-75">
        <span>MEM 64KB FREE</span>
        <span style={{ color: accentText }}>READY</span>
      </div>
    </div>
  );
}

function GlassScene({ kit, palette }: SceneProps) {
  return (
    <div
      className="relative h-44 p-4 flex flex-col justify-between overflow-hidden"
      style={{
        borderRadius: '20px',
        background: 'radial-gradient(circle at 20% 20%, #3b4b7a 0%, #172038 55%, #0d121f 100%)',
        color: palette.ink,
        fontFamily: kit.bodyFontCss,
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
          <div className="text-[14px] font-semibold leading-tight" style={{ fontFamily: kit.displayFontCss }}>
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

function JournalScene({ kit, palette, darkToggle }: SceneProps) {
  const isPress = kit.previewKind === 'editorial-press';
  const accentText = readableOn(palette.accent, palette.bg);
  return (
    <div
      className="h-44 p-4 flex flex-col justify-between"
      style={{
        backgroundColor: palette.bg,
        color: palette.ink,
        borderRadius: `${kit.radiusPx ?? 8}px`,
        boxShadow: `inset 0 0 0 1px ${palette.border}`,
        fontFamily: kit.bodyFontCss,
      }}
    >
      <div className="flex items-center justify-between pb-2 text-[9.5px]" style={{ borderBottom: `1px solid ${palette.border}`, color: palette.muted }}>
        <span>{isPress ? 'QUARTERLY REVIEW' : 'Studio Journal'}</span>
        {darkToggle ?? <span style={{ color: accentText }}>{isPress ? 'Vol. 12' : 'No. 04'}</span>}
      </div>
      <div className="space-y-1.5">
        <div className="text-[20px] font-semibold leading-[1.1] tracking-[-0.02em]" style={{ fontFamily: kit.displayFontCss }}>
          {isPress ? 'Essays on durable software.' : 'Quiet spaces, warm light.'}
        </div>
        <p className="text-[10px] leading-relaxed max-w-[34ch]" style={{ color: palette.muted }}>
          {isPress ? 'Unhurried serif rhythm framed by crisp hairline rules.' : 'Double whitespace and low-contrast natural stone.'}
        </p>
      </div>
      <span className="text-[10px] font-medium" style={{ color: accentText }}>Read chapter →</span>
    </div>
  );
}

function SwissScene({ kit, palette }: SceneProps) {
  const accentText = readableOn(palette.accent, palette.bg);
  return (
    <div
      className="h-44 p-4 flex flex-col justify-between"
      style={{
        backgroundColor: palette.bg,
        color: palette.ink,
        borderRadius: `${kit.radiusPx ?? 4}px`,
        boxShadow: `inset 0 0 0 1px ${palette.border}`,
        fontFamily: kit.bodyFontCss,
      }}
    >
      <div className="grid grid-cols-3 text-[9px] font-mono pb-1.5" style={{ borderBottom: `1px solid ${palette.border}` }}>
        <span>REF 04-B</span>
        <span className="text-center">GRID 4PX</span>
        <span className="text-right font-semibold" style={{ color: accentText }}>ACTIVE</span>
      </div>
      <div className="flex items-end justify-between gap-2">
        <div className="text-[19px] font-semibold leading-none tracking-[-0.03em]" style={{ fontFamily: kit.displayFontCss }}>
          Form follows grid.
        </div>
        <span className="w-7 h-7 shrink-0" style={{ backgroundColor: palette.accent, borderRadius: '9999px' }} />
      </div>
      <div className="grid grid-cols-3 gap-2 pt-2 text-[9px] font-mono tabular-nums" style={{ borderTop: `1px solid ${palette.border}` }}>
        <div><div style={{ color: palette.muted }}>TOL</div><div>±0.2mm</div></div>
        <div><div style={{ color: palette.muted }}>WT</div><div>412g</div></div>
        <div><div style={{ color: palette.muted }}>TEMP</div><div>21°C</div></div>
      </div>
    </div>
  );
}

/** Used by every kit without a scene of its own. */
function ProductScene({ kit, palette, darkToggle }: SceneProps) {
  return (
    <div
      className="h-44 p-4 flex flex-col justify-between transition-colors duration-200"
      style={{
        backgroundColor: palette.bg,
        color: palette.ink,
        borderRadius: `${kit.radiusPx ?? 14}px`,
        boxShadow: `inset 0 0 0 1px ${palette.border}`,
        fontFamily: kit.bodyFontCss,
      }}
    >
      <div className="flex items-center justify-between pb-2 text-[10.5px]" style={{ borderBottom: `1px solid ${palette.border}` }}>
        <span className="font-semibold tracking-tight">{kit.name}</span>
        <div className="flex items-center gap-2">
          {darkToggle}
          <span className="w-2 h-2 rounded-full" style={{ backgroundColor: palette.accent }} />
        </div>
      </div>
      <div className="grid grid-cols-12 gap-3 items-center">
        <div className="col-span-7 space-y-1.5">
          <div className="text-[15px] font-semibold tracking-[-0.025em] leading-tight" style={{ fontFamily: kit.displayFontCss }}>
            {kit.vibe}
          </div>
          <div className="flex items-center gap-1.5 pt-1">
            <span
              className="px-2.5 py-1 text-[10px] font-semibold"
              style={{
                borderRadius: kit.previewKind === 'linear-dark' ? '6px' : '9999px',
                backgroundColor: palette.accent,
                color: onColor(palette.accent),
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
            LATENCY
          </span>
          <span className="text-[15px] font-semibold font-mono tabular-nums leading-none">
            14ms
          </span>
        </div>
      </div>
    </div>
  );
}

const SCENES: Partial<Record<NonNullable<StyleKit['previewKind']>, (props: SceneProps) => ReactNode>> = {
  brutalist: BrutalistScene,
  clay3d: ClayScene,
  maison: MaisonScene,
  'crt-terminal': TerminalScene,
  'spatial-glass': GlassScene,
  'editorial-press': JournalScene,
  'japandi-stone': JournalScene,
  'swiss-braun': SwissScene,
  'kinetic-type': KineticScene,
  collage: CollageScene,
  maximalist: MaximalistScene,
  'art-led': ArtLedScene,
  bento: BentoScene,
  'turntable-3d': TurnScene,
  'pixel-art': PixelScene,
};

interface KitSceneProps {
  kit: StyleKit;
  palette: StylePalette;
  darkVariant: boolean;
  onToggleDark: () => void;
}

/** Small interface drawn in the kit's own colors, type, and shapes. */
export function KitScene({ kit, palette, darkVariant, onToggleDark }: KitSceneProps) {
  const Scene = (kit.previewKind && SCENES[kit.previewKind]) ?? ProductScene;
  const darkToggle = kit.dark ? (
    <button
      type="button"
      onClick={onToggleDark}
      className="px-2 py-0.5 rounded-full text-[9.5px] font-medium cursor-pointer shrink-0"
      style={{ backgroundColor: palette.surface, color: palette.muted, border: `1px solid ${palette.border}` }}
    >
      {darkVariant ? 'Light' : 'Dark'}
    </button>
  ) : null;

  return <Scene kit={kit} palette={palette} darkToggle={darkToggle} />;
}
