import { Suspense, use } from 'react';
import type { CategoryId } from '../types/catalog';
import { loadDemos } from '../patterns/loadDemos';
import { LoadBoundary } from './LoadBoundary';

interface PatternDemoProps {
  id: string;
  category: CategoryId;
}

function DemoContent({ id, category }: PatternDemoProps) {
  const Demo = use(loadDemos(category))[id];
  return Demo ? <Demo /> : <span className="text-xs text-[var(--ink-subtle)]">Demo missing</span>;
}

export function PatternDemo({ id, category }: PatternDemoProps) {
  return (
    <LoadBoundary
      key={id}
      fallback={<span className="text-xs text-[var(--ink-muted)]">Demo did not load. Reload the page.</span>}
    >
      <Suspense fallback={null}>
        <DemoContent id={id} category={category} />
      </Suspense>
    </LoadBoundary>
  );
}
