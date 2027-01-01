import { useState } from 'react';
import { Upload } from 'lucide-react';

export function Demo() {
  const [dragging, setDragging] = useState(false);
  return (
    <div className="flex flex-col items-center gap-2">
      <div className="relative w-56 h-24 rounded-xl bg-[var(--surface)] shadow-[0_0_0_1px_var(--ring-strong)] p-3 flex flex-col justify-center overflow-hidden">
        <div className="text-xs font-semibold text-[var(--ink)]">Project workspace</div>
        <div className="text-[11px] text-[var(--ink-muted)]">3 files loaded</div>
        <div
          className={`absolute inset-1.5 rounded-lg border-2 border-dashed border-[var(--accent)] bg-[var(--surface)]/94 flex flex-col items-center justify-center gap-1 transition-opacity duration-160 ${
            dragging ? 'opacity-100' : 'opacity-0 pointer-events-none'
          }`}
        >
          <Upload className="w-4 h-4 text-[var(--accent-text)]" />
          <span className="text-[11px] font-medium text-[var(--accent-text)]">Drop .fig, .png, or .svg</span>
        </div>
      </div>
      <button
        type="button"
        onClick={() => setDragging((d) => !d)}
        className="text-[11px] font-medium text-[var(--accent-text)] cursor-pointer"
      >
        {dragging ? 'Hide drop overlay' : 'Simulate file drag'}
      </button>
    </div>
  );
}
