import type { CatalogItem } from '../../../types/catalog';

export const meta: CatalogItem = {
  id: 'hold-to-confirm',
  title: 'Hold-to-confirm action',
  category: 'micro-interactions',
  renderMode: 'css',
  origin: 'curated',
  summary: 'A destructive button requires a deliberate 1.2-second press with a live fill bar before firing.',
  whenToUse: 'High-stakes actions like clearing logs, deleting a project, or triggering a reset.',
  prompt: 'Implement a hold-to-confirm destructive button labelled "Hold to delete". While it is pressed, a solid fill grows from left to right over 1200ms, linear, with transform: scaleX(). If the person lets go early, or the pointer leaves, empty it in 180ms and do nothing, so an accidental tap is harmless. At 100%, run the action once and change the label to "Deleted". Support the keyboard: holding Space or Enter does the same, releasing the key or losing focus cancels, and repeated keydown events are ignored. Set touch-action: none and user-select: none so a long press does not scroll or select text. Offer another way for people who cannot hold a key or a finger down, such as a dialog with a Delete button, and offer Undo when the action can be undone.',
  timingSpec: '1200ms linear hold · 180ms cancel rollback',
  interactionHint: 'Hold the button, Space, or Enter',
  touchHint: 'Press and hold',
  dos: [
    'Provide immediate feedback and clear label ("Hold to delete").',
    'Cancel cleanly on pointerleave, pointercancel, keyup, and blur.',
  ],
  donts: [
    'Do not replace confirmation dialogs for irreversible account deletion without keyboard fallback.',
    'Do not leave hold durations longer than 2 seconds.',
  ],
  codeSnippet: `const HOLD = 1200;

export function HoldButton({ label, onConfirm }: { label: string; onConfirm: () => void }) {
  const [held, setHeld] = useState(false);
  const timer = useRef(0);
  const cancel = () => { clearTimeout(timer.current); setHeld(false); };
  const begin = () => {
    cancel();
    setHeld(true);
    timer.current = window.setTimeout(() => { setHeld(false); onConfirm(); }, HOLD);
  };
  useEffect(() => () => clearTimeout(timer.current), []);

  return (
    <button type="button" className="hold"
      onPointerDown={begin} onPointerUp={cancel} onPointerLeave={cancel} onPointerCancel={cancel}
      onKeyDown={(e) => {
        if (e.key !== ' ' && e.key !== 'Enter') return;
        e.preventDefault();
        if (!e.repeat) begin();
      }}
      onKeyUp={cancel} onBlur={cancel}>
      <span aria-hidden="true" className="fill" style={{
        transformOrigin: 'left',
        transform: held ? 'scaleX(1)' : 'scaleX(0)',
        transition: held ? \`transform \${HOLD}ms linear\` : 'transform 180ms ease-out',
      }} />
      {label}
    </button>
  );
}`,
  tags: ['destructive', 'safety', 'hold', 'confirm'],
};
