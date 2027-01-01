import { SARAEVUPLOADS_10_WEB_ANIMATIONS } from '../../sources';
import type { CatalogItem } from '../../../types/catalog';

export const meta: CatalogItem = {
  id: 'scroll-reveal',
  title: 'Scroll reveal',
  category: 'spatial-motion',
  renderMode: 'css',
  origin: 'tiktok',
  summary: 'Sections fade and settle upward once when scrolled into view via IntersectionObserver.',
  whenToUse: 'Long landing pages, case studies, and editorial showcases.',
  prompt: 'Animate sections into view once using IntersectionObserver (threshold: 0.2): fade from opacity 0, translateY(14px) to rest and unobserve after reveal.',
  timingSpec: '380ms · cubic-bezier(0.22, 1, 0.36, 1)',
  interactionHint: 'Scroll & switch style',
  dos: [
    'Call observer.unobserve(entry.target) after revealing once.',
    'Keep travel short (10-16px) so content stays readable fast.',
  ],
  donts: [
    'Do not re-hide sections every time the user scrolls past.',
    'Do not hide above-the-fold hero content behind scroll observers.',
  ],
  codeSnippet: `const io = new IntersectionObserver((entries) => {
  for (const e of entries) if (e.isIntersecting) {
    e.target.dataset.visible = 'true';
    io.unobserve(e.target);
  }
}, { threshold: 0.2 });
/* @media (prefers-reduced-motion: reduce) { [data-reveal] { opacity: 1; transform: none; } } */`,
  tags: ['scroll', 'intersection-observer', 'reveal', 'landing'],
  source: SARAEVUPLOADS_10_WEB_ANIMATIONS,
};
