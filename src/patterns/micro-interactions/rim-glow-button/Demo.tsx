import { Sparkles } from 'lucide-react';

export function Demo() {
  return (
    <div className="relative p-[1.5px] rounded-full overflow-hidden shadow-sm">
      <div
        aria-hidden="true"
        className="absolute -inset-[100%] demo-rim-spin"
        style={{
          background:
            'conic-gradient(from 0deg, transparent 52%, #2563eb 74%, #60a5fa 88%, transparent 100%)',
        }}
      />
      <button
        type="button"
        className="relative z-10 px-5 py-2 rounded-full bg-[var(--surface)] text-[var(--ink)] text-sm font-medium inline-flex items-center gap-1.5 active:scale-95 transition-transform cursor-pointer"
      >
        <Sparkles className="w-3.5 h-3.5 text-[var(--accent-text)]" />
        Get Pro
      </button>
    </div>
  );
}
