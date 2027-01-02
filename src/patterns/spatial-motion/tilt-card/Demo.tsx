import { useState } from 'react';

export function Demo() {
  const [rot, setRot] = useState({ rx: 0, ry: 0, gx: 50, gy: 50, active: false });

  const onMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width;
    const py = (e.clientY - r.top) / r.height;
    setRot({
      rx: (0.5 - py) * 18,
      ry: (px - 0.5) * 18,
      gx: px * 100,
      gy: py * 100,
      active: true,
    });
  };

  return (
    <div
      onPointerDown={onMove}
      onPointerMove={onMove}
      onPointerLeave={() => setRot({ rx: 0, ry: 0, gx: 50, gy: 50, active: false })}
      className="touch-pan-y select-none relative w-44 h-24 rounded-xl bg-gradient-to-br from-zinc-900 to-zinc-800 text-white p-3.5 flex flex-col justify-between overflow-hidden shadow-lg cursor-pointer"
      style={{
        transform: `perspective(650px) rotateX(${rot.rx}deg) rotateY(${rot.ry}deg)`,
        transition: rot.active ? 'transform 80ms ease-out' : 'transform 340ms ease-out',
      }}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-opacity duration-200"
        style={{
          opacity: rot.active ? 1 : 0,
          background: `radial-gradient(120px circle at ${rot.gx}% ${rot.gy}%, rgba(255,255,255,0.2), transparent 65%)`,
        }}
      />
      <span className="text-[10px] text-zinc-400">Member pass</span>
      <span className="text-sm font-semibold">Craft Library</span>
    </div>
  );
}
