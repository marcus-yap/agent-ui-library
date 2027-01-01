import { SOFTGIRLNOCODE_ASD_STE100_AI_WRITING } from '../../sources';
import type { CatalogItem } from '../../../types/catalog';

export const meta: CatalogItem = {
  id: 'pretty-wrap-and-ste-copy',
  title: 'Pretty wrap & ASD-STE100 copy',
  category: 'typography-forms',
  renderMode: 'css',
  origin: 'tiktok',
  summary: 'Pairs text-wrap: pretty with ASD-STE100 Simplified Technical English for clear, scannable UI instructions.',
  whenToUse: 'Documentation, onboarding steps, empty states, SOPs, and error text.',
  prompt: 'Follow ASD-STE100 Simplified Technical English principles when writing instructions, explanations, and documentation. Apply text-wrap: pretty to body paragraphs.',
  timingSpec: 'Active voice · short direct sentences',
  interactionHint: 'Toggle Bloated vs STE100',
  dos: [
    'Use active voice and short sentences ("Before you accept the unit").',
    'Use text-wrap: pretty on body copy to prevent stray single-word final lines.',
  ],
  donts: [
    'Do not write passive nominalizations ("Before acceptance of unit").',
    'Do not fill UI descriptions with vague marketing fluff.',
  ],
  codeSnippet: `p { text-wrap: pretty; }
/* Non-STE: "Before acceptance of unit, verify calibration." */
/* STE100:  "Before you accept the unit, check calibration." */`,
  tags: ['copywriting', 'ste100', 'typography', 'wrap'],
  source: SOFTGIRLNOCODE_ASD_STE100_AI_WRITING,
  platforms: ['web', 'mobile', 'desktop'],
  useCases: ['design-audit', 'ai-app', 'landing-page', 'forms-checkout'],
  whyItWorks:
    'Originally developed for aircraft maintenance manuals, ASD-STE100 forces short, active, concrete sentences so readers (including non-native speakers) act accurately on the first pass without decoding filler prose.',
  realWorldExamples: ['ASD-STE100 Aerospace Standard', 'Stripe Docs', 'GOV.UK Design System'],
};
