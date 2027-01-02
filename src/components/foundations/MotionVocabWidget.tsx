import { useState } from 'react';
import { useCopy } from '../../hooks/useCopy';

/** Motion Vocabulary & Sync/Focus Choreography. */
export function MotionVocabWidget() {
  const groups: Record<string, { term: string; cue: string }[]> = {
    Entrances: [
      { term: 'Pop-in', cue: 'scale(0.94 -> 1) + opacity 180ms ease-out' },
      { term: 'Stagger', cue: '30-70ms delay per sibling row' },
      { term: 'Mask transition', cue: 'clip-path inset reveal along motion axis' },
      { term: 'Line draw', cue: 'SVG stroke-dashoffset to 0' },
      { term: 'Exploded view', cue: 'separate stacked Z layers smoothly on scroll' },
    ],
    Transitions: [
      { term: 'Shape morph', cue: 'shared SVG path or FLIP layout morph' },
      { term: 'Arc path', cue: 'curved trajectory with slight peak scale 1.25' },
      { term: 'Push transition', cue: 'directional horizontal slide + push' },
      { term: 'Blinds transition', cue: 'slatted clip-path curtain reveal' },
      { term: 'Zoom through', cue: 'scale camera into focal frame' },
    ],
    'Kinetic Type': [
      { term: 'Text scramble', cue: 'cycle random glyphs left-to-right into word' },
      { term: 'Odometer', cue: 'vertical digit reel with tabular-nums' },
      { term: 'Typewriter', cue: 'character reveal with calm blinking caret' },
      { term: 'Wave text', cue: 'phase-shifted baseline sine offset' },
      { term: 'Variable font shift', cue: 'animate font-variation-settings weight/width' },
    ],
    'Tactile & Physics': [
      { term: 'Overshoot', cue: 'cubic-bezier(0.34, 1.56, 0.64, 1)' },
      { term: 'Impact shake', cue: 'damped translateX 360ms on rejection' },
      { term: 'Rubber-band', cue: 'logarithmic damping past scroll bounds' },
      { term: 'Stop-motion', cue: 'steps() timing at ~8fps' },
      { term: 'Light sweep', cue: 'diagonal sheen across focal CTA once' },
    ],
  };
  const [group, setGroup] = useState<string>('Entrances');
  const { copiedKey, copy } = useCopy(1400);
  const [focusMode, setFocusMode] = useState(true);
  const [activeStep, setActiveStep] = useState(0);

  return (
    <div className="rounded-xl bg-[var(--stage)] p-4 space-y-3">
      <div className="flex flex-wrap gap-1.5">
        {Object.keys(groups).map((g) => (
          <button
            key={g}
            type="button"
            onClick={() => setGroup(g)}
            className={`px-2.5 py-1 rounded-lg text-[11px] font-medium cursor-pointer ${
              group === g
                ? 'bg-[var(--ink)] text-[var(--bg)]'
                : 'bg-[var(--surface)] text-[var(--ink-muted)] shadow-[0_0_0_1px_var(--ring)]'
            }`}
          >
            {g}
          </button>
        ))}
      </div>

      <div className="flex flex-wrap gap-1.5">
        {groups[group].map((item) => (
          <button
            key={item.term}
            type="button"
            onClick={() => copy(`Use "${item.term}" (${item.cue}).`, item.term)}
            title={item.cue}
            className="px-2.5 py-1 rounded-full bg-[var(--surface)] shadow-[0_0_0_1px_var(--ring)] hover:bg-[var(--accent-soft)] hover:text-[var(--accent-text)] text-[11px] font-medium text-[var(--ink)] transition-colors cursor-pointer"
          >
            {copiedKey === item.term ? `Copied "${item.term}"` : item.term}
          </button>
        ))}
      </div>

      <div className="pt-2 border-t border-[var(--ring)] flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-1.5">
          {['1. Hook', '2. Demo', '3. Proof'].map((step, i) => {
            const lit = focusMode ? activeStep === i : true;
            return (
              <button
                key={step}
                type="button"
                onClick={() => setActiveStep(i)}
                className={`px-2.5 py-1 rounded-lg text-[10.5px] font-medium transition-[background-color,color,opacity,box-shadow] duration-150 cursor-pointer ${
                  lit
                    ? 'bg-[var(--accent-soft)] text-[var(--accent-text)] ring-1 ring-[var(--accent)]/35'
                    : 'bg-[var(--surface)] text-[var(--ink-subtle)]'
                }`}
              >
                {step}
              </button>
            );
          })}
        </div>
        <button
          type="button"
          onClick={() => setFocusMode((f) => !f)}
          className="text-[11px] font-medium text-[var(--accent-text)] cursor-pointer"
        >
          {focusMode ? 'Focus rule: 1 target' : 'All at once (noisy)'}
        </button>
      </div>
    </div>
  );
}
