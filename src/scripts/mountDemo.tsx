import { createRoot } from 'react-dom/client';
import { PatternDemo } from '../components/PatternDemo';
import type { CategoryId } from '../types/catalog';

const stage = document.querySelector<HTMLElement>('[data-demo]');
if (stage?.dataset.demo) {
  createRoot(stage).render(<PatternDemo id={stage.dataset.demo} category={stage.dataset.category as CategoryId} />);
}
