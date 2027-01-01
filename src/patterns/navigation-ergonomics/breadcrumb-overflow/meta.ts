import type { CatalogItem } from '../../../types/catalog';

export const meta: CatalogItem = {
  id: 'breadcrumb-overflow',
  title: 'Breadcrumb that collapses in the middle',
  category: 'navigation-ergonomics',
  renderMode: 'css',
  origin: 'curated',
  summary: 'When a path is too long, the middle levels fold into a “…” menu. The first and the current level stay visible.',
  whenToUse: 'File browsers, docs, admin panels, and shops with four or more levels in a narrow header.',
  prompt: 'Build a breadcrumb that never wraps and never scrolls sideways. Use <nav aria-label="Breadcrumb"> with an ordered list of links. The last item is the current page: plain text with aria-current="page", not a link. Measure the real width of every level in a hidden copy, and watch the container with ResizeObserver. When the path does not fit, hide levels after the first one, from left to right, until the rest fits, and put a "…" button in their place. Always keep the first level and the current one. If those two still do not fit, cut the current name with an ellipsis and give the full name in a title. The button is named "Show 2 hidden levels", has aria-expanded, and is at least 24×24px. It opens a list of the hidden links in path order. Opening moves focus to the first link, Tab moves through them, Escape closes the list and returns focus to the button, and a click outside closes it. Separators are decorative and hidden from screen readers. Do the first measurement before paint, so the path does not flicker.',
  timingSpec: '0ms refit on resize · 180ms menu fade',
  interactionHint: 'Drag the width slider, open the … menu',
  dos: [
    'Measure the real labels. Names differ in length and language.',
    'Keep the hidden levels as real links, so people can open them in a new tab.',
    'Keep the direct parent visible for as long as there is room.',
  ],
  donts: [
    'Do not hide the current page or the first level.',
    'Do not collapse at a fixed number of levels when there is space for all of them.',
    'Do not cut every level to a few letters. Nobody can read "Cli… / Nor… / Bra…".',
  ],
  codeSnippet: `import { useLayoutEffect, useRef, useState } from 'react';

type Crumb = { label: string; href: string };

export function Breadcrumb({ items }: { items: Crumb[] }) {
  const nav = useRef<HTMLElement>(null);
  const ruler = useRef<HTMLDivElement>(null);
  const menu = useRef<HTMLDetailsElement>(null);
  const [hide, setHide] = useState(0);

  useLayoutEffect(() => {
    const fit = () => {
      if (!nav.current || !ruler.current) return;
      const [more, ...widths] = Array.from(ruler.current.children, (el) => (el as HTMLElement).offsetWidth);
      let used = widths.reduce((a, b) => a + b, 0);
      let n = 0;
      // Hide levels after the first. Keep the first and the current level.
      while (used + (n ? more : 0) > nav.current.clientWidth && n < widths.length - 2) used -= widths[++n];
      setHide(n);
    };
    fit();
    const observer = new ResizeObserver(fit);
    observer.observe(nav.current!);
    return () => observer.disconnect();
  }, [items]);

  const last = items.length - 1;
  return (
    <nav ref={nav} aria-label="Breadcrumb" className="breadcrumb">
      <ol>
        {items.map((item, i) => {
          if (i > 1 && i <= hide) return null;
          if (i === 1 && hide > 0) {
            return (
              <li key="more">
                <details ref={menu} onKeyDown={(e) => {
                  if (e.key !== 'Escape' || !menu.current) return;
                  menu.current.open = false;
                  menu.current.querySelector('summary')?.focus();
                }}>
                  <summary aria-label={\`Show \${hide} hidden levels\`}>…</summary>
                  <ul>{items.slice(1, hide + 1).map((h) => <li key={h.href}><a href={h.href}>{h.label}</a></li>)}</ul>
                </details>
              </li>
            );
          }
          return (
            <li key={item.href}>
              {i === last ? <span aria-current="page">{item.label}</span> : <a href={item.href}>{item.label}</a>}
            </li>
          );
        })}
      </ol>
      <div ref={ruler} className="ruler" aria-hidden="true">
        <span className="crumb">…</span>
        {items.map((item) => <span key={item.href} className="crumb">{item.label}</span>)}
      </div>
    </nav>
  );
}
/*
.breadcrumb { position: relative; }
.breadcrumb ol { display: flex; margin: 0; padding: 0; list-style: none; white-space: nowrap; }
.breadcrumb ol > li, .crumb { flex: none; padding-right: 20px; }   // 20px holds the separator
.breadcrumb ol > li:last-child { flex: 0 1 auto; min-width: 0; overflow: hidden; text-overflow: ellipsis; }
.breadcrumb details { position: relative; }
.breadcrumb details > ul { position: absolute; top: 100%; left: 0; z-index: 10; }
.breadcrumb summary { list-style: none; cursor: pointer; }
.ruler { position: absolute; visibility: hidden; height: 0; overflow: hidden; display: flex; }
*/`,
  tags: ['navigation', 'breadcrumb', 'overflow', 'responsive', 'menu', 'truncation'],
  platforms: ['web', 'desktop'],
  useCases: ['saas-dashboard', 'desktop-tool'],
  whyItWorks:
    'People use a breadcrumb for two things: to see where they are and to go up one level or back to the top. Folding the middle keeps both and gives up only the levels that matter least.',
  implementationGuide:
    'Web: measure with offsetWidth in a layout effect, and add the width of the "…" button only when something is hidden. Render the full path on the server, so it works before JavaScript loads. On phones, a single "‹ Parent" link is often better than a full path.',
  accessibilityNotes:
    'The "…" list holds ordinary links, so do not use role="menu", which promises arrow keys. Use a simple disclosure. Hide the measuring copy with visibility: hidden and aria-hidden, and put no links in it. Do not use the title attribute as the only way to read a cut name on touch screens.',
  realWorldExamples: ['Windows File Explorer'],
};
