import { useState } from 'react';
import { Sparkles } from 'lucide-react';

export function Demo() {
  const [mode, setMode] = useState<'snackbar' | 'banner'>('snackbar');
  return (
    <div className="flex flex-col items-center gap-2">
      <div className="relative w-48 h-28 rounded-2xl bg-[var(--surface)] shadow-[0_0_0_1px_var(--ring-strong)] overflow-hidden p-2">
        {mode === 'banner' && (
          <div className="px-2.5 py-1.5 rounded-xl bg-zinc-900 text-white text-[10.5px] flex items-center gap-1.5 shadow-md demo-fade-in">
            <Sparkles className="w-3 h-3 text-blue-400" />
            <span>New message from Sam</span>
          </div>
        )}
        {mode === 'snackbar' && (
          <div className="absolute bottom-2 inset-x-2 px-2.5 py-1.5 rounded-xl bg-zinc-900 text-white text-[10.5px] flex items-center justify-between shadow-md demo-fade-in">
            <span>Link copied</span>
            <span className="text-blue-300 font-semibold">Undo</span>
          </div>
        )}
      </div>
      <div className="flex gap-1.5 text-[11px]">
        <button
          type="button"
          onClick={() => setMode('snackbar')}
          className={`px-2.5 py-0.5 rounded-full cursor-pointer ${mode === 'snackbar' ? 'bg-[var(--ink)] text-[var(--bg)]' : 'bg-[var(--surface)] text-[var(--ink-muted)] shadow-[0_0_0_1px_var(--ring)]'}`}
        >
          Snackbar
        </button>
        <button
          type="button"
          onClick={() => setMode('banner')}
          className={`px-2.5 py-0.5 rounded-full cursor-pointer ${mode === 'banner' ? 'bg-[var(--ink)] text-[var(--bg)]' : 'bg-[var(--surface)] text-[var(--ink-muted)] shadow-[0_0_0_1px_var(--ring)]'}`}
        >
          Top banner
        </button>
      </div>
    </div>
  );
}
