import { useRef, useState } from 'react';
import { useLater } from '../../useLater';

export function Demo() {
  const later = useLater();
  const [ripples, setRipples] = useState<{ id: number; x: number; y: number }[]>([]);
  const idRef = useRef(0);

  const spawn = (e: React.PointerEvent<HTMLButtonElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    const id = ++idRef.current;
    setRipples((prev) => [...prev.slice(-3), { id, x: e.clientX - r.left, y: e.clientY - r.top }]);
    later(() => {
      setRipples((prev) => prev.filter((item) => item.id !== id));
    }, 520);
  };

  return (
    <button
      type="button"
      onPointerDown={spawn}
      className="relative w-52 h-20 rounded-2xl bg-[var(--surface)] shadow-[0_0_0_1px_var(--ring-strong)] overflow-hidden text-xs font-medium text-[var(--ink)] cursor-pointer select-none"
    >
      <span className="relative z-10">Tap anywhere on surface</span>
      {ripples.map((rp) => (
        <span
          key={rp.id}
          aria-hidden="true"
          className="demo-ripple pointer-events-none absolute w-14 h-14 rounded-full bg-[var(--accent)]/40"
          style={{ left: rp.x, top: rp.y }}
        />
      ))}
    </button>
  );
}
