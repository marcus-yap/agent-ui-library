import type { CatalogItem } from '../../../types/catalog';

export const meta: CatalogItem = {
  id: 'window-file-dropzone',
  title: 'Full-window file dropzone',
  category: 'desktop-patterns',
  renderMode: 'css',
  origin: 'curated',
  summary: 'Dragging a file over the app raises a clean full-inset overlay instead of forcing users to hit a tiny upload box.',
  whenToUse: 'Desktop editors, chat apps, cloud drives, and Electron/Tauri apps.',
  prompt: 'Show a calm full-window dropzone overlay whenever dragenter carries files: highlight with a subtle dashed inset border and crisp label, clear safely on dragleave/drop using a depth counter.',
  timingSpec: '160ms fade + subtle inset ring',
  interactionHint: 'Toggle Simulate file drag',
  dos: [
    'Track dragenter/dragleave with an integer counter so child elements do not flicker the overlay.',
    'State accepted file types clearly in one concise line.',
  ],
  donts: [
    'Do not force users to aim at a tiny 60×24px upload button when dropping a file.',
    'Do not leave the overlay stuck if a drag cancels outside the window.',
  ],
  codeSnippet: `onDragEnter={() => { depth.current++; setDraggingFile(true); }}
onDragLeave={() => { depth.current--; if (depth.current <= 0) setDraggingFile(false); }}`,
  tags: ['desktop', 'electron', 'drag', 'upload', 'files'],
};
