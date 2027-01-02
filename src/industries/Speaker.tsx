import { useState } from 'react';
import type { CSSProperties } from 'react';
import { moveWithArrows } from '../utils/moveWithArrows';
import { H, MainButton, Top } from './ui';

/** Each color changes the whole page. Text stays at 4.5:1 or more on each one. */
const COLORS = [
  { name: 'Moss', bg: '#D3DBCD', body: '#4A6350', edge: '#2F4A33' },
  { name: 'Clay', bg: '#EBD3C6', body: '#A65A3F', edge: '#7A3B26' },
  { name: 'Slate', bg: '#D2D9E0', body: '#4B5B6C', edge: '#2E3B49' },
];

export default function Speaker() {
  const [size, setSize] = useState(18);
  const [color, setColor] = useState(0);
  const c = COLORS[color];
  const volume = Math.min(100, Math.round(18 + size * 1.7));
  const hours = Math.max(5, Math.round(23 - size * 0.36));
  const two = size > 38;
  const advice = two ? 'Get two. One will sound thin at the far wall.' : size < 12 ? 'Your neighbors will not hear it.' : 'One is enough. Put it near a corner.';

  return (
    <div className="h-full p-5 flex flex-col transition-colors duration-300" style={{ backgroundColor: c.bg, '--t-accent': c.edge } as CSSProperties}>
      <Top name="Murmur One">$189, arrives Thursday</Top>
      <div className="relative flex-1 min-h-0 flex items-center justify-center overflow-hidden">
        <svg viewBox="0 0 320 200" role="img" aria-label={two ? 'Two speakers' : `${c.name} speaker`} className="h-full w-full">
          {[1, 2, 3, 4].map((ring) => (
            <circle key={ring} cx="160" cy="100" r="44" fill="none" stroke={c.edge} strokeWidth="1.5" vectorEffect="non-scaling-stroke" opacity={0.42 - ring * 0.08} style={{ transformOrigin: '160px 100px', transform: `scale(${1 + (ring * (5 + size * 0.75)) / 44})` }} className="transition-transform duration-[400ms] ease-out motion-reduce:transition-none" />
          ))}
          {(two ? [118, 202] : [160]).map((x) => (
            <g key={x}>
              <rect x={x - 36} y="52" width="72" height="98" rx="22" fill={c.body} />
              <path d={`M${x + 14} 52h0a22 22 0 0 1 22 22v54a22 22 0 0 1-22 22z`} fill={c.edge} opacity=".45" />
              {Array.from({ length: 7 }, (_, row) => Array.from({ length: 6 }, (_, col) => <circle key={`${row}-${col}`} cx={x - 23 + col * 9} cy={70 + row * 9} r="1.9" fill={c.edge} opacity=".75" />))}
              <circle cx={x} cy="138" r="2.4" fill={c.bg} />
            </g>
          ))}
        </svg>
      </div>
      <h3 className={`${H} text-[28px] @lg:text-[38px] leading-[1.05] tracking-[-0.03em]`}>How big is your room?</h3>
      <label className="mt-2 block text-[13px]">
        <span className="sr-only">Room size</span>
        <input type="range" min={6} max={50} value={size} onChange={(e) => setSize(Number(e.target.value))} aria-valuetext={`${size} square meters`} className="w-full cursor-pointer" style={{ accentColor: c.edge }} />
      </label>
      <p className="mt-1 text-[14px] leading-snug tabular-nums min-h-[40px]" aria-live="polite">
        {size} square meters: volume at {volume}%, {hours} hours on a charge. {advice}
      </p>
      <div className="mt-3 flex items-center justify-between gap-3">
        <div role="radiogroup" aria-label="Color" onKeyDown={moveWithArrows} className="flex gap-2">
          {COLORS.map((option, i) => (
            <button key={option.name} type="button" role="radio" aria-checked={color === i} tabIndex={color === i ? 0 : -1} aria-label={option.name} onClick={() => setColor(i)} className="w-8 h-8 rounded-[10px] cursor-pointer" style={{ backgroundColor: option.body, boxShadow: color === i ? `0 0 0 2px ${c.bg}, 0 0 0 4px ${option.edge}` : undefined }} />
          ))}
        </div>
        <MainButton done="In your bag" about={`${color} ${two}`} className="rounded-full"><span>Buy {two ? 'two' : 'one'}, ${two ? 349 : 189}</span></MainButton>
      </div>
    </div>
  );
}
