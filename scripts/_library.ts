/** Every collection, imported up front for Node scripts. The app uses loadLibrary(), which loads on demand. */
import { CATALOG } from '../src/data/catalog';
import { FONT_PAIRINGS } from '../src/data/fonts';
import { FOUNDATION_CHAPTERS } from '../src/data/foundations';
import { INDUSTRIES } from '../src/data/industries';
import { PROMPT_LIBRARY } from '../src/data/prompts';
import { SOUND_LIBRARY } from '../src/data/sounds';
import { LAYOUT_BLUEPRINTS, STYLE_KITS } from '../src/data/styles';
import { WEBSITES_LIBRARY } from '../src/data/websites';

export const loadAll = () => ({
  patterns: CATALOG,
  fonts: FONT_PAIRINGS,
  foundations: FOUNDATION_CHAPTERS,
  prompts: PROMPT_LIBRARY,
  sounds: SOUND_LIBRARY,
  blueprints: LAYOUT_BLUEPRINTS,
  styleKits: STYLE_KITS,
  websites: WEBSITES_LIBRARY,
  industries: INDUSTRIES,
});
