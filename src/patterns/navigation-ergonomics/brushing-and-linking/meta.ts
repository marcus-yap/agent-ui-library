import type { CatalogItem } from '../../../types/catalog';

export const meta: CatalogItem = {
  id: 'brushing-and-linking',
  title: 'Brushing & linking across panels',
  category: 'navigation-ergonomics',
  renderMode: 'css',
  origin: 'curated',
  summary: 'Hovering a chart bar highlights its matching table row at 0ms — and vice versa — linking visual summaries to exact records.',
  whenToUse: 'Analytics dashboards, AI citation panes, budget tools, and map/list explorers.',
  prompt: 'Share a single activeId state between visual summaries (bars, pins, citations) and detail rows so hovering either side highlights its counterpart instantaneously.',
  timingSpec: '0ms linked state highlight',
  interactionHint: 'Hover bars or rows',
  touchHint: 'Slide across the bars',
  dos: [
    'Support keyboard focus alongside pointer hover for linked highlighting.',
    'Dim non-matching siblings slightly instead of flashing bright neon outlines.',
  ],
  donts: [
    'Do not lock linked state permanently after pointerleave unless clicked.',
    'Do not force users to read legends to match chart bars to rows.',
  ],
  codeSnippet: `const [activeId, setActiveId] = useState<string | null>(null);
// Both bar and row call onPointerEnter={() => setActiveId(id)}`,
  tags: ['dashboard', 'charts', 'hover', 'ergonomics', 'ai'],
  platforms: ['web', 'desktop'],
  whyItWorks:
    'Linking chart marks and table rows through one shared hovered ID eliminates eye ping-ponging across legends and connects overview to detail at 0ms.',
  realWorldExamples: ['Observable notebooks', 'Vercel Analytics', 'Mapbox explorers'],
};
