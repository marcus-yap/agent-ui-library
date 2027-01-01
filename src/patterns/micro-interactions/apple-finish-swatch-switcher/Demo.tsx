import { useState } from 'react';

export function Demo() {
  const finishes = [
    { id: 'desert', label: 'Desert Titanium', ring: 'linear-gradient(135deg,#d8bfa4,#9e7b59)', body: 'linear-gradient(145deg,#cbb093,#8e6d4d)' },
    { id: 'natural', label: 'Natural Titanium', ring: 'linear-gradient(135deg,#d5d4cf,#9a9891)', body: 'linear-gradient(145deg,#c9c8c2,#898780)' },
    { id: 'midnight', label: 'Midnight', ring: 'linear-gradient(135deg,#454c5a,#1f232c)', body: 'linear-gradient(145deg,#313641,#161920)' },
    { id: 'starlight', label: 'Starlight', ring: 'linear-gradient(135deg,#f6f2ea,#cfc8b8)', body: 'linear-gradient(145deg,#eeeae1,#c1baa9)' },
  ];
  const [selectedId, setSelectedId] = useState('desert');
  const active = finishes.find((f) => f.id === selectedId) ?? finishes[0];

  return (
    <div className="flex flex-col items-center gap-3">
      <div
        className="w-24 h-14 rounded-[18px] shadow-md"
        style={{ background: active.body }}
      />
      <div className="flex items-center gap-2.5" role="group" aria-label="Finishes">
        {finishes.map((f) => (
          <button
            key={f.id}
            type="button"
            aria-label={f.label}
            aria-pressed={f.id === selectedId}
            onClick={() => setSelectedId(f.id)}
            className="w-6 h-6 rounded-full cursor-pointer transition-shadow duration-150"
            style={{
              background: f.ring,
              boxShadow:
                f.id === selectedId
                  ? '0 0 0 2px var(--stage), 0 0 0 3.5px var(--accent)'
                  : 'inset 0 1px 2px rgba(0,0,0,0.22)',
            }}
          />
        ))}
      </div>
      <span className="h-4 text-[11px] font-medium text-[var(--ink-muted)]">{active.label}</span>
    </div>
  );
}
