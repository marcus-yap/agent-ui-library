export interface SearchField {
  label: string;
  text: string;
  weight: number;
}

export interface SearchMatch<T> {
  item: T;
  score: number;
  matchedIn: string | null;
  matchedVia: 'exact' | 'synonym' | 'fuzzy' | null;
}

export type QuickTopicId = 'touch' | 'motion' | 'a11y' | 'css-native' | 'glass-dark' | 'forms';

export const STARTER_SEARCH_CHIPS = [
  'click sound',
  'brand kit',
  'liquid glass',
  'dark mode',
  'a11y focus',
  'scroll snap',
  'anti-slop',
  'linear',
] as const;

export const PATTERN_QUICK_TOPICS: { id: QuickTopicId; label: string; query: string }[] = [
  { id: 'touch', label: 'Swipe & drag', query: 'swipe drag gesture touch' },
  { id: 'motion', label: 'Motion & springs', query: 'spring motion ease' },
  { id: 'a11y', label: 'Accessibility', query: 'wcag focus reduced-motion a11y' },
  { id: 'css-native', label: 'Modern CSS', query: 'css scroll anchor field-sizing popover' },
  { id: 'glass-dark', label: 'Glass & dark', query: 'glass blur dark oklch luminance' },
  { id: 'forms', label: 'Forms & inputs', query: 'form input validation otp checkbox' },
];

const STOPWORDS = new Set([
  'a', 'an', 'the', 'for', 'of', 'to', 'in', 'on', 'and', 'or', 'is', 'with', 'be', 'by', 'at', 'as', 'it',
]);

const SYNONYM_GROUPS: string[][] = [
  ['spinner', 'loader', 'loading', 'skeleton', 'shimmer', 'blurhash', 'placeholder', 'progress', 'dots', 'thinking', 'orbs'],
  ['modal', 'dialog', 'sheet', 'drawer', 'overlay', 'detent', 'backdrop', 'popup'],
  ['popover', 'dropdown', 'menu', 'tooltip', 'submenu', 'anchor', 'select', 'context'],
  ['bounce', 'spring', 'overshoot', 'elastic', 'physics', 'rubber', 'squash', 'stretch', 'inertia'],
  ['glass', 'frosted', 'blur', 'translucent', 'liquid', 'backdrop-filter', 'fluted', 'reeded', 'acrylic', 'mica'],
  ['a11y', 'accessibility', 'accessible', 'wcag', 'contrast', 'focus', 'keyboard', 'aria', 'screen-reader', 'reduced-motion'],
  ['dark', 'darkmode', 'theme', 'night', 'elevation', 'luminance', 'oklch', 'color', 'palette', 'scrim', 'gradient'],
  ['font', 'typography', 'type', 'serif', 'sans', 'mono', 'kerning', 'tracking', 'tabular', 'numerals', 'headline', 'cap'],
  ['nav', 'navigation', 'sidebar', 'tabs', 'segmented', 'header', 'rail', 'command', 'cmdk', 'shortcut', 'palette'],
  ['slop', 'anti-pattern', 'antipattern', 'cliche', 'unslop', 'audit', 'purple', 'terracotta', 'eyebrow', 'bento'],
  ['mobile', 'ios', 'android', 'touch', 'thumb', 'swipe', 'gesture', 'haptic', 'safe-area', 'dynamic-island', 'fab'],
  ['desktop', 'macos', 'windows', 'fluent', 'dock', 'split-pane', 'scrubber', 'marquee', 'undo', 'redo', 'vim'],
  ['form', 'input', 'validation', 'otp', 'autofill', 'checkout', 'paste', 'textarea', 'checkbox', 'toggle', 'switch', 'slider', 'button'],
  ['scroll', 'snap', 'resistance', 'sticky', 'parallax', 'reveal', 'overscroll', 'smooth', 'chapter', 'hero', 'wheel'],
  ['toast', 'snackbar', 'banner', 'notification', 'sonner', 'alert', 'undo-toast'],
  ['copy', 'clipboard', 'ste100', 'plain', 'writing', 'microcopy', 'iso', 'language', 'text', 'rename'],
  ['perf', 'performance', 'optimistic', 'swr', 'prefetch', 'cache', 'fast', 'speed', 'instant', 'latency', 'rollback'],
  ['hig', 'apple', 'material', 'm3', 'vercel', 'emil', 'jakub', 'rauno', 'linear', 'stripe', 'raycast', 'figma'],
  ['hover', 'cursor', 'pointer', 'magnetic', 'tilt', 'spotlight', 'press', 'active', 'ripple'],
  ['border', 'radius', 'radii', 'concentric', 'squircle', 'hairline', 'ring', 'corner', 'outline', 'divider'],
  ['icon', 'svg', 'morph', 'chevron', 'crossfade', 'beam', 'swap'],
  ['error', 'shake', 'empty', 'zero-state', 'idempotency', 'retry', 'unsaved'],
  ['sound', 'audio', 'tick', 'chime', 'haptic', 'sfx', 'thud', 'whoosh', 'webaudio', 'ping', 'pop'],
  ['brand', 'template', 'kit', 'starter', 'theme', 'style', 'aesthetic', 'blueprint', 'layout', 'shell'],
  ['sf', 'swiftui', 'new-york', 'rounded', 'grotesk', 'grotesque', 'cormorant', 'newsreader', 'jakarta', 'bricolage', 'pairing'],
  ['brutalist', 'zine', 'clay', '3d', 'hardware', 'synth', 'lcd', 'maison', 'luxury', 'crt', 'phosphor', 'terminal', 'spatial', 'visionos'],
  ['scrub', 'scrolly', 'carousel', 'swatch', 'slash', 'pie', 'radial', 'mesh', 'pan', 'zoom', 'sticky', 'collapse'],
  ['accordion', 'gallery', 'strips', 'carousel', 'compare', 'follow-through'],
  ['optical', 'center', 'gaze', 'cueing', 'affordance', 'signifier', 'hierarchy', 'front-loading', 'whitespace', 'negative', 'fitts', 'hidpi', 'retina', 'cls', 'shift'],
];

const SYNONYM_MAP: Record<string, string[]> = {};
for (const group of SYNONYM_GROUPS) {
  for (const term of group) {
    const existing = SYNONYM_MAP[term] ?? [];
    for (const other of group) {
      if (other !== term && !existing.includes(other)) {
        existing.push(other);
      }
    }
    SYNONYM_MAP[term] = existing;
  }
}

/** More words than this do not make a search better, and each one is compared with the whole library. */
const MAX_TOKENS = 8;

export function tokenize(raw: string): string[] {
  const normalized = raw
    .toLowerCase()
    .replace(/⌘/g, 'cmd')
    .replace(/[\s/_,.:;()[\]{}|+*?!'"`~\\]+/g, ' ')
    .trim();
  if (!normalized) return [];
  const rawTokens = normalized.split(' ').filter(Boolean);
  const filtered = rawTokens.filter((t) => t.length >= 2 && !STOPWORDS.has(t));
  // Preserve single-character hyphen-separated or sole tokens if everything was filtered
  return Array.from(new Set(filtered.length > 0 ? filtered : rawTokens)).slice(0, MAX_TOKENS);
}

function splitWords(lower: string): string[] {
  return lower.split(/[\s/\-_.,:;()[\]{}|+*?!'"`~\\]+/).filter((w) => w.length >= 2);
}

// Fast Damerau-Levenshtein with early exit threshold
function damerauLevenshtein(a: string, b: string, maxDist: number): number {
  const al = a.length;
  const bl = b.length;
  if (Math.abs(al - bl) > maxDist) return maxDist + 1;
  const dp: number[][] = Array.from({ length: al + 1 }, () => new Array<number>(bl + 1).fill(0));
  for (let i = 0; i <= al; i++) dp[i][0] = i;
  for (let j = 0; j <= bl; j++) dp[0][j] = j;

  for (let i = 1; i <= al; i++) {
    let rowMin = maxDist + 1;
    for (let j = 1; j <= bl; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      let val = Math.min(dp[i - 1][j] + 1, dp[i][j - 1] + 1, dp[i - 1][j - 1] + cost);
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) {
        val = Math.min(val, dp[i - 2][j - 2] + 1);
      }
      dp[i][j] = val;
      if (val < rowMin) rowMin = val;
    }
    if (rowMin > maxDist) return maxDist + 1;
  }
  return dp[al][bl];
}

function isFuzzyMatch(token: string, word: string): boolean {
  if (token.length < 4 || word.length < 4) return false;
  const maxDist = token.length >= 7 ? 2 : 1;
  if (Math.abs(token.length - word.length) > maxDist) return false;
  if (token[0] !== word[0] && Math.abs(token.length - word.length) > 0) return false;
  return damerauLevenshtein(token, word, maxDist) <= maxDist;
}

interface FieldEval {
  score: number;
  label: string;
  via: 'exact' | 'synonym' | 'fuzzy';
}

interface PreparedField {
  label: string;
  lower: string;
  /** Each word once. */
  words: string[];
  weight: number;
}

function evalTokenInFields(token: string, prepared: PreparedField[], isTypoOf: (word: string) => boolean): FieldEval | null {
  const synonyms = SYNONYM_MAP[token] ?? [];
  let best: FieldEval | null = null;

  for (const field of prepared) {
    let score = 0;
    let via: 'exact' | 'synonym' | 'fuzzy' = 'exact';

    if (field.lower === token) {
      score = field.weight * 6;
    } else if (field.words.includes(token)) {
      score = field.weight * 3.8;
    } else if (field.words.some((w) => w.startsWith(token))) {
      score = field.weight * 3;
    } else if (field.lower.includes(token)) {
      score = field.weight * 2.4;
    } else if (synonyms.length > 0) {
      const synHit = synonyms.some((syn) => field.lower.includes(syn));
      if (synHit) {
        score = field.weight * 1.45;
        via = 'synonym';
      }
    }

    if (score === 0 && token.length >= 4) {
      if (field.words.some(isTypoOf)) {
        score = field.weight * 1.15;
        via = 'fuzzy';
      }
    }

    if (score > 0 && (!best || score > best.score)) {
      best = { score, label: field.label, via };
    }
  }

  return best;
}

/** Items do not change after they load, so their text is split into words once and not on each keystroke. */
const preparedItems = new WeakMap<object, PreparedField[]>();

function prepare(item: object, getFields: () => SearchField[]): PreparedField[] {
  let prepared = preparedItems.get(item);
  if (!prepared) {
    prepared = getFields()
      .filter((f) => f.text && f.text.trim().length > 0)
      .map((f) => {
        const lower = f.text.toLowerCase();
        return { label: f.label, lower, words: Array.from(new Set(splitWords(lower))), weight: f.weight };
      });
    preparedItems.set(item, prepared);
  }
  return prepared;
}

/** isFuzzyMatch for one token. The library repeats the same words often, so each answer is kept. */
function typoMatcher(token: string): (word: string) => boolean {
  const known = new Map<string, boolean>();
  return (word) => {
    let hit = known.get(word);
    if (hit === undefined) {
      hit = isFuzzyMatch(token, word);
      known.set(word, hit);
    }
    return hit;
  };
}

function evalItem(
  phrase: string,
  tokens: { token: string; isTypoOf: (word: string) => boolean }[],
  prepared: PreparedField[],
): { score: number; matchedTokens: number; matchedIn: string | null; matchedVia: 'exact' | 'synonym' | 'fuzzy' | null } {
  let score = 0;
  let matchedTokens = 0;
  let bestVia: 'exact' | 'synonym' | 'fuzzy' | null = null;
  let titleExact = false;
  const fieldTotals: Record<string, number> = {};

  // Phrase match boost
  if (phrase.length >= 3) {
    for (const f of prepared) {
      if (f.lower.includes(phrase)) {
        score += f.weight * 2.6;
        if (f.label === 'Title' || f.label === 'Name') titleExact = true;
      }
    }
  }

  for (const { token, isTypoOf } of tokens) {
    const hit = evalTokenInFields(token, prepared, isTypoOf);
    if (!hit) continue;
    matchedTokens += 1;
    score += hit.score;
    fieldTotals[hit.label] = (fieldTotals[hit.label] ?? 0) + hit.score;

    if (hit.via === 'exact' && (hit.label === 'Title' || hit.label === 'Name')) {
      titleExact = true;
    }

    if (bestVia === null) {
      bestVia = hit.via;
    } else if (hit.via === 'synonym' && bestVia === 'exact') {
      bestVia = 'synonym';
    } else if (hit.via === 'fuzzy' && bestVia !== 'fuzzy') {
      bestVia = 'fuzzy';
    }
  }

  let matchedIn: string | null = null;
  if (!titleExact) {
    let topScore = 0;
    for (const [label, total] of Object.entries(fieldTotals)) {
      if (label === 'Title' || label === 'Name') continue;
      if (total > topScore) {
        topScore = total;
        matchedIn = label;
      }
    }
  }

  return { score, matchedTokens, matchedIn, matchedVia: matchedTokens > 0 ? bestVia : null };
}

function rankCollection<T extends object>(
  items: T[],
  query: string,
  getFields: (item: T) => SearchField[],
): SearchMatch<T>[] {
  const phrase = query.trim().toLowerCase().replace(/⌘/g, 'cmd');
  const tokens = tokenize(query);

  if (!phrase || tokens.length === 0) {
    return items.map((item) => ({ item, score: 1, matchedIn: null, matchedVia: null }));
  }

  const matchers = tokens.map((token) => ({ token, isTypoOf: typoMatcher(token) }));
  const evaluated = items.map((item) => ({
    item,
    ...evalItem(phrase, matchers, prepare(item, () => getFields(item))),
  }));

  const strictMatches = evaluated
    .filter((e) => e.matchedTokens === tokens.length && e.score > 0)
    .sort((a, b) => b.score - a.score)
    .map(({ item, score, matchedIn, matchedVia }) => ({ item, score, matchedIn, matchedVia }));

  if (strictMatches.length > 0 || tokens.length < 2) {
    return strictMatches;
  }

  const minTokens = tokens.length === 2 ? 1 : Math.max(1, Math.ceil(tokens.length * 0.6));
  return evaluated
    .filter((e) => e.matchedTokens >= minTokens && e.score > 0)
    .sort((a, b) => b.score - a.score)
    .map(({ item, score, matchedIn, matchedVia }) => ({
      item,
      score: score * 0.55,
      matchedIn,
      matchedVia,
    }));
}

export interface SearchablePattern {
  id: string;
  title: string;
  category?: string;
  summary: string;
  whenToUse?: string;
  whyItWorks?: string;
  accessibilityNotes?: string;
  implementationGuide?: string;
  prompt?: string;
  codeSnippet?: string;
  tags: string[];
  realWorldExamples?: string[];
  interactionHint?: string;
  touchHint?: string;
}

export function rankPatterns<T extends SearchablePattern>(items: T[], query: string): SearchMatch<T>[] {
  return rankCollection(items, query, (item) => [
    { label: 'Title', text: item.title, weight: 10 },
    { label: 'ID', text: `${item.id} ${item.id.replace(/-/g, ' ')}`, weight: 8 },
    { label: 'Tags', text: item.tags.join(' '), weight: 7 },
    { label: 'Apps', text: (item.realWorldExamples ?? []).join(' '), weight: 6 },
    { label: 'Summary', text: item.summary, weight: 5 },
    { label: 'When to use', text: item.whenToUse ?? '', weight: 3.5 },
    { label: 'Why it works', text: item.whyItWorks ?? '', weight: 2.5 },
    { label: 'Accessibility', text: item.accessibilityNotes ?? '', weight: 2.5 },
    { label: 'Implementation', text: item.implementationGuide ?? '', weight: 2 },
    { label: 'Prompt', text: item.prompt ?? '', weight: 2 },
    { label: 'CSS / Code', text: item.codeSnippet ?? '', weight: 2 },
  ]);
}

export interface SearchableFoundation {
  id: string;
  title: string;
  authority: string;
  summary: string;
  whenToApply?: string;
  rules?: { rule: string; rationale: string }[];
  pitfalls?: string[];
  agentRules?: string;
  tags: string[];
}

export function rankFoundations<T extends SearchableFoundation>(chapters: T[], query: string): SearchMatch<T>[] {
  return rankCollection(chapters, query, (c) => [
    { label: 'Title', text: c.title, weight: 10 },
    { label: 'ID', text: `${c.id} ${c.id.replace(/-/g, ' ')}`, weight: 8 },
    { label: 'Authority', text: c.authority, weight: 7 },
    { label: 'Tags', text: c.tags.join(' '), weight: 7 },
    { label: 'Summary', text: c.summary, weight: 5 },
    { label: 'When to apply', text: c.whenToApply ?? '', weight: 3.5 },
    {
      label: 'Rules',
      text: (c.rules ?? []).map((r) => `${r.rule} ${r.rationale}`).join(' '),
      weight: 2.5,
    },
    { label: 'Pitfalls', text: (c.pitfalls ?? []).join(' '), weight: 2 },
    { label: 'Agent rules', text: c.agentRules ?? '', weight: 2 },
  ]);
}

export interface SearchablePrompt {
  id: string;
  title: string;
  summary: string;
  whenToUse?: string;
  whyItWorks?: string;
  prompt?: string;
  tags: string[];
}

export function rankPrompts<T extends SearchablePrompt>(prompts: T[], query: string): SearchMatch<T>[] {
  return rankCollection(prompts, query, (p) => [
    { label: 'Title', text: p.title, weight: 10 },
    { label: 'ID', text: `${p.id} ${p.id.replace(/-/g, ' ')}`, weight: 8 },
    { label: 'Tags', text: p.tags.join(' '), weight: 7 },
    { label: 'Summary', text: p.summary, weight: 5 },
    { label: 'When to use', text: p.whenToUse ?? '', weight: 3.5 },
    { label: 'Why it works', text: p.whyItWorks ?? '', weight: 2.5 },
    { label: 'Prompt', text: p.prompt ?? '', weight: 2.5 },
  ]);
}

export interface SearchableWebsite {
  id: string;
  name: string;
  domain: string;
  summary: string;
  whatToStudy?: string[];
  notablePatterns?: string[];
  stylePrompt?: string;
  tags: string[];
}

export function rankWebsites<T extends SearchableWebsite>(websites: T[], query: string): SearchMatch<T>[] {
  return rankCollection(websites, query, (w) => [
    { label: 'Name', text: w.name, weight: 10 },
    { label: 'ID', text: `${w.id} ${w.id.replace(/-/g, ' ')}`, weight: 8 },
    { label: 'Domain', text: w.domain, weight: 8 },
    { label: 'Tags', text: w.tags.join(' '), weight: 7 },
    { label: 'Patterns', text: (w.notablePatterns ?? []).join(' ').replace(/-/g, ' '), weight: 6 },
    { label: 'Summary', text: w.summary, weight: 5 },
    { label: 'What to study', text: (w.whatToStudy ?? []).join(' '), weight: 3 },
    { label: 'Style prompt', text: w.stylePrompt ?? '', weight: 2 },
  ]);
}

export interface SearchableIndustry {
  id: string;
  name: string;
  business: string;
  summary: string;
  visitor: string;
  brief: string;
  styles: { id: string }[];
  tags: string[];
}

export function rankIndustries<T extends SearchableIndustry>(industries: T[], query: string): SearchMatch<T>[] {
  return rankCollection(industries, query, (i) => [
    { label: 'Name', text: i.name, weight: 10 },
    { label: 'ID', text: `${i.id} ${i.id.replace(/-/g, ' ')}`, weight: 8 },
    { label: 'Tags', text: i.tags.join(' '), weight: 8 },
    { label: 'Business', text: i.business, weight: 6 },
    { label: 'Summary', text: i.summary, weight: 5 },
    { label: 'Look', text: i.styles.map((style) => style.id.replace(/-/g, ' ')).join(' '), weight: 6 },
    { label: 'Visitor', text: `${i.visitor} ${i.brief}`, weight: 3 },
  ]);
}

export interface SearchableEcosystem {
  id: string;
  name: string;
  summary: string;
  bestFor?: string;
  agentUsage?: string;
  tags: string[];
}

export function rankEcosystem<T extends SearchableEcosystem>(resources: T[], query: string): SearchMatch<T>[] {
  return rankCollection(resources, query, (r) => [
    { label: 'Name', text: r.name, weight: 10 },
    { label: 'ID', text: `${r.id} ${r.id.replace(/-/g, ' ')}`, weight: 8 },
    { label: 'Tags', text: r.tags.join(' '), weight: 7 },
    { label: 'Summary', text: r.summary, weight: 5 },
    { label: 'Best for', text: r.bestFor ?? '', weight: 4 },
    { label: 'Agent usage', text: r.agentUsage ?? '', weight: 3 },
  ]);
}

export interface SearchableSound {
  id: string;
  title: string;
  category?: string;
  summary: string;
  whenToUse?: string;
  hapticPairing?: string;
  prompt?: string;
  codeSnippet?: string;
  tags: string[];
}

export function rankSounds<T extends SearchableSound>(sounds: T[], query: string): SearchMatch<T>[] {
  return rankCollection(sounds, query, (s) => [
    { label: 'Title', text: s.title, weight: 10 },
    { label: 'ID', text: `${s.id} ${s.id.replace(/-/g, ' ')}`, weight: 8 },
    { label: 'Tags', text: s.tags.join(' '), weight: 7 },
    { label: 'Summary', text: s.summary, weight: 5 },
    { label: 'When to use', text: s.whenToUse ?? '', weight: 3.5 },
    { label: 'Haptics', text: s.hapticPairing ?? '', weight: 3 },
    { label: 'Prompt', text: s.prompt ?? '', weight: 2 },
    { label: 'Code', text: s.codeSnippet ?? '', weight: 2 },
  ]);
}

export interface SearchableStyleKit {
  id: string;
  name: string;
  vibe: string;
  summary: string;
  fontPair?: string;
  designMdPrompt?: string;
  tags: string[];
}

export function rankStyleKits<T extends SearchableStyleKit>(kits: T[], query: string): SearchMatch<T>[] {
  return rankCollection(kits, query, (k) => [
    { label: 'Name', text: k.name, weight: 10 },
    { label: 'ID', text: `${k.id} ${k.id.replace(/-/g, ' ')}`, weight: 8 },
    { label: 'Vibe', text: k.vibe, weight: 7 },
    { label: 'Tags', text: k.tags.join(' '), weight: 7 },
    { label: 'Summary', text: k.summary, weight: 5 },
    { label: 'Fonts', text: k.fontPair ?? '', weight: 3 },
    { label: 'DESIGN.md', text: k.designMdPrompt ?? '', weight: 2 },
  ]);
}

export interface SearchableFont {
  id: string;
  name: string;
  category?: string;
  summary: string;
  displayFont: string;
  bodyFont: string;
  monoFont?: string;
  bestFor?: string;
  prompt?: string;
  tags: string[];
}

export function rankFonts<T extends SearchableFont>(fonts: T[], query: string): SearchMatch<T>[] {
  return rankCollection(fonts, query, (f) => [
    { label: 'Name', text: f.name, weight: 10 },
    { label: 'ID', text: `${f.id} ${f.id.replace(/-/g, ' ')}`, weight: 8 },
    { label: 'Fonts', text: `${f.displayFont} ${f.bodyFont} ${f.monoFont ?? ''}`, weight: 8 },
    { label: 'Tags', text: f.tags.join(' '), weight: 7 },
    { label: 'Summary', text: f.summary, weight: 5 },
    { label: 'Best for', text: f.bestFor ?? '', weight: 4 },
    { label: 'Prompt', text: f.prompt ?? '', weight: 2 },
  ]);
}

export interface SearchableDictionary {
  id: string;
  term: string;
  vaguePrompt: string;
  shortDef: string;
  prompt?: string;
  tags: string[];
}

export function rankDictionary<T extends SearchableDictionary>(entries: T[], query: string): SearchMatch<T>[] {
  return rankCollection(entries, query, (d) => [
    { label: 'Term', text: d.term, weight: 10 },
    { label: 'Vague phrase', text: d.vaguePrompt, weight: 9 },
    { label: 'ID', text: `${d.id} ${d.id.replace(/-/g, ' ')}`, weight: 8 },
    { label: 'Tags', text: d.tags.join(' '), weight: 7 },
    { label: 'Definition', text: d.shortDef, weight: 5 },
    { label: 'Prompt', text: d.prompt ?? '', weight: 3 },
  ]);
}

export function matchesQuickTopic(item: SearchablePattern, topicId: QuickTopicId): boolean {
  const hay = `${item.id} ${item.category ?? ''} ${item.tags.join(' ')} ${item.codeSnippet ?? ''}`.toLowerCase();
  switch (topicId) {
    case 'touch':
      return /\b(swipe|drag|flick|pull|pinch|hold|slide|double-tap)\b/i.test(item.touchHint ?? item.interactionHint ?? '');
    case 'motion':
      return (
        item.category === 'spatial-motion' ||
        item.category === 'micro-interactions' ||
        /\b(spring|overshoot|ease-out|cubic-bezier|flip|stagger|arc|bounce|drag|morph)\b/.test(hay)
      );
    case 'a11y':
      return /\b(a11y|accessibility|wcag|focus|aria|reduced-motion|contrast|hit-slop|roving|keyboard|screen-reader)\b/.test(hay);
    case 'css-native':
      return /\b(scroll-timeline|animation-timeline|anchor|position-try|field-sizing|popover|border-area|view-transition|clamp|oklch|text-wrap|scrollbar-gutter|overscroll-behavior)\b/.test(hay);
    case 'glass-dark':
      return /\b(glass|frosted|blur|backdrop-filter|dark|dark-mode|luminance|oklch|scrim|translucent|fluted|hairline)\b/.test(hay);
    case 'forms':
      return /\b(form|input|validation|otp|autofill|textarea|checkbox|toggle|switch|slider|checkout|idempotency|password|rename)\b/.test(hay);
  }
}
