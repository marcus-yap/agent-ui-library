import type { CatalogItem } from '../../../types/catalog';

export const meta: CatalogItem = {
  id: 'platform-dialog-button-order',
  title: 'macOS vs. Windows dialog buttons',
  category: 'desktop-patterns',
  renderMode: 'css',
  origin: 'curated',
  summary: 'Matches native muscle memory by placing primary commit on the far right for macOS ([Cancel] [Save]) and left for Windows ([Save] [Cancel]).',
  whenToUse: 'Electron/Tauri desktop apps, native cross-platform modals, and OS-aware web tools.',
  prompt: 'Order dialog action buttons to match platform conventions: on macOS place [Cancel] left and [Primary] far right; on Windows/Fluent 2 place [Primary] left and [Cancel] right. Keep only 1 filled primary CTA.',
  timingSpec: 'OS-aware button layout',
  interactionHint: 'Toggle macOS / Windows',
  dos: [
    'Detect OS cleanly when rendering Electron/Tauri native-style modals.',
    'Show matching keyboard shortcut glyphs (⌘S vs Ctrl+S).',
  ],
  donts: [
    'Do not put two competing filled primary buttons side-by-side.',
    'Do not swap Cancel and Delete without unmistakable color contrast.',
  ],
  codeSnippet: `const isMac = /mac/i.test(navigator.userAgentData?.platform ?? navigator.platform);
/* macOS: [Cancel] [Save]  |  Windows (Fluent 2): [Save] [Cancel] */
<div className={\`flex gap-2 \${isMac ? 'justify-end flex-row' : 'justify-end flex-row-reverse'}\`}>
  <button type="button" onClick={onCancel}>Cancel</button>
  <button type="submit" className="btn-primary">Save changes</button>
</div>`,
  tags: ['desktop', 'macos', 'windows', 'fluent', 'hig', 'dialogs'],
  platforms: ['desktop'],
  useCases: ['desktop-tool', 'forms-checkout'],
  whyItWorks:
    'Respecting OS-native button muscle memory ([Cancel] [Save] on macOS vs [Save] [Cancel] on Windows) prevents accidental cancellations and makes cross-platform apps feel handcrafted.',
  realWorldExamples: ['Apple macOS HIG', 'Microsoft Fluent 2', 'VS Code', 'Figma Desktop'],
};
