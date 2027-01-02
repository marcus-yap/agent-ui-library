import { useState } from 'react';
import { Pause, Play } from 'lucide-react';

const TAGS = ['Linear', 'Stripe', 'Vercel', 'Figma', 'Raycast'];

export function Demo() {
  const [paused, setPaused] = useState(false);
  return (
    <div className="flex flex-col items-center gap-2">
      <div className="demo-marquee-wrap demo-fade-mask-x w-56 overflow-hidden py-2">
        <div className="demo-marquee-track flex gap-2 w-max" style={paused ? { animationPlayState: 'paused' } : undefined}>
          {[...TAGS, ...TAGS].map((tag, i) => (
            <span
              key={i}
              aria-hidden={i >= TAGS.length || undefined}
              className="px-3 py-1 rounded-full bg-[var(--surface)] shadow-[0_0_0_1px_var(--ring)] text-xs font-medium text-[var(--ink-muted)]"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
      {/* Movement that runs for more than five seconds needs a way to stop it. */}
      <button
        type="button"
        onClick={() => setPaused((p) => !p)}
        className="h-7 px-3 rounded-full text-[11px] font-medium bg-[var(--surface)] shadow-[0_0_0_1px_var(--ring-strong)] text-[var(--ink)] inline-flex items-center gap-1.5 cursor-pointer"
      >
        {paused ? <Play aria-hidden="true" className="w-3 h-3" /> : <Pause aria-hidden="true" className="w-3 h-3" />}
        {paused ? 'Play' : 'Pause'}
      </button>
    </div>
  );
}
