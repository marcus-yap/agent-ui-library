import type { CatalogItem } from '../../../types/catalog';

export const meta: CatalogItem = {
  id: 'priority-plus-tabs',
  title: 'Tabs that overflow into a More menu',
  category: 'navigation-ergonomics',
  renderMode: 'css',
  origin: 'curated',
  summary: 'Tabs that do not fit move into a More menu. Choosing one there brings it back into the row, selected.',
  whenToUse: 'Section tabs with five or more items, translated labels, or a container that people can resize.',
  prompt: 'Build a tab row that moves the tabs that do not fit into a "More" menu. Measure every tab in a hidden copy, and recalculate with ResizeObserver. Keep the tabs in their fixed order and show as many as fit, with room for the More button. The active tab must always be visible: if it would be hidden, give it the last visible place. Use role="tablist" with role="tab" buttons. Only the active tab is in the tab order. Left and Right move and select with wrap-around, and Home and End go to the first and last visible tab. The More button sits beside the tablist, not inside it, with aria-haspopup="menu" and aria-expanded. Its menu uses role="menu" and role="menuitem". Opening it focuses the first item, Up and Down move with wrap-around, Enter selects, and Escape closes it and returns focus to the button. After a choice, close the menu and move focus to the promoted tab. Remove the More button when every tab fits. Do not change the font weight of the active tab, because that changes its width.',
  timingSpec: '0ms refit on resize · 150ms tab color · 180ms menu fade',
  interactionHint: 'Drag the width slider, pick from More',
  dos: [
    'Order the tabs by how often people use them, so the rare ones move first.',
    'Show a count or a dot on More when a hidden tab has something new.',
    'Measure again after web fonts load.',
  ],
  donts: [
    'Do not wrap tabs onto a second row. The rows swap places and people lose track.',
    'Do not leave the active tab hidden inside the menu.',
    'Do not put the More button inside the tablist. It is not a tab.',
  ],
  codeSnippet: `import { useLayoutEffect, useRef, useState, type RefObject } from 'react';

const sum = (list: number[]) => list.reduce((a, b) => a + b, 0);

/** How many tabs fit, with room for the More button and for the active tab. */
export function countThatFit(widths: number[], more: number, space: number, active: number) {
  if (sum(widths) <= space) return widths.length;
  let n = widths.length - 1;
  const needed = () =>
    more + (active < n ? sum(widths.slice(0, n)) : sum(widths.slice(0, n - 1)) + widths[active]);
  while (n > 1 && needed() > space) n -= 1;
  return n;
}

/** ruler: a hidden row with every tab, then the More button, in the same styles as the real ones. */
export function usePriorityTabs(
  tabs: string[], active: string, row: RefObject<HTMLElement | null>, ruler: RefObject<HTMLElement | null>,
) {
  const [count, setCount] = useState(tabs.length);

  useLayoutEffect(() => {
    const fit = () => {
      if (!row.current || !ruler.current) return;
      const widths = Array.from(ruler.current.children, (el) => (el as HTMLElement).offsetWidth);
      const more = widths.pop() ?? 0;
      setCount(countThatFit(widths, more, row.current.clientWidth, tabs.indexOf(active)));
    };
    fit();
    const observer = new ResizeObserver(fit);
    if (row.current) observer.observe(row.current);
    return () => observer.disconnect();
  }, [tabs, active, row, ruler]);

  let visible = tabs.slice(0, count);
  if (!visible.includes(active)) visible = [...visible.slice(0, -1), active]; // promote the active tab
  return { visible, overflow: tabs.filter((tab) => !visible.includes(tab)) };
}

export function useTabFocus() {
  const list = useRef<HTMLDivElement>(null);
  /** Call after a menu choice has rendered, so focus lands on the promoted tab. */
  const focusActive = () => list.current?.querySelector<HTMLElement>('[aria-selected="true"]')?.focus();
  return { list, focusActive };
}
/*
<div ref={row}>
  <div ref={list} role="tablist" aria-label="Project sections">visible.map → <button role="tab" …></div>
  {overflow.length > 0 && <button aria-haspopup="menu" aria-expanded={open}>More</button>}   // outside the tablist
  <div ref={ruler} aria-hidden="true" style={{ position: 'absolute', visibility: 'hidden', height: 0, overflow: 'hidden', display: 'flex' }}>…</div>
</div>
*/`,
  tags: ['navigation', 'tabs', 'overflow', 'responsive', 'menu', 'keyboard'],
  platforms: ['web', 'desktop'],
  useCases: ['saas-dashboard', 'desktop-tool'],
  whyItWorks:
    'A sideways-scrolling tab row hides items with no hint that they exist. A More button says that there is more, keeps the common tabs one click away, and uses all the space there is.',
  implementationGuide:
    'Web: run the first measurement in a layout effect, so the row does not flicker. If each tab is a page with its own URL, use links in a <nav> with aria-current="page" instead of tab roles. Phones: a scrolling row with a half-cut last tab is a fair alternative. iOS adds a More tab by itself after five.',
  accessibilityNotes:
    'A tablist can contain only tabs, so the More button must be outside it. Hide the measuring copy from assistive technology and keep buttons out of it. Return focus to a visible element each time: the button after Escape, or the tab after a choice.',
  realWorldExamples: ['GitHub repository navigation'],
};
