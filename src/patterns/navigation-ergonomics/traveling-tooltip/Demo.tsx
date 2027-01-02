import { useEffect, useRef, useState } from 'react';
import { Bold, Italic, Link2, Underline } from 'lucide-react';
import { releaseTouch } from '../../touch';

export function Demo() {
  const items = [
    { label: 'Bold', Icon: Bold },
    { label: 'Italic', Icon: Italic },
    { label: 'Underline', Icon: Underline },
    { label: 'Link', Icon: Link2 },
  ];
  const [hovered, setHovered] = useState<number | null>(null);
  const [warm, setWarm] = useState(false);
  const delayRef = useRef<number | null>(null);
  const coolRef = useRef<number | null>(null);
  const btnWidth = 40;
  useEffect(
    () => () => {
      if (delayRef.current !== null) clearTimeout(delayRef.current);
      if (coolRef.current !== null) clearTimeout(coolRef.current);
    },
    [],
  );

  const enter = (i: number) => {
    if (coolRef.current !== null) clearTimeout(coolRef.current);
    if (delayRef.current !== null) clearTimeout(delayRef.current);
    if (warm) {
      setHovered(i);
    } else {
      delayRef.current = window.setTimeout(() => {
        setWarm(true);
        setHovered(i);
      }, 300);
    }
  };

  const leaveGroup = () => {
    if (delayRef.current !== null) clearTimeout(delayRef.current);
    setHovered(null);
    coolRef.current = window.setTimeout(() => setWarm(false), 500);
  };

  return (
    <div className="flex flex-col items-center gap-1.5">
      <div className="relative pt-8">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-0 left-0 px-2 py-0.5 rounded-md bg-zinc-900 dark:bg-zinc-100 text-white dark:text-zinc-900 text-[10px] font-medium whitespace-nowrap transition-[opacity,transform] duration-200 ease-out"
          style={{
            opacity: hovered !== null ? 1 : 0,
            transform: `translateX(${((hovered ?? 0) * btnWidth) + btnWidth / 2}px) translateX(-50%)`,
          }}
        >
          {hovered !== null ? items[hovered].label : ''}
        </div>
        <div
          onPointerDown={releaseTouch}
          onPointerLeave={leaveGroup}
          className="touch-none select-none inline-flex rounded-xl bg-[var(--surface)] shadow-[0_0_0_1px_var(--ring-strong)] p-1"
        >
          {items.map(({ label, Icon }, i) => (
            <button
              key={label}
              type="button"
              aria-label={label}
              onPointerEnter={() => enter(i)}
              onFocus={() => enter(i)}
              className="w-10 h-8 rounded-lg hover:bg-[var(--surface-subtle)] flex items-center justify-center text-[var(--ink)] cursor-pointer"
            >
              <Icon className="w-4 h-4" />
            </button>
          ))}
        </div>
      </div>
      <span className="text-[10.5px] text-[var(--ink-subtle)]">
        {warm ? 'Warm: 0ms glide between siblings' : 'Cold: 300ms delay · 500ms warm window'}
      </span>
    </div>
  );
}
