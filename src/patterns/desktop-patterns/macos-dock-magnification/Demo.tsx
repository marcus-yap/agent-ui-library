import { useRef, useState } from 'react';
import { FileCode2, Folder, Image as ImageIcon, Search, Settings, Terminal } from 'lucide-react';

export function Demo() {
  const icons = [Folder, Search, FileCode2, ImageIcon, Terminal, Settings];
  const [pointerX, setPointerX] = useState<number | null>(null);
  const barRef = useRef<HTMLDivElement | null>(null);

  return (
    <div
      ref={barRef}
      onPointerMove={(e) => {
        const r = barRef.current?.getBoundingClientRect();
        if (r) setPointerX(e.clientX - r.left);
      }}
      onPointerLeave={() => setPointerX(null)}
      className="h-16 px-3 rounded-2xl bg-[var(--surface)] shadow-[0_0_0_1px_var(--ring-strong),0_10px_24px_-12px_rgba(0,0,0,0.2)] flex items-end pb-2.5 gap-2"
    >
      {icons.map((Icon, i) => {
        const center = 12 + i * 38 + 15;
        const dist = pointerX === null ? 999 : Math.abs(pointerX - center);
        const scale = dist < 64 ? 1 + Math.cos((dist / 64) * (Math.PI / 2)) * 0.42 : 1;
        return (
          <div
            key={i}
            style={{
              transform: `scale(${scale})`,
              transformOrigin: 'bottom center',
              transition: pointerX === null ? 'transform 180ms ease-out' : 'transform 60ms linear',
            }}
            className="w-[30px] h-[30px] rounded-lg bg-[var(--surface-subtle)] shadow-[0_0_0_1px_var(--ring)] flex items-center justify-center text-[var(--ink)]"
          >
            <Icon className="w-4 h-4" />
          </div>
        );
      })}
    </div>
  );
}
