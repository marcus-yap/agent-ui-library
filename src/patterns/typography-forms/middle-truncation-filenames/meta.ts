import type { CatalogItem } from '../../../types/catalog';

export const meta: CatalogItem = {
  id: 'middle-truncation-filenames',
  title: 'Middle truncation for filenames & IDs',
  category: 'typography-forms',
  renderMode: 'css',
  origin: 'curated',
  summary: 'Keeps file extensions and version suffixes (-v2.pdf) visible via flex-shrink: 0 while ellipsizing only the middle stem.',
  whenToUse: 'File pickers, download lists, Git branch names, API keys, and artifact cards.',
  prompt: 'For filenames, paths, and IDs, use middle truncation (flex row with .stem { overflow: hidden; text-overflow: ellipsis; white-space: nowrap } and .ext { flex-shrink: 0 }) so version suffixes and extensions never vanish.',
  timingSpec: 'CSS flexbox · 0ms resize reflow',
  interactionHint: 'Drag width slider',
  dos: [
    'Use middle truncation for filenames, links, paths, and versioned IDs.',
    'Keep standard end truncation for normal prose titles and summaries.',
  ],
  donts: [
    'Do not turn "report-final-v2.pdf" and "report-final-v3.pdf" into identical "report-fi…".',
    'Do not omit a tooltip or expandable view for the full string.',
  ],
  codeSnippet: `<div className="flex min-w-0">
  <span className="truncate">{stem}</span>
  <span className="shrink-0">{suffix}</span>
</div>`,
  tags: ['typography', 'truncation', 'files', 'css', 'desktop'],
  platforms: ['web', 'desktop'],
  whyItWorks:
    'Preserving file extensions and version suffixes (-v2.pdf) prevents visually identical truncated rows inside narrow sidebars and file pickers.',
  realWorldExamples: ['macOS Finder', 'VS Code tabs', 'GitHub PR file tree'],
};
