import { useState } from 'react';
import { useLater } from '../../useLater';

export function Demo() {
  const later = useLater();
  const [shown, setShown] = useState(true);
  const [mode, setMode] = useState<'headline' | 'list'>('headline');
  const words = 'Small motion details make software feel calm and direct'.split(' ');
  const items = ['Copy', 'Share', 'Save', 'Edit'];

  const replay = () => {
    setShown(false);
    later(() => setShown(true), 120);
  };

  return (
    <div className="w-60 flex flex-col items-center gap-3 text-center">
      <div className="inline-flex rounded-full p-0.5 bg-[var(--surface)] shadow-[0_0_0_1px_var(--ring)] text-[10.5px] font-medium">
        <button
          type="button"
          onClick={() => { setMode('headline'); replay(); }}
          className={`px-2.5 py-0.5 rounded-full cursor-pointer ${mode === 'headline' ? 'bg-[var(--ink)] text-[var(--bg)]' : 'text-[var(--ink-muted)]'}`}
        >
          Headline
        </button>
        <button
          type="button"
          onClick={() => { setMode('list'); replay(); }}
          className={`px-2.5 py-0.5 rounded-full cursor-pointer ${mode === 'list' ? 'bg-[var(--ink)] text-[var(--bg)]' : 'text-[var(--ink-muted)]'}`}
        >
          List
        </button>
      </div>
      {mode === 'headline' ? (
        <p className="text-sm font-medium leading-snug text-[var(--ink)] min-h-[38px]">
          {words.map((word, i) => (
            <span
              key={`${word}-${i}`}
              className="inline-block mr-1"
              style={{
                opacity: shown ? 1 : 0,
                transform: shown ? 'translateY(0)' : 'translateY(6px)',
                filter: shown ? 'blur(0px)' : 'blur(4px)',
                transition: shown
                  ? `opacity 320ms ease-out ${Math.min(i * 45, 300)}ms, transform 320ms cubic-bezier(0.22,1,0.36,1) ${Math.min(i * 45, 300)}ms, filter 320ms ease-out ${Math.min(i * 45, 300)}ms`
                  : 'none',
              }}
            >
              {word}
            </span>
          ))}
        </p>
      ) : (
        <div className="flex gap-2 min-h-[38px] items-center">
          {items.map((item, i) => (
            <div
              key={item}
              className="px-2.5 py-1.5 rounded-lg bg-[var(--surface)] shadow-[0_0_0_1px_var(--ring-strong)] text-xs font-medium text-[var(--ink)]"
              style={{
                opacity: shown ? 1 : 0,
                transform: shown ? 'translateY(0) scale(1)' : 'translateY(10px) scale(0.9)',
                transition: shown
                  ? `opacity 220ms ease-out ${Math.min(i * 45, 300)}ms, transform 240ms cubic-bezier(0.22, 1, 0.36, 1) ${Math.min(i * 45, 300)}ms`
                  : 'none',
              }}
            >
              {item}
            </div>
          ))}
        </div>
      )}
      <button
        type="button"
        onClick={replay}
        className="px-3 py-1 rounded-full text-xs font-medium bg-[var(--surface)] shadow-[0_0_0_1px_var(--ring-strong)] text-[var(--ink)] active:scale-95 transition cursor-pointer"
      >
        Replay stagger
      </button>
    </div>
  );
}
