import { useState, type CSSProperties, type ReactNode } from 'react';
import { PALETTES } from '../../data/industryLooks';
import type { Industry } from '../../types/catalog';
import { STUDIO, type Choice } from './content';

/** Made with scripts/renders/render.mjs. */
const PHOTOS = import.meta.glob<string>('../../assets/renders/*.webp', { eager: true, query: '?url', import: 'default' });

export interface LookProps {
  industry: Industry;
}

/** The object in these photos starts close to the top. */
const TALL = new Set(['dental-clinic', 'fitness-studio']);

/** The photo with its four sides faded into the page. Its backdrop has the page color, so only the object stays. */
export function Cutout({ industry, className = '' }: LookProps & { className?: string }) {
  const tall = TALL.has(industry.id);
  return (
    <div className="relative flex-1 min-h-0">
      <Photo
        industry={industry}
        className={`absolute left-1/2 bottom-0 w-auto max-w-none aspect-square -translate-x-1/2 [mask-composite:intersect] ${
          tall
            ? 'h-[112%] [mask-image:linear-gradient(90deg,transparent,#000_16%,#000_84%,transparent),linear-gradient(transparent,#000_14%,#000_95%,transparent)]'
            : 'h-[126%] [mask-image:linear-gradient(90deg,transparent,#000_9%,#000_91%,transparent),linear-gradient(transparent_4%,#000_27%,#000_95%,transparent)]'
        } ${className}`}
      />
    </div>
  );
}

/** The content of one business, which choice is on, and whether the button was pressed. */
export function useStudio({ id, business }: Industry) {
  const content = STUDIO[id];
  const [index, setIndex] = useState(0);
  const [pressed, setPressed] = useState(false);
  const choice = content.choices[index];
  return {
    ...content,
    business,
    index,
    choice,
    choose: (i: number) => {
      setIndex(i);
      setPressed(false);
    },
    action: choice.action ?? content.action,
    press: () => setPressed(true),
    /** The note for the choice, or the reply after the button. */
    line: pressed ? (choice.done ?? content.done) : choice.note,
  };
}

export function Photo({ industry, dark, className, style }: LookProps & { dark?: boolean; className?: string; style?: CSSProperties }) {
  return (
    <img
      src={PHOTOS[`../../assets/renders/${industry.id}-${dark ? 'dark' : 'light'}.webp`]}
      alt={`Studio photo of ${PALETTES[industry.id].object}`}
      width={1000}
      height={1000}
      loading="lazy"
      decoding="async"
      draggable={false}
      className={className}
      style={style}
    />
  );
}

/** The three choices. Each look draws its own buttons. */
export function Choices({ label, choices, index, onChoose, className, button, children }: {
  label: string;
  choices: Choice[];
  index: number;
  onChoose: (i: number) => void;
  className?: string;
  button: (on: boolean) => string;
  children?: (choice: Choice, on: boolean) => ReactNode;
}) {
  return (
    <div role="radiogroup" aria-label={label} className={className}>
      {choices.map((choice, i) => (
        <button key={choice.label} type="button" role="radio" aria-checked={index === i} aria-label={choice.label} onClick={() => onChoose(i)} className={`cursor-pointer ${button(index === i)}`}>
          {children ? children(choice, index === i) : choice.label}
        </button>
      ))}
    </div>
  );
}
