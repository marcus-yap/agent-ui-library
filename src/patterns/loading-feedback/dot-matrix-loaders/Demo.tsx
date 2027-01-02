import { useState } from 'react';

const DOT_PATTERNS: Record<string, number[]> = {
  wave: [0, 80, 160, 240, 80, 160, 240, 320, 160, 240, 320, 400, 240, 320, 400, 480],
  pulse: [240, 160, 160, 240, 160, 0, 0, 160, 160, 0, 0, 160, 240, 160, 160, 240],
  spiral: [0, 60, 120, 180, 660, 720, 780, 240, 600, 900, 840, 300, 540, 480, 420, 360],
  corners: [0, 280, 280, 0, 280, 560, 560, 280, 280, 560, 560, 280, 0, 280, 280, 0],
  orbit: [0, 70, 140, 210, 770, 420, 490, 280, 700, 630, 560, 350, 630, 560, 490, 420],
  scan: [0, 110, 220, 330, 0, 110, 220, 330, 0, 110, 220, 330, 0, 110, 220, 330],
};

export function Demo() {
  const names = Object.keys(DOT_PATTERNS);
  const [selected, setSelected] = useState('wave');
  const [tempo, setTempo] = useState<'calm' | 'snappy'>('calm');
  const delays = DOT_PATTERNS[selected];
  const duration = tempo === 'snappy' ? '0.72s' : '1.25s';
  const delayScale = tempo === 'snappy' ? 0.62 : 1;

  return (
    <div className="flex flex-col items-center gap-2.5">
      <div className="flex items-center gap-3">
        <div className="grid grid-cols-4 gap-1.5 p-2.5 rounded-xl bg-zinc-900 dark:bg-zinc-950 shadow-[0_0_0_1px_var(--ring)]" role="status" aria-label={`${selected} loader`}>
          {delays.map((d, i) => (
            <span
              key={`${selected}-${tempo}-${i}`}
              className="demo-dot-pulse w-2 h-2 rounded-[2px] bg-white"
              style={{
                animation: `ui-dot-pulse ${duration} ease-in-out ${Math.round(d * delayScale)}ms infinite`,
              }}
            />
          ))}
        </div>
        <div className="inline-flex flex-col rounded-xl p-0.5 bg-[var(--surface)] shadow-[0_0_0_1px_var(--ring)] text-[10px] font-medium">
          <button
            type="button"
            aria-pressed={tempo === 'calm'}
            onClick={() => setTempo('calm')}
            className={`min-h-6 pointer-coarse:min-h-8 px-2 py-1 rounded-lg cursor-pointer ${
              tempo === 'calm' ? 'bg-[var(--ink)] text-[var(--bg)]' : 'text-[var(--ink-muted)] hover:text-[var(--ink)]'
            }`}
          >
            Calm
          </button>
          <button
            type="button"
            aria-pressed={tempo === 'snappy'}
            onClick={() => setTempo('snappy')}
            className={`min-h-6 pointer-coarse:min-h-8 px-2 py-1 rounded-lg cursor-pointer ${
              tempo === 'snappy' ? 'bg-[var(--ink)] text-[var(--bg)]' : 'text-[var(--ink-muted)] hover:text-[var(--ink)]'
            }`}
          >
            Snappy
          </button>
        </div>
      </div>
      <div className="flex flex-wrap justify-center gap-1 max-w-[244px]">
        {names.map((name) => (
          <button
            key={name}
            type="button"
            aria-pressed={selected === name}
            onClick={() => setSelected(name)}
            className={`min-h-6 pointer-coarse:min-h-8 px-2 rounded-full text-[10.5px] font-medium capitalize transition cursor-pointer ${
              selected === name
                ? 'bg-[var(--ink)] text-[var(--bg)]'
                : 'text-[var(--ink-muted)] hover:text-[var(--ink)] bg-[var(--surface)] shadow-[0_0_0_1px_var(--ring)]'
            }`}
          >
            {name}
          </button>
        ))}
      </div>
    </div>
  );
}
