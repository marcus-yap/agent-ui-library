import { useState } from 'react';
import { DemoModeToggle } from '../../DemoModeToggle';
import { releaseTouch } from '../../touch';

const ACCORDION_STRIPS = [
  {
    id: 'studio',
    index: '01',
    title: 'Studio',
    subtitle: 'North light',
    bg: 'linear-gradient(155deg, #1f2937 0%, #374151 48%, #9ca3af 100%)',
  },
  {
    id: 'atlas',
    index: '02',
    title: 'Atlas',
    subtitle: 'Marine depth',
    bg: 'linear-gradient(155deg, #0c4a6e 0%, #0284c7 52%, #7dd3fc 100%)',
  },
  {
    id: 'monolith',
    index: '03',
    title: 'Monolith',
    subtitle: 'Warm stone',
    bg: 'linear-gradient(155deg, #292524 0%, #78716c 54%, #d6d3d1 100%)',
  },
  {
    id: 'solstice',
    index: '04',
    title: 'Solstice',
    subtitle: 'Dusk amber',
    bg: 'linear-gradient(155deg, #7c2d12 0%, #c2410c 50%, #fdba74 100%)',
  },
] as const;

export function Demo() {
  const [crafted, setCrafted] = useState(true);
  const [activeId, setActiveId] = useState<string>('atlas');

  return (
    <div className="flex flex-col items-center gap-2">
      <DemoModeToggle
        crafted={crafted}
        onChange={setCrafted}
        craftedLabel="Fluid flex"
        naiveLabel="Snap"
      />
      <div onPointerDown={releaseTouch} className="touch-pan-y select-none w-60 h-[108px] flex gap-1.5" role="group" aria-label="Editorial image strips">
        {ACCORDION_STRIPS.map((strip) => {
          const isActive = strip.id === activeId;
          return (
            <button
              key={strip.id}
              type="button"
              aria-expanded={isActive}
              onPointerEnter={() => setActiveId(strip.id)}
              onFocus={() => setActiveId(strip.id)}
              onClick={() => setActiveId(strip.id)}
              style={{
                background: strip.bg,
                flexGrow: isActive ? 3.4 : 0.85,
              }}
              className={`relative h-full min-w-[28px] basis-0 rounded-[10px] overflow-hidden text-left shadow-[0_0_0_1px_rgba(255,255,255,0.14)] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)] ${
                crafted
                  ? 'transition-[flex-grow] duration-[360ms] ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none'
                  : 'transition-none'
              }`}
            >
              <div
                aria-hidden="true"
                className="absolute inset-x-0 bottom-0 h-14 pointer-events-none"
                style={{
                  background:
                    'linear-gradient(to top, rgba(0,0,0,0.72), rgba(0,0,0,0.2) 55%, transparent)',
                }}
              />
              <span
                className={`absolute top-2 left-2 font-mono text-[9.5px] font-medium text-white/80 tabular-nums ${
                  crafted ? 'transition-opacity duration-200 motion-reduce:transition-none' : ''
                } ${isActive ? 'opacity-90' : 'opacity-100'}`}
              >
                {strip.index}
              </span>
              <div
                className={`absolute inset-x-2 bottom-2 pointer-events-none ${
                  crafted ? 'transition-[opacity,transform] duration-200 motion-reduce:transition-none' : ''
                } ${isActive ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-1'}`}
              >
                <div className="text-[11px] font-semibold text-white leading-tight truncate">
                  {strip.title}
                </div>
                <div className="text-[9.5px] text-white/75 leading-tight truncate">
                  {strip.subtitle}
                </div>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
