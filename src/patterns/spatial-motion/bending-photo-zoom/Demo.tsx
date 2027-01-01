import { useState } from 'react';

export function Demo() {
  const [zoomed, setZoomed] = useState(false);
  return (
    <button
      type="button"
      onClick={() => setZoomed((z) => !z)}
      aria-pressed={zoomed}
      className="cursor-pointer"
    >
      <div
        className="w-36 h-24 rounded-xl overflow-hidden shadow-lg transition-transform duration-350"
        style={{
          transitionTimingFunction: 'cubic-bezier(0.22, 1, 0.36, 1)',
          transform: zoomed
            ? 'perspective(650px) rotateX(0deg) scale(1.24)'
            : 'perspective(650px) rotateX(10deg) scale(1)',
          background: 'linear-gradient(135deg, #f59e0b 0%, #ef4444 45%, #312e81 100%)',
        }}
      >
        <div className="w-full h-full flex items-end p-2.5 text-white text-[11px] font-medium">
          {zoomed ? 'Tap to shrink' : 'Tap to zoom'}
        </div>
      </div>
    </button>
  );
}
