import type { CatalogItem } from '../../../types/catalog';

export const meta: CatalogItem = {
  id: 'eased-scrim-gradient',
  title: 'Eased scrim gradients over photos',
  category: 'typography-forms',
  renderMode: 'css',
  origin: 'curated',
  summary: 'Uses a multi-stop eased alpha ramp instead of a blunt 2-stop linear fade so dark text protection melts cleanly into photography.',
  whenToUse: 'Hero photos, media cards, story thumbnails, and captions over imagery.',
  prompt: 'Replace 2-stop linear scrims (transparent -> rgba(0,0,0,0.7)) with a 6-stop eased gradient curve so alpha tapers softly with no visible seam line behind text.',
  timingSpec: '6-stop eased alpha ramp',
  interactionHint: 'Toggle Eased vs 2-stop',
  dos: [
    'Concentrate higher opacity strictly behind the caption baseline.',
    'Verify >= 4.5:1 text contrast over the brightest photo corner.',
  ],
  donts: [
    'Do not slap an opaque black rectangle behind headlines when a scrim works.',
    'Do not leave a hard horizontal band where a 2-stop gradient begins.',
  ],
  codeSnippet: `background: linear-gradient(
  to top,
  rgba(0,0,0,0.76) 0%,
  rgba(0,0,0,0.52) 22%,
  rgba(0,0,0,0.28) 44%,
  rgba(0,0,0,0.10) 68%,
  rgba(0,0,0,0.02) 86%,
  transparent 100%
);`,
  tags: ['gradient', 'scrim', 'photography', 'contrast', 'landing'],
  platforms: ['web', 'mobile', 'desktop'],
  whyItWorks:
    'A multi-stop eased alpha gradient eliminates the harsh horizontal edge seam of 2-stop fades so text legibility blends seamlessly into photography.',
  realWorldExamples: ['Apple Photos / Music', 'Airbnb cards', 'Editorial magazines'],
};
