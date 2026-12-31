import { useEffect, useState } from 'react';
import type { EcosystemResource, WebsiteEntry } from '../types/catalog';
import { WebsitesView } from './WebsitesView';
import { EcosystemView } from './EcosystemView';

export type ExploreSubTab = 'websites' | 'ecosystem';

interface ExploreViewProps {
  websites: WebsiteEntry[];
  ecosystem: EcosystemResource[];
  initialSubTab?: ExploreSubTab;
  onSubTabChange?: (sub: ExploreSubTab) => void;
  onOpenPattern: (id: string) => void;
}

export function ExploreView({
  websites,
  ecosystem,
  initialSubTab = 'websites',
  onSubTabChange,
  onOpenPattern,
}: ExploreViewProps) {
  const [subTab, setSubTab] = useState<ExploreSubTab>(initialSubTab);

  useEffect(() => {
    setSubTab(initialSubTab);
  }, [initialSubTab]);

  const switchSub = (next: ExploreSubTab) => {
    setSubTab(next);
    onSubTabChange?.(next);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-center sm:justify-start">
        <div
          role="tablist"
          aria-label="Explore sections"
          className="inline-flex items-center p-[3px] rounded-full bg-[var(--surface-subtle)]"
        >
          <button
            type="button"
            role="tab"
            aria-selected={subTab === 'websites'}
            onClick={() => switchSub('websites')}
            className={`px-4 py-1.5 rounded-full text-[12.5px] font-medium whitespace-nowrap transition-colors cursor-pointer ${
              subTab === 'websites'
                ? 'bg-[var(--surface)] dark:bg-[#3a3a3c] text-[var(--ink)] shadow-sm'
                : 'text-[var(--ink-muted)] hover:text-[var(--ink)]'
            }`}
          >
            Great Websites <span className="opacity-65 tabular-nums ml-0.5">{websites.length}</span>
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={subTab === 'ecosystem'}
            onClick={() => switchSub('ecosystem')}
            className={`px-4 py-1.5 rounded-full text-[12.5px] font-medium whitespace-nowrap transition-colors cursor-pointer ${
              subTab === 'ecosystem'
                ? 'bg-[var(--surface)] dark:bg-[#3a3a3c] text-[var(--ink)] shadow-sm'
                : 'text-[var(--ink-muted)] hover:text-[var(--ink)]'
            }`}
          >
            Tools &amp; Skills <span className="opacity-65 tabular-nums ml-0.5">{ecosystem.length}</span>
          </button>
        </div>
      </div>

      {subTab === 'websites' ? (
        <WebsitesView websites={websites} onOpenPattern={onOpenPattern} />
      ) : (
        <EcosystemView resources={ecosystem} />
      )}
    </div>
  );
}
