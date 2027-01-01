import { useState } from 'react';

export function Demo() {
  const [text, setText] = useState('Draft v1');
  const [saved, setSaved] = useState('Draft v1');
  const [prompt, setPrompt] = useState(false);
  const dirty = text !== saved;

  return (
    <div className="w-56 p-3 rounded-xl bg-[var(--surface)] shadow-[0_0_0_1px_var(--ring-strong)] space-y-2">
      <div className="flex items-center justify-between text-[11px]">
        <span className="font-semibold text-[var(--ink)] inline-flex items-center gap-1.5">
          Note
          {dirty && <span className="w-1.5 h-1.5 rounded-full bg-amber-500" title="Unsaved changes" />}
        </span>
        <button
          type="button"
          onClick={() => (dirty ? setPrompt(true) : setSaved(text))}
          className="text-[10.5px] text-[var(--accent-text)] font-medium cursor-pointer"
        >
          Close
        </button>
      </div>
      <input
        type="text"
        aria-label="Note"
        value={text}
        onChange={(e) => { setText(e.target.value); setPrompt(false); }}
        className="w-full px-2 py-1 rounded-md bg-[var(--surface-subtle)] text-xs text-[var(--ink)] outline-none"
      />
      {prompt && (
        <div className="flex items-center justify-between pt-1 text-[10px] demo-fade-in">
          <span className="text-amber-700 dark:text-amber-400 font-medium">Unsaved!</span>
          <div className="flex gap-1.5">
            <button type="button" onClick={() => setPrompt(false)} className="px-1.5 py-0.5 rounded bg-[var(--surface-subtle)] text-[var(--ink)] cursor-pointer">
              Keep
            </button>
            <button type="button" onClick={() => { setText(saved); setPrompt(false); }} className="px-1.5 py-0.5 rounded bg-red-600 text-white cursor-pointer">
              Discard
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
