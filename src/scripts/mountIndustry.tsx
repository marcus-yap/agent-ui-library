import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { createRoot } from 'react-dom/client';
import { industryColors, industryDesignUrl, industryLookLines, industryPrompt } from '../brand/industry';
import { INDUSTRIES } from '../data/industries';
import { isLookId, withLook } from '../data/industryLooks';
import { IndustryPreview } from '../industries/IndustryPreview';
import { LookSwitcher } from '../industries/LookSwitcher';
import type { Industry, IndustryLookId } from '../types/catalog';

const item = (...parts: (string | Node)[]) => {
  const li = document.createElement('li');
  li.append(...parts);
  return li;
};

/** The prompt and the look section are static HTML, so that they work without JavaScript. Write the new look into them. */
function updatePage(base: Industry, lookId: IndustryLookId) {
  const industry = withLook(base, lookId);
  const stage = document.querySelector<HTMLElement>('[data-industry]');
  if (stage) stage.style.background = industry.look.colors.bg;
  document.querySelector('[data-industry-prompt] code')?.replaceChildren(industryPrompt(industry));
  document.querySelector('[data-design-link]')?.setAttribute('href', industryDesignUrl(industry, lookId));
  document.querySelector('.industry-colors')?.replaceChildren(
    ...industryColors(industry).map(([name, hex]) => {
      const swatch = Object.assign(document.createElement('span'), { ariaHidden: 'true' });
      swatch.style.background = hex;
      return item(swatch, `${name} `, Object.assign(document.createElement('code'), { textContent: hex }));
    }),
  );
  document.querySelector('.industry-look-lines')?.replaceChildren(...industryLookLines(industry).map((line) => item(line)));
}

function Template({ industry, switcher }: { industry: Industry; switcher: Element }) {
  const [lookId, setLookId] = useState<IndustryLookId>(() => {
    const wanted = new URLSearchParams(window.location.search).get('look');
    return isLookId(wanted) ? wanted : industry.defaultLook;
  });
  useEffect(() => updatePage(industry, lookId), [industry, lookId]);
  const choose = (next: IndustryLookId) => {
    setLookId(next);
    const url = new URL(window.location.href);
    if (next === industry.defaultLook) url.searchParams.delete('look');
    else url.searchParams.set('look', next);
    window.history.replaceState(window.history.state, '', url);
  };
  return (
    <>
      {createPortal(<LookSwitcher name={industry.name} value={lookId} onChange={choose} />, switcher)}
      <IndustryPreview industry={industry} lookId={lookId} />
    </>
  );
}

const stage = document.querySelector<HTMLElement>('[data-industry]');
const switcher = document.querySelector('[data-industry-looks]');
const industry = INDUSTRIES.find((entry) => entry.id === stage?.dataset.industry);
if (stage && switcher && industry) createRoot(stage).render(<Template industry={industry} switcher={switcher} />);
