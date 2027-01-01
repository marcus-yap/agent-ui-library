import { useState } from 'react';

export function Demo() {
  const [ladder, setLadder] = useState(true);
  return (
    <div className="w-56 flex flex-col items-center gap-2">
      <div
        className="w-full p-2.5 rounded-xl transition-colors"
        style={{ backgroundColor: ladder ? '#121212' : '#000000' }}
      >
        <div
          className="p-2 rounded-lg"
          style={{
            backgroundColor: ladder ? '#1E1E1E' : '#000000',
            boxShadow: ladder ? '0 0 0 1px rgba(255,255,255,0.08)' : '0 0 0 1px rgba(255,255,255,0.02)',
          }}
        >
          <div
            className="px-2 py-1.5 rounded-md text-[10.5px] font-medium"
            style={{
              backgroundColor: ladder ? '#2D2D2D' : '#000000',
              color: ladder ? '#E4E4E7' : '#FFFFFF',
              boxShadow: ladder ? '0 0 0 1px rgba(255,255,255,0.12)' : 'none',
            }}
          >
            Elevated popover (#2D2D2D)
          </div>
        </div>
      </div>
      <button
        type="button"
        onClick={() => setLadder((l) => !l)}
        className="text-[11px] font-medium text-[var(--accent-text)] cursor-pointer"
      >
        {ladder ? 'Compare flat #000000' : 'Show luminance ladder'}
      </button>
    </div>
  );
}
