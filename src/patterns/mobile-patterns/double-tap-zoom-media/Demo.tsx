import { useState } from 'react';

export function Demo() {
  const [zoomed, setZoomed] = useState(false);
  const [origin, setOrigin] = useState({ x: 50, y: 50 });

  const handleDouble = (e: React.MouseEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    setOrigin({
      x: ((e.clientX - r.left) / r.width) * 100,
      y: ((e.clientY - r.top) / r.height) * 100,
    });
    setZoomed((z) => !z);
  };

  return (
    <div
      onDoubleClick={handleDouble}
      className="relative w-52 h-28 rounded-xl overflow-hidden shadow-[0_0_0_1px_var(--ring-strong)] cursor-zoom-in select-none"
    >
      <div
        className="w-full h-full transition-transform duration-280 ease-out relative"
        style={{
          transformOrigin: `${origin.x}% ${origin.y}%`,
          transform: zoomed ? 'scale(2)' : 'scale(1)',
          background: 'linear-gradient(135deg, #0f172a 0%, #2563eb 50%, #f59e0b 100%)',
        }}
      >
        <div className="absolute top-3 left-4 w-5 h-5 rounded-full bg-amber-200/90" />
        <div className="absolute bottom-3 right-4 text-[10px] font-medium text-white">
          {zoomed ? '2× zoomed' : 'Double-click spot'}
        </div>
      </div>
    </div>
  );
}
