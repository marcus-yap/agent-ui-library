import { useState, type CSSProperties } from 'react';
import type { StyleKit, StylePalette } from '../../types/catalog';
import { onColor } from '../../utils/contrast';

interface SceneProps {
  kit: StyleKit;
  palette: StylePalette;
}

const frame = (kit: StyleKit, palette: StylePalette): CSSProperties => ({
  backgroundColor: palette.bg,
  color: palette.ink,
  borderRadius: `${kit.radiusPx ?? 0}px`,
  fontFamily: kit.bodyFontCss,
});

/** The headline is the picture. It moves only while people point at it or focus it. */
export function KineticScene({ kit, palette }: SceneProps) {
  return (
    <div className="group relative h-44 overflow-hidden flex flex-col justify-center gap-0.5" style={frame(kit, palette)}>
      {['OPEN LATE', 'COME IN', 'OPEN LATE'].map((line, i) => (
        <p
          key={i}
          aria-hidden={i > 0}
          className={`text-[54px] leading-[0.95] whitespace-nowrap transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none ${i % 2 ? '-translate-x-24 group-hover:translate-x-0' : '-translate-x-2 group-hover:-translate-x-28'}`}
          style={{ fontFamily: kit.displayFontCss, color: i === 1 ? palette.accent : palette.ink }}
        >
          {line} {line} {line}
        </p>
      ))}
    </div>
  );
}

/** Paper pieces, tape, and one pen over a plain layout. */
export function CollageScene({ kit, palette }: SceneProps) {
  return (
    <div className="relative h-44 overflow-hidden p-4" style={frame(kit, palette)}>
      <div className="absolute right-5 top-4 w-[118px] h-[128px] rotate-[5deg] bg-white shadow-[0_2px_5px_rgba(0,0,0,0.18)] p-2">
        <svg aria-hidden="true" viewBox="0 0 100 92" className="w-full h-[88px]" style={{ backgroundColor: '#F2C14E' }}>
          <path d="M24 74c-3-22 3-39 26-40 24-1 30 17 26 40z" fill="#E4572E" />
          <path d="M22 74h57l-3 9H26z" fill="#2B2A27" />
          <path d="M50 34c-1-8 3-13 10-15" fill="none" stroke="#2F6B3A" strokeWidth="5" strokeLinecap="round" />
        </svg>
        <span className="block mt-1 text-[12px] leading-none" style={{ fontFamily: kit.displayFontCss }}>soup, 12:10</span>
      </div>
      <span aria-hidden="true" className="absolute right-[62px] top-1.5 w-14 h-4 -rotate-3 bg-[#CFE3DB]/90" />
      <p className="max-w-[54%] text-[28px] leading-[1.02]" style={{ fontFamily: kit.displayFontCss }}>Made in our kitchen, with one big pot.</p>
      <svg aria-hidden="true" viewBox="0 0 160 30" className="mt-2 w-[150px] h-[28px]" fill="none" stroke={palette.accent} strokeWidth="3" strokeLinecap="round">
        <path d="M3 12c30-7 62-7 96-3 18 2 32 4 46 5M132 5c5 3 9 6 14 9-6 2-11 5-15 9" />
      </svg>
    </div>
  );
}

/** Five strong colors, stripes, and dots, on a strict grid. */
export function MaximalistScene({ kit, palette }: SceneProps) {
  return (
    <div className="h-44 overflow-hidden grid grid-cols-4 grid-rows-3" style={frame(kit, palette)}>
      <div className="col-span-3 row-span-2 p-4 flex items-end" style={{ backgroundColor: palette.accent, color: onColor(palette.accent) }}>
        <p className="text-[32px] leading-[0.95]" style={{ fontFamily: kit.displayFontCss }}>More is the whole idea</p>
      </div>
      <div style={{ background: 'repeating-linear-gradient(90deg,#FFD400 0 9px,#1F1147 9px 18px)' }} />
      <div style={{ background: 'radial-gradient(circle at center,#FFF 0 5px,transparent 5.5px) 0 0/16px 16px #FF6A13' }} />
      <div style={{ background: 'radial-gradient(circle at center,#1F1147 0 4px,transparent 4.5px) 0 0/14px 14px #7FE0C3' }} />
      <div className="col-span-2 px-3 flex items-center text-[13px] font-bold" style={{ backgroundColor: palette.ink, color: palette.bg }}>Five colors, one grid</div>
      <div style={{ background: 'repeating-linear-gradient(45deg,#1FA2FF 0 8px,#FFF 8px 16px)' }} />
    </div>
  );
}

/** A painted landscape behind one crisp product panel. */
export function ArtLedScene({ kit, palette }: SceneProps) {
  return (
    <div className="relative h-44 overflow-hidden flex items-center justify-center" style={frame(kit, palette)}>
      <svg aria-hidden="true" viewBox="0 0 400 176" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 w-full h-full">
        <rect width="400" height="176" fill="#E9C9A0" />
        <path d="M0 0h400v62C330 48 250 76 170 60 110 48 50 66 0 56z" fill="#D9A67C" />
        <circle cx="312" cy="48" r="19" fill="#F6E7C4" />
        <path d="M0 92c50-26 92-22 138-4 54 21 98-22 150-20 46 2 74 20 112 14v94H0z" fill="#7C8F8A" />
        <path d="M0 118c60-20 118 6 172 2 70-5 126-26 228 2v54H0z" fill="#4F6B5C" />
        <path d="M0 146c80-18 150 8 224 0 66-7 112-2 176 8v22H0z" fill="#2F4A3F" />
      </svg>
      <div className="relative w-[64%] max-w-[250px] p-3 rounded-[10px] bg-white shadow-[0_10px_26px_-10px_rgba(20,30,20,0.55)]">
        <p className="text-[15px] leading-tight" style={{ fontFamily: kit.displayFontCss, color: palette.ink }}>Two alerts, both quiet</p>
        <div className="mt-2 flex items-center justify-between text-[11.5px]" style={{ color: palette.muted }}>
          <span>Checkout, 14:02</span>
          <span className="px-2 py-1 rounded-[6px] font-semibold" style={{ backgroundColor: palette.accent, color: onColor(palette.accent) }}>Close</span>
        </div>
      </div>
    </div>
  );
}

/** Tiles of different sizes. Each one shows a fact and not an icon. */
export function BentoScene({ kit, palette }: SceneProps) {
  const tile = 'rounded-[14px] p-3 overflow-hidden';
  return (
    <div className="h-44 p-2.5 grid grid-cols-4 grid-rows-2 gap-2" style={frame(kit, palette)}>
      <div className={`${tile} col-span-2 row-span-2 flex flex-col justify-between`} style={{ backgroundColor: palette.ink, color: palette.bg }}>
        <div aria-hidden="true" className="flex items-end gap-1 h-14">
          {[38, 62, 48, 84, 70, 100].map((h, i) => <span key={i} className="flex-1 rounded-t-[3px]" style={{ height: `${h}%`, backgroundColor: i === 5 ? palette.accent : 'rgba(255,255,255,0.35)' }} />)}
        </div>
        <p className="text-[17px] leading-tight font-semibold" style={{ fontFamily: kit.displayFontCss }}>Saturday sells the most</p>
      </div>
      <div className={`${tile} col-span-2`} style={{ backgroundColor: palette.surface }}>
        <p className="text-[24px] leading-none font-semibold tabular-nums" style={{ fontFamily: kit.displayFontCss }}>14 hours</p>
        <p className="mt-1 text-[12px]" style={{ color: palette.muted }}>on one charge</p>
      </div>
      <div className={tile} style={{ backgroundColor: palette.accent, color: onColor(palette.accent) }}><p className="text-[13px] font-semibold leading-tight">3 colors</p></div>
      <div className={tile} style={{ backgroundColor: palette.surface }}><p className="text-[13px] font-semibold leading-tight">620 g</p></div>
    </div>
  );
}

/** A box that people turn with a slider, which also works by key and by finger. */
export function TurnScene({ kit, palette }: SceneProps) {
  const [turn, setTurn] = useState(32);
  const face = 'absolute inset-0 flex items-center justify-center rounded-[6px] text-[13px] font-semibold';
  const side = (angle: number, shade: string, label: string) => (
    <span className={face} style={{ transform: `rotateY(${angle}deg) translateZ(38px)`, backgroundColor: shade, color: onColor(shade) }}>{label}</span>
  );
  return (
    <div className="h-44 overflow-hidden p-4 flex flex-col items-center justify-between" style={frame(kit, palette)}>
      <div aria-hidden="true" className="mt-3 [perspective:520px]">
        <div className="relative w-[76px] h-[76px] [transform-style:preserve-3d]" style={{ transform: `rotateX(-16deg) rotateY(${turn}deg)` }}>
          {side(0, palette.accent, 'Front')}
          {side(90, palette.ink, 'Side')}
          {side(180, '#B8C4BE', 'Back')}
          {side(270, '#F3B23C', 'Side')}
          <span className={face} style={{ transform: 'rotateX(90deg) translateZ(38px)', backgroundColor: palette.surface }} />
        </div>
      </div>
      <label className="w-full max-w-[240px] flex items-center gap-3 text-[13px] font-medium">
        Turn
        <input type="range" min={0} max={360} value={turn} onChange={(e) => setTurn(Number(e.target.value))} className="flex-1 h-6 cursor-pointer" style={{ accentColor: palette.accent }} />
      </label>
    </div>
  );
}

const MUG = ['..XXXXXXX...', '..XOOOOOX...', '..XOOOOOXXX.', '..XOOOOOX.X.', '..XOOOOOX.X.', '..XOOOOOXXX.', '..XOOOOOX...', '..XXXXXXX...'];

/** One drawing on a visible pixel grid. All sizes are a whole number of pixels. */
export function PixelScene({ kit, palette }: SceneProps) {
  return (
    <div className="h-44 overflow-hidden p-4 flex items-center gap-5" style={frame(kit, palette)}>
      <svg aria-hidden="true" viewBox="0 0 12 11" shapeRendering="crispEdges" className="w-[132px] h-[121px] shrink-0">
        <path d="M4 0h1v1H4zM6 0h1v1H6zM5 1h1v1H5zM7 1h1v1H7z" fill={palette.muted} />
        {MUG.flatMap((row, y) => [...row].map((c, x) => (c === '.' ? null : <rect key={`${x}-${y}`} x={x} y={y + 2.5} width="1.02" height="1.02" fill={c === 'X' ? palette.ink : (x + y) % 2 ? palette.accent : palette.surface} />)))}
      </svg>
      <div className="min-w-0">
        <p className="text-[24px] leading-none" style={{ fontFamily: kit.displayFontCss }}>Tea is ready</p>
        <p className="mt-2 text-[13px]" style={{ color: palette.muted }}>Cup 2 of 3</p>
        <span className="inline-block mt-3 px-3 py-1.5 text-[17px] leading-none" style={{ fontFamily: kit.displayFontCss, backgroundColor: palette.accent, color: onColor(palette.accent) }}>[ Pour ]</span>
      </div>
    </div>
  );
}
