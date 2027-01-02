import { CHARLES_UNEMPLOYED_10_SATISFYING_TRANSITIONS } from '../../sources';
import type { CatalogItem } from '../../../types/catalog';

export const meta: CatalogItem = {
  id: 'button-to-progress-bar',
  title: 'Button that becomes its progress bar',
  category: 'loading-feedback',
  renderMode: 'css',
  origin: 'tiktok',
  summary: 'Press Upload and the button flattens into the progress bar for that upload. When it finishes, the button comes back.',
  whenToUse: 'One upload, download, export, or install, started from a button on a card.',
  prompt: 'Build an upload card where the button turns into its own progress bar. The button is a 40px pill in a soft accent color. On press, the label fades out in 100ms and the pill flattens to a 6px bar in the same place over 300ms with cubic-bezier(0.22, 1, 0.36, 1). The pill color becomes the track, and a solid accent fill grows from the left. Flatten it with clip-path: inset(17px 0 round 20px) inside a box that stays 40px high, so nothing below it moves. Show the amount sent in the line under the file name ("18.4 of 48.2 MB") and a Cancel button in the same card. When the server confirms, show "Uploaded" with a check mark, and bring the button back with a new label ("Upload again"). On failure, bring the button back as "Try again" with the reason. Give the bar role="progressbar" and the file name as its label. Move focus to Cancel when the button goes away, and back to the button when it returns. With reduced motion, change the shape at once. For several files, use one row for each file.',
  timingSpec: '300ms shape · 100ms label out · linear fill',
  interactionHint: 'Upload, then cancel',
  dos: [
    'Keep the height of the area fixed, so the card does not jump.',
    'Keep a visible Cancel button while the bar is there.',
    'Move focus to the control that takes the place of the button.',
  ],
  donts: [
    'Do not hide what is happening. Show the amount in numbers too.',
    'Do not show "Uploaded" at 100% sent. Wait for the server.',
    'Do not use it for work with no known progress. Use a loading button.',
  ],
  codeSnippet: `export function UploadButton({ name, sent, sending, start, cancel }: {
  name: string; sent: number; sending: boolean; start: () => void; cancel: () => void;
}) {
  const main = useRef<HTMLButtonElement>(null);
  const stop = useRef<HTMLButtonElement>(null);
  const first = useRef(true);
  // One button replaces the other. Keep focus on the one that is there.
  useEffect(() => {
    if (first.current) { first.current = false; return; }
    if (document.activeElement === document.body) (sending ? stop : main).current?.focus();
  }, [sending]);

  return (
    <div style={{ position: 'relative', height: 40 }}>
      <div
        role={sending ? 'progressbar' : undefined}
        aria-label={sending ? name : undefined}
        aria-valuenow={sending ? sent : undefined}
        style={{
          position: 'absolute', inset: 0, background: 'var(--accent-soft)',
          clipPath: sending ? 'inset(17px 0px round 20px)' : 'inset(0px 0px round 20px)',
          transition: 'clip-path 300ms cubic-bezier(0.22, 1, 0.36, 1)', // none with reduced motion
        }}
      >
        {sending && (
          <div style={{ height: '100%', background: 'var(--accent)', transformOrigin: 'left', transform: \`scaleX(\${sent / 100})\`, transition: 'transform 150ms linear' }} />
        )}
      </div>
      <button ref={main} type="button" inert={sending} onClick={start}
        style={{ position: 'absolute', inset: 0, opacity: sending ? 0 : 1, transition: 'opacity 100ms' }}>
        Upload
      </button>
      {sending && <button ref={stop} type="button" onClick={cancel} style={{ position: 'absolute', right: 0, bottom: '100%' }}>Cancel</button>}
    </div>
  );
}`,
  tags: ['upload', 'button', 'progress', 'morph', 'clip-path'],
  source: CHARLES_UNEMPLOYED_10_SATISFYING_TRANSITIONS,
  platforms: ['web', 'mobile', 'desktop'],
  useCases: ['saas-dashboard', 'mobile-app', 'forms-checkout'],
  whyItWorks:
    'The progress appears in the place the person just pressed, so they do not have to look for it. The same shape shows the start, the work, and the end, and it cannot be pressed twice.',
  implementationGuide:
    'Web: animate clip-path on the track and transform: scaleX() on the fill. Use XMLHttpRequest or a resumable upload library for real progress. iOS: matchedGeometryEffect between a Capsule button and a ProgressView. Android: animate the height and corner size in one Surface.',
  accessibilityNotes:
    'Use role="progressbar" with aria-valuenow. Manage focus both ways. Announce the start and the end only. A 40px button is large enough for a mouse; give it 44px on touch screens.',
  realWorldExamples: ['App Store download button'],
};
