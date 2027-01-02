import { createRoot } from 'react-dom/client';
import { INDUSTRIES } from '../data/industries';
import { IndustryPreview } from '../industries/IndustryPreview';

const stage = document.querySelector<HTMLElement>('[data-industry]');
const industry = INDUSTRIES.find((item) => item.id === stage?.dataset.industry);
if (stage && industry) createRoot(stage).render(<IndustryPreview industry={industry} />);
