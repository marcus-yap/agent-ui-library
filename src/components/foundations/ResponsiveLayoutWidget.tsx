import { useState } from 'react';

const SCREENS = [
  { id: 'phone', label: 'Phone', w: 390, h: 664 },
  { id: 'landscape', label: 'Landscape', w: 844, h: 390 },
  { id: 'square', label: 'Near square', w: 600, h: 560 },
  { id: 'laptop', label: 'Laptop', w: 1280, h: 720 },
] as const;
const PILL = 'px-2.5 py-1 min-h-6 rounded-lg text-[11px] font-medium cursor-pointer transition-colors';

/** The same page on four screen shapes, with and without a rule for height. */
export function ResponsiveLayoutWidget() {
  const [screen, setScreen] = useState<(typeof SCREENS)[number]>(SCREENS[1]);
  const [checksHeight, setChecksHeight] = useState(false);

  const scale = Math.min(250 / screen.w, 190 / screen.h);
  // A width-only page stacks a tall image over the text. The short-screen rule puts them side by side.
  const sideBySide = checksHeight && screen.h <= 600;
  const imageHeight = sideBySide ? 0 : screen.w >= 768 ? 360 : 300;
  const buttonBottom = sideBySide ? 250 : imageHeight + 210;
  const visible = buttonBottom <= screen.h;

  return (
    <div className="rounded-xl bg-[var(--stage)] p-4 grid sm:grid-cols-[minmax(0,1fr)_260px] gap-4 items-center">
      <div className="space-y-3">
        <div role="group" aria-label="Screen shape" className="flex flex-wrap gap-1.5">
          {SCREENS.map((s) => (
            <button
              key={s.id}
              type="button"
              aria-pressed={s.id === screen.id}
              onClick={() => setScreen(s)}
              className={`${PILL} ${s.id === screen.id ? 'bg-[var(--ink)] text-[var(--bg)]' : 'bg-[var(--surface)] text-[var(--ink-muted)] shadow-[0_0_0_1px_var(--ring)]'}`}
            >
              {s.label}
            </button>
          ))}
        </div>
        <label className="flex items-center gap-2 text-[12px] text-[var(--ink)] cursor-pointer">
          <input
            type="checkbox"
            checked={checksHeight}
            onChange={(e) => setChecksHeight(e.target.checked)}
            className="w-4 h-4 accent-[var(--accent)]"
          />
          Also check the height
        </label>
        <p role="status" className="text-[12px] text-[var(--ink-muted)]">
          {screen.w} × {screen.h}:{' '}
          <span className={`font-semibold ${visible ? 'text-[var(--ok)]' : 'text-[var(--err)]'}`}>
            {visible ? 'the main button is on screen.' : 'the main button is below the edge.'}
          </span>
        </p>
      </div>

      <div className="h-[198px] flex items-center justify-center" aria-hidden="true">
        <div
          className="relative overflow-hidden rounded-lg bg-[var(--surface)] shadow-[0_0_0_1.5px_var(--ring-strong)] transition-[width,height] duration-200 motion-reduce:transition-none"
          style={{ width: screen.w * scale, height: screen.h * scale }}
        >
          <div
            className={`absolute top-0 left-0 origin-top-left ${sideBySide ? 'flex items-center' : ''}`}
            style={{ width: screen.w, height: sideBySide ? screen.h : undefined, transform: `scale(${scale})` }}
          >
            <div
              className="bg-[var(--accent-soft)] shrink-0"
              style={sideBySide ? { width: '46%', height: '100%' } : { height: imageHeight }}
            />
            <div className="p-10 space-y-5 flex-1">
              <div className="h-8 w-4/5 rounded bg-[var(--ink)]" />
              <div className="h-4 w-3/5 rounded bg-[var(--ring-strong)]" />
              <div className="h-14 w-44 rounded-xl bg-[var(--accent)]" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
