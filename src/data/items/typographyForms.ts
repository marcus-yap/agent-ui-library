import type { CatalogItem } from '../../types/catalog';

const SRC_T5 = {
  creator: '@murphmaxxing',
  label: '20 UI Tips for Claude',
  url: 'https://www.tiktok.com/@murphmaxxing/video/7707385006267665678',
};
const SRC_T10 = {
  creator: '@softgirlnocode',
  label: 'ASD-STE100 AI Writing',
  url: 'https://www.tiktok.com/@softgirlnocode/video/7724854510987873544',
};

export const TYPOGRAPHY_FORMS_ITEMS: CatalogItem[] = [
  {
    id: 'tabular-numbers',
    title: 'Tabular numbers',
    category: 'typography-forms',
    renderMode: 'css',
    origin: 'tiktok',
    summary: 'Locks every digit to the same advance width so live timers, counts, and prices never jitter.',
    whenToUse: 'Stopwatches, tables, price columns, pagination counts, and metrics.',
    prompt: 'Apply font-variant-numeric: tabular-nums to all dynamic numbers, clocks, counters, and aligned price columns so digits stay rock-steady.',
    timingSpec: 'CSS numeric glyph alignment',
    interactionHint: 'Watch live timer compare',
    dos: [
      'Enable tabular-nums globally on numeric table cells and badges.',
      'Check that your font includes tnum OpenType figures (Inter, Geist, SF Pro do).',
    ],
    donts: [
      'Do not switch whole sentences to monospace just to align numbers.',
      'Do not let proportional 1s and 8s shake a live timer horizontally.',
    ],
    codeSnippet: `.metric, .price, td.num {
  font-variant-numeric: tabular-nums;
}`,
    tags: ['typography', 'numbers', 'tables', 'css'],
    source: SRC_T5,
  },
  {
    id: 'balanced-headlines',
    title: 'Balanced headlines',
    category: 'typography-forms',
    renderMode: 'css',
    origin: 'tiktok',
    summary: 'Distributes wrapped heading words evenly across lines to eliminate awkward single-word orphans.',
    whenToUse: 'Hero titles, modal headings, card titles, and centered quotes.',
    prompt: 'Apply text-wrap: balance to short display headings (1-4 lines) so wrapped lines have equal visual weight without trailing orphan words.',
    timingSpec: 'Native CSS layout rule',
    interactionHint: 'Drag width slider',
    dos: [
      'Use text-wrap: balance on headings up to ~6 lines.',
      'Pair with max-width constraints for crisp reading measure.',
    ],
    donts: [
      'Do not apply balance to long body paragraphs (use pretty instead).',
      'Do not insert brittle hardcoded <br /> tags for responsive headlines.',
    ],
    codeSnippet: `h1, h2, h3 {
  text-wrap: balance;
}`,
    tags: ['typography', 'headlines', 'wrap', 'css'],
    source: SRC_T5,
  },
  {
    id: 'continuous-corners',
    title: 'Continuous corners',
    category: 'typography-forms',
    renderMode: 'css',
    origin: 'tiktok',
    summary: 'Smooth superellipse corners transition gradually from straight edges to curves without a sharp tangent snap.',
    whenToUse: 'App icons, hero product frames, and refined large cards.',
    prompt: 'Use smooth continuous squircle curvature (SVG clip/path or corner-shape: squircle where supported) selectively for featured icons and large frames.',
    timingSpec: 'Geometry comparison (zoomed 4×)',
    interactionHint: 'Toggle Standard vs Continuous',
    dos: [
      'Use continuous corners sparingly on hero icons and focal cards.',
      'Always keep crisp CSS border-radius as fallback.',
    ],
    donts: [
      'Do not wrap tiny 14px chips in custom SVG clip paths.',
      'Do not overuse chunky squircles on every inner nested element.',
    ],
    codeSnippet: `/* Modern progressive enhancement */
.icon-frame {
  border-radius: 26%;
  corner-shape: squircle;
}`,
    tags: ['corners', 'squircle', 'geometry', 'polish'],
    source: SRC_T5,
  },
  {
    id: 'one-time-code-autofill',
    title: 'One-time code autofill',
    category: 'typography-forms',
    renderMode: 'css',
    origin: 'tiktok',
    summary: 'Six-digit OTP input supports full paste, auto-advance, backspace retreat, and SMS autofill attributes.',
    whenToUse: '2FA verification, magic-link codes, and phone number confirmation.',
    prompt: 'Build an accessible 6-digit OTP input with inputMode="numeric", autoComplete="one-time-code", full-code paste splitting, auto-advance, and clean backspace retreat.',
    timingSpec: '0ms key navigation',
    interactionHint: 'Type digits or click Paste 482910',
    dos: [
      'Allow pasting a full 6-digit code into ANY box.',
      'Use inputMode="numeric" so mobile opens the number pad.',
    ],
    donts: [
      'Do not block paste events on security verification fields.',
      'Do not use type="number" (it adds spinner arrows and strips leading zeros).',
    ],
    codeSnippet: `<input type="text" inputMode="numeric" autoComplete="one-time-code" maxLength={1} />`,
    tags: ['forms', 'otp', 'autofill', 'mobile'],
    source: SRC_T5,
  },
  {
    id: 'idempotency-keys',
    title: 'Idempotency keys',
    category: 'typography-forms',
    renderMode: 'css',
    origin: 'tiktok',
    summary: 'Attaches a unique key to submit requests so double-clicks or retries never charge or duplicate twice.',
    whenToUse: 'Checkout buttons, payouts, bookings, and resource-creation forms.',
    prompt: 'Generate a client-side crypto.randomUUID() Idempotency-Key per checkout attempt and send it in request headers so rapid double-clicks or retries create only one record.',
    timingSpec: 'Deduplicated server key per intent',
    interactionHint: 'Double-click Pay rapidly',
    dos: [
      'Reuse the same key when retrying a timed-out identical request.',
      'Rotate the key only after success or when user changes the payload.',
    ],
    donts: [
      'Do not rely solely on disabling the button in the browser.',
      'Do not regenerate a brand-new UUID inside the retry loop.',
    ],
    codeSnippet: `const key = intentKeyRef.current ??= crypto.randomUUID();
await fetch('/api/charge', {
  method: 'POST',
  headers: { 'Idempotency-Key': key },
  body: JSON.stringify(payload),
});`,
    tags: ['forms', 'payments', 'reliability', 'api'],
    source: SRC_T5,
  },
  {
    id: 'concentric-border-radii',
    title: 'Concentric border radii',
    category: 'typography-forms',
    renderMode: 'css',
    origin: 'curated',
    summary: 'Matches nested radii using outerRadius = innerRadius + padding so curves look optically parallel.',
    whenToUse: 'Cards containing images, buttons inside toolbars, and inset modal frames.',
    prompt: 'Calculate nested border radii concentrically using outerRadius = innerRadius + padding so inner and outer arcs stay perfectly parallel.',
    timingSpec: 'outerR = innerR + pad',
    interactionHint: 'Drag padding slider',
    dos: [
      'Apply the formula whenever padding is smaller than ~24px.',
      'Keep CSS custom properties for inner/outer tokens.',
    ],
    donts: [
      'Do not use identical rounded-xl on both a padded outer card and its inner photo.',
      'Do not create pinch points where corners appear thicker in the diagonal.',
    ],
    codeSnippet: `.outer { --pad: 12px; --inner-r: 10px; padding: var(--pad); border-radius: calc(var(--inner-r) + var(--pad)); }
.inner { border-radius: var(--inner-r); }`,
    tags: ['geometry', 'radius', 'polish', 'layout'],
  },
  {
    id: 'optical-icon-alignment',
    title: 'Optical icon alignment',
    category: 'typography-forms',
    renderMode: 'css',
    origin: 'curated',
    summary: 'Nudges asymmetrical shapes like Play triangles slightly right so they look truly centered to the eye.',
    whenToUse: 'Play buttons, directional arrows inside circles, and chevron badges.',
    prompt: 'Optically align asymmetrical icons inside circular buttons (for example, shift a Play triangle ~2px right from its bounding box center).',
    timingSpec: 'Visual centroid vs box center',
    interactionHint: 'Toggle Optical vs Geometric',
    dos: [
      'Trust the visual center of mass over raw bounding box math.',
      'Verify alignment against a temporary crosshair grid.',
    ],
    donts: [
      'Do not blindly leave solid triangles mathematically centered; they always lean left.',
      'Do not apply random offsets to symmetrical icons like + or ×.',
    ],
    codeSnippet: `.play-icon { transform: translateX(2px); }`,
    tags: ['icons', 'alignment', 'optical', 'polish'],
  },
  {
    id: 'hairline-translucent-borders',
    title: 'Hairline translucent borders',
    category: 'typography-forms',
    renderMode: 'css',
    origin: 'curated',
    summary: 'Translucent box-shadow rings blend smoothly over light and tinted backgrounds without muddy edges.',
    whenToUse: 'Cards, image frames, popovers, and surface elevation.',
    prompt: 'Use crisp hairline translucent rings (box-shadow: 0 0 0 1px rgba(17,17,19,0.08)) instead of heavy solid opaque borders around images and cards.',
    timingSpec: '1px sub-pixel ring',
    interactionHint: 'Toggle Translucent vs Opaque',
    dos: [
      'Use low-alpha black in light mode and low-alpha white in dark mode.',
      'Combine with a whisper-soft vertical ambient shadow.',
    ],
    donts: [
      'Do not outline every UI element with #d4d4d8 or #9ca3af solid borders.',
      'Do not omit outlines on white images sitting on white backgrounds.',
    ],
    codeSnippet: `.card {
  box-shadow: 0 0 0 1px rgba(17, 17, 19, 0.08), 0 1px 2px rgba(17, 17, 19, 0.04);
}`,
    tags: ['borders', 'shadows', 'surface', 'polish'],
  },
  {
    id: 'blur-time-validation',
    title: 'Blur-time form validation',
    category: 'typography-forms',
    renderMode: 'css',
    origin: 'curated',
    summary: 'Waits to validate until the user leaves the field, then clears the error immediately as they fix it.',
    whenToUse: 'Email, URL, password, and structured input fields.',
    prompt: 'Validate inputs on blur (reward early, punish late): do not show red error messages while the user is still typing the first character, and clear errors on change once valid.',
    timingSpec: 'Validate on blur · Clear immediately on fix',
    interactionHint: 'Type email & click outside',
    dos: [
      'Keep validation messages short and actionable ("Enter a valid email").',
      'Always clear the error state the moment the input becomes valid.',
    ],
    donts: [
      'Do not scream "Invalid email" the instant a user types the letter "m".',
      'Do not clear the user text on submit failure.',
    ],
    codeSnippet: `const onBlur = () => { setTouched(true); setError(validate(value)); };
const onChange = (v: string) => { setValue(v); if (touched && error) setError(validate(v)); };`,
    tags: ['forms', 'validation', 'ux', 'errors'],
  },
  {
    id: 'auto-growing-textarea',
    title: 'Auto-growing textarea',
    category: 'typography-forms',
    renderMode: 'css',
    origin: 'curated',
    summary: 'Expands height cleanly as the user types multiple lines so content never hides behind tiny scrollbars.',
    whenToUse: 'Chat composers, comment boxes, notes, and prompt inputs.',
    prompt: 'Make this textarea auto-grow smoothly with content up to a sensible max-height (field-sizing: content with JS scrollHeight fallback).',
    timingSpec: 'Progressive CSS + scrollHeight fallback',
    interactionHint: 'Type or press Enter',
    dos: [
      'Set a max-height (e.g., 160px or 40vh) so long pastes stay navigable.',
      'Pair cleanly with Enter-to-submit or Shift+Enter for newlines.',
    ],
    donts: [
      'Do not ship fixed 2-row boxes for long prompt editors.',
      'Do not forget to shrink height when text is deleted.',
    ],
    codeSnippet: `el.style.height = 'auto';
el.style.height = Math.min(el.scrollHeight, 140) + 'px';`,
    tags: ['forms', 'textarea', 'composer', 'input'],
  },
  {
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
    source: SRC_T10,
  },
  {
    id: 'inline-click-to-rename',
    title: 'Inline click-to-rename',
    category: 'typography-forms',
    renderMode: 'css',
    origin: 'curated',
    summary: 'Clicking a document title swaps directly into an identically styled input — Enter saves, Escape reverts.',
    whenToUse: 'Projects, documents, folders, playlists, and workspace headers (Notion / Linear style).',
    prompt: 'Implement inline click-to-rename: render heading and input with identical font size/weight/padding so zero layout shift occurs; auto-select text on click, commit on Enter/blur, revert on Escape.',
    timingSpec: '0ms seamless swap',
    interactionHint: 'Click title to rename',
    dos: [
      'Reject blank whitespace-only names by reverting safely to the prior title.',
      'Show a subtle hover background tint so users discover editability.',
    ],
    donts: [
      'Do not shift adjacent icons vertically when switching into edit mode.',
      'Do not open a heavy modal dialog just to rename one short title.',
    ],
    codeSnippet: `onKeyDown={(e) => {
  if (e.key === 'Enter') commit();
  if (e.key === 'Escape') revert();
}}`,
    tags: ['forms', 'inline', 'rename', 'notion', 'linear'],
  },
  {
    id: 'cmd-enter-textarea-submit',
    title: '⌘/Ctrl+Enter textarea submit',
    category: 'typography-forms',
    renderMode: 'css',
    origin: 'curated',
    summary: 'Lets Enter insert normal newlines inside textareas while ⌘/Ctrl+Enter submits cleanly with a subtle keycap hint.',
    whenToUse: 'Comment boxes, issue descriptions, feedback forms, and multi-line prompt composers.',
    prompt: 'In multi-line <textarea> fields, keep Enter for newlines and bind (e.metaKey || e.ctrlKey) && e.key === "Enter" to submit the form, showing a matching ⌘↵ or Ctrl+↵ hint beside the button.',
    timingSpec: '0ms shortcut commit',
    interactionHint: 'Type & press ⌘/Ctrl+Enter',
    dos: [
      'Show platform-aware hint text (⌘↵ on Mac, Ctrl+↵ on Windows/Linux).',
      'Skip submission if the textarea is empty or already submitting.',
    ],
    donts: [
      'Do not hijack plain Enter inside long-form description boxes.',
      'Do not hide the visible Submit button for mouse or mobile users.',
    ],
    codeSnippet: `onKeyDown={(e) => {
  if ((e.metaKey || e.ctrlKey) && e.key === 'Enter') {
    e.preventDefault();
    submit();
  }
}}`,
    tags: ['forms', 'keyboard', 'textarea', 'vercel', 'desktop'],
  },
  {
    id: 'mobile-16px-no-zoom-input',
    title: '16px mobile input (no iOS zoom)',
    category: 'typography-forms',
    renderMode: 'css',
    origin: 'curated',
    summary: 'Keeps mobile form inputs at 16px minimum so iOS Safari never auto-zooms the viewport on focus.',
    whenToUse: 'Every mobile web input, search field, login screen, and checkout form.',
    prompt: 'Set font-size to at least 16px (text-base sm:text-sm) on mobile <input>, <select>, and <textarea> elements to prevent iOS Safari focus zoom without disabling pinch-to-zoom.',
    timingSpec: '16px floor on mobile (<640px)',
    interactionHint: 'Toggle 12px vs 16px',
    dos: [
      'Use text-base md:text-sm in Tailwind when desktop density needs 14px.',
      'Keep user-scalable enabled in viewport meta.',
    ],
    donts: [
      'Never add maximum-scale=1 or user-scalable=no to suppress zoom.',
      'Do not ship 12px–13px mobile login inputs.',
    ],
    codeSnippet: `<input className="text-[16px] sm:text-sm" type="email" spellCheck={false} />`,
    tags: ['forms', 'mobile', 'ios', 'safari', 'vercel', 'a11y'],
  },
  {
    id: 'dark-mode-elevation-ladder',
    title: 'Dark mode luminance ladder',
    category: 'typography-forms',
    renderMode: 'css',
    origin: 'curated',
    summary: 'Signals depth in dark UI by stepping higher surfaces lighter (#121212 → #1E1E1E → #2D2D2D → #383838) with white hairline rings.',
    whenToUse: 'Dark themes, dashboards, modals, command palettes, and developer tools.',
    prompt: 'Build dark-mode elevation by stepping surface lightness upward (Level 0 #121212, Level 1 #1E1E1E, Level 2 #2D2D2D, Level 3 #383838) with rgba(255,255,255,0.08-0.12) borders and #E4E4E7 body text.',
    timingSpec: '4 stepped luminance tiers',
    interactionHint: 'Toggle Flat #000 vs Ladder',
    dos: [
      'Lighten surfaces on hover in dark mode instead of darkening.',
      'Keep body text around 87% brightness (#E4E4E7) to prevent halation.',
    ],
    donts: [
      'Do not rely on black drop-shadows against pure #000000 canvases.',
      'Do not ship glaring #FFFFFF paragraphs across dark gray walls.',
    ],
    codeSnippet: `:root.dark {
  --lvl-0: #121212;
  --lvl-1: #1e1e1e;
  --lvl-2: #2d2d2d;
  --lvl-3: #383838;
  --border: rgba(255, 255, 255, 0.1);
}`,
    tags: ['dark-mode', 'oklch', 'surface', 'elevation', 'contrast'],
  },
  {
    id: 'concrete-proof-card',
    title: 'Concrete proof card (vs. emoji claims)',
    category: 'typography-forms',
    renderMode: 'css',
    origin: 'curated',
    summary: 'Replaces vague emoji bullet claims with one tight proof card of real tabular numbers, one specific CTA, and a quiet underlined link.',
    whenToUse: 'Hero trust modules, booking cards, pricing headers, and landing page summary blocks.',
    prompt: 'Replace generic emoji bullet claims ("Fast", "Secure", "Easy") with one compact proof card showing real tabular numbers, one concrete primary CTA label (44-48px tall), and at most one quiet underlined secondary link.',
    timingSpec: 'Static layout · tabular-nums metrics',
    interactionHint: 'Toggle Proof vs Emoji claims',
    dos: [
      'Use concrete verifiable figures (distance, price, capacity, dates).',
      'Name the exact action on the CTA ("See summer dates", not "Get Started").',
    ],
    donts: [
      'Do not list three emoji badges saying "10x faster · 99.9% · 24/7".',
      'Do not place two equally loud primary buttons inside the same proof card.',
    ],
    codeSnippet: `<div className="grid grid-cols-2 gap-3 tabular-nums">
  <div><strong>74 km</strong><span>Route</span></div>
  <div><strong>8 left</strong><span>Summer</span></div>
</div>`,
    tags: ['landing', 'copy', 'proof', 'cta', 'forms'],
  },
  {
    id: 'emotion-driven-captions',
    title: 'Emotion-driven kinetic captions',
    category: 'typography-forms',
    renderMode: 'css',
    origin: 'curated',
    summary: 'Shifts typography weight, scale, color, and cadence to mirror vocal stress instead of rendering flat monochrome subtitles.',
    whenToUse: 'Voice AI assistants, video editors, podcast clips, and expressive onboarding demos.',
    prompt: 'Style spoken captions dynamically from vocal delivery (pitch, emphasis, pacing): enlarge and weight stressed words, mute quiet words, and adapt tracking and tint per emotional tone rather than flat subtitles.',
    timingSpec: '180ms ease-out typographic shifts',
    interactionHint: 'Click tone pills',
    dos: [
      'Preserve high WCAG contrast even on whispered or muted caption words.',
      'Respect prefers-reduced-motion by disabling kinetic scaling/bounce.',
    ],
    donts: [
      'Do not shake or flash entire paragraphs continuously during playback.',
      'Do not rely solely on color tint to convey tone without scale/weight contrast.',
    ],
    codeSnippet: `/* Vary scale, weight, tracking, and tint by vocal emphasis */
.caption-stressed { font-weight: 700; transform: scale(1.12); letter-spacing: -0.02em; }`,
    tags: ['ai', 'typography', 'captions', 'voice', 'motion'],
  },
  {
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
  },
  {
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
  },
  {
    id: 'oklch-vs-rgb-gradient',
    title: 'OKLCH vs. RGB gradient interpolation',
    category: 'typography-forms',
    renderMode: 'css',
    origin: 'curated',
    summary: 'Interpolates color stops in OKLCH (in oklch) so complementary gradients stay vivid instead of passing through muddy gray.',
    whenToUse: 'Accent strips, brand visuals, status meters, and subtle UI highlights.',
    prompt: 'Specify perceptual OKLCH interpolation (linear-gradient(90deg in oklch, ...)) whenever blending two hues across opposite sides of the color wheel to eliminate dead gray midpoints.',
    timingSpec: 'CSS Color 4 · perceptual midpoint',
    interactionHint: 'Switch color pair',
    dos: [
      'Lower chroma subtly on long UI bars so gradients feel refined.',
      'Always provide an sRGB hex stop fallback automatically handled by modern engines.',
    ],
    donts: [
      'Do not blend pure blue to pure orange in default sRGB without checking the midpoint.',
      'Do not plaster loud rainbows across productivity screens.',
    ],
    codeSnippet: `.grad-vivid {
  background: linear-gradient(90deg in oklch, #2563eb, #f59e0b);
}`,
    tags: ['oklch', 'color', 'gradient', 'css', 'polish'],
  },
  {
    id: 'optical-cap-height-trim',
    title: 'Optical label centering (text-box-trim)',
    category: 'typography-forms',
    renderMode: 'css',
    origin: 'curated',
    summary: 'Trims invisible top/bottom font leading inside buttons and badges using text-box-trim so labels align on true cap-height.',
    whenToUse: 'Pill badges, buttons with icons, status tags, and compact toolbar labels.',
    prompt: 'Use CSS text-box-trim: trim-both; text-box-edge: cap alphabetic; on compact badges and buttons to remove unequal font leading and optically center text with icons.',
    timingSpec: 'CSS Inline Layout L3',
    interactionHint: 'Toggle Trim vs Default',
    dos: [
      'Test across both macOS and Windows system fonts to confirm balanced cap height.',
      'Apply on single-line badges/buttons rather than multi-line paragraphs.',
    ],
    donts: [
      'Do not add fragile negative margin hacks on every individual badge.',
    ],
    codeSnippet: `.badge {
  text-box-trim: trim-both;
  text-box-edge: cap alphabetic;
}`,
    tags: ['typography', 'alignment', 'optical', 'css', 'buttons'],
  },
  {
    id: 'rounded-gradient-border-area',
    title: 'Rounded gradient border (border-area)',
    category: 'typography-forms',
    renderMode: 'css',
    origin: 'curated',
    summary: 'Paints a smooth rounded gradient outline directly on the element without wrapper divs or broken square border-image corners.',
    whenToUse: 'Selected plan cards, single highlighted actions, and active input frames.',
    prompt: 'Avoid border-image (which breaks border-radius) and extra wrapper divs. Paint rounded gradient borders cleanly using background-clip: padding-box, border-box (or progressive background-clip: border-area).',
    timingSpec: 'Zero extra wrapper DOM',
    interactionHint: 'Toggle border-area vs border-image',
    dos: [
      'Keep the solid inner fill opaque so label contrast never drops.',
      'Include a crisp solid border fallback when gradients are unavailable.',
    ],
    donts: [
      'Do not use border-image on rounded cards; it renders harsh square corners.',
      'Do not put animated gradient borders on every card in a grid.',
    ],
    codeSnippet: `.ring-card {
  border: 2px solid transparent;
  border-radius: 14px;
  background:
    linear-gradient(var(--surface), var(--surface)) padding-box,
    linear-gradient(120deg in oklch, #2563eb, #0ea5e9) border-box;
}`,
    tags: ['borders', 'gradient', 'css', 'radius', 'polish'],
  },
];
