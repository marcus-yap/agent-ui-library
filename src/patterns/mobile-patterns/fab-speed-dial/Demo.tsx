import { useState } from 'react';
import { FileText, Image as ImageIcon, Plus } from 'lucide-react';

export function Demo() {
  const [open, setOpen] = useState(false);
  const items = [
    { label: 'Photo', Icon: ImageIcon },
    { label: 'Note', Icon: FileText },
  ];

  return (
    <div className="relative w-44 h-36 flex flex-col items-end justify-end p-3">
      <div className="flex flex-col items-end gap-2 mb-2">
        {items.map(({ label, Icon }, i) => (
          <div
            key={label}
            className="flex items-center gap-2 transition-[opacity,transform] duration-200 ease-out"
            style={{
              opacity: open ? 1 : 0,
              transform: open ? 'translateY(0) scale(1)' : 'translateY(10px) scale(0.85)',
              transitionDelay: open ? `${i * 45}ms` : '0ms',
              pointerEvents: open ? 'auto' : 'none',
            }}
          >
            <span className="px-2 py-0.5 rounded-md bg-[var(--surface)] shadow text-[10px] font-medium text-[var(--ink)]">
              {label}
            </span>
            <button
              type="button"
              aria-label={label}
              onClick={() => setOpen(false)}
              className="w-8 h-8 rounded-full bg-[var(--surface)] shadow-[0_0_0_1px_var(--ring-strong)] flex items-center justify-center text-[var(--ink)] cursor-pointer"
            >
              <Icon className="w-3.5 h-3.5" />
            </button>
          </div>
        ))}
      </div>
      <button
        type="button"
        aria-label="Toggle quick create menu"
        onClick={() => setOpen((o) => !o)}
        className="w-10 h-10 rounded-2xl bg-[var(--accent)] text-[var(--on-accent)] shadow-lg flex items-center justify-center active:scale-95 transition cursor-pointer"
      >
        <Plus
          className="w-5 h-5 transition-transform duration-200 ease-out"
          style={{ transform: open ? 'rotate(45deg)' : 'rotate(0deg)' }}
        />
      </button>
    </div>
  );
}
