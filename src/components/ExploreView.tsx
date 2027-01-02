import { useEffect, useState } from 'react';
import { useSlidingThumb } from '../hooks/useSlidingThumb';
import type { EcosystemResource, WebsiteEntry } from '../types/catalog';
import { WebsitesView } from './WebsitesView';
import { EcosystemView } from './EcosystemView';

export type ExploreSubTab = 'websites' | 'ecosystem';

interface ExploreViewProps {
  websites: WebsiteEntry[];
  ecosystem: EcosystemResource[];
  initialSubTab?: ExploreSubTab;
  onSubTabChange?: (sub: ExploreSubTab) => void;
  focusedWebsiteId?: string | null;
  focusedEcosystemId?: string | null;
  selectedWebsiteIds?: Set<string>;
  onToggleBrandWebsite?: (id: string) => void;
  onOpenPattern: (id: string) => void;
}

export function ExploreView({
  websites,
  ecosystem,
  initialSubTab = 'websites',
  onSubTabChange,
  focusedWebsiteId,
  focusedEcosystemId,
  selectedWebsiteIds,
  onToggleBrandWebsite,
  onOpenPattern,
}: ExploreViewProps) {
  const [subTab, setSubTab] = useState<ExploreSubTab>(initialSubTab);
  const [subMotion, setSubMotion] = useState<{ dir: -1 | 0 | 1; seq: number }>({ dir: 0, seq: 0 });
  const { containerRef, itemRefs, thumb } = useSlidingThumb<ExploreSubTab, HTMLDivElement>(subTab, true);

  useEffect(() => {
    setSubTab((prev) => {
      if (prev === initialSubTab) return prev;
      const dir: -1 | 1 = initialSubTab === 'ecosystem' ? 1 : -1;
      setSubMotion((m) => ({ dir, seq: m.seq + 1 }));
      return initialSubTab;
    });
  }, [initialSubTab]);

  const switchSub = (next: ExploreSubTab) => {
    if (next === subTab) return;
    const dir: -1 | 1 = next === 'ecosystem' ? 1 : -1;
    setSubMotion((m) => ({ dir, seq: m.seq + 1 }));
    setSubTab(next);
    onSubTabChange?.(next);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-center sm:justify-start">
        <div
          ref={containerRef}
          role="tablist"
          aria-label="Explore sections"
          className="relative inline-flex items-center p-[3px] rounded-full bg-[var(--surface-subtle)]"
        >
          <span
            aria-hidden="true"
            className="pointer-events-none absolute top-[3px] bottom-[3px] left-0 rounded-full bg-[var(--surface)] dark:bg-[#3a3a3c] shadow-sm transition-[transform,width,opacity] duration-[240ms] ease-[cubic-bezier(0.22,1,0.36,1)]"
            style={{
              transform: `translateX(${thumb.left}px)`,
              width: thumb.width,
              opacity: thumb.width > 0 ? 1 : 0,
            }}
          />
          <button
            ref={(el) => {
              itemRefs.current.websites = el;
            }}
            type="button"
            role="tab"
            aria-selected={subTab === 'websites'}
            onClick={() => switchSub('websites')}
            className={`relative z-10 px-4 py-1.5 rounded-full text-[12.5px] font-medium whitespace-nowrap transition-colors cursor-pointer ${
              subTab === 'websites'
                ? 'text-[var(--ink)]'
                : 'text-[var(--ink-muted)] hover:text-[var(--ink)]'
            }`}
          >
            Websites <span className="tabular-nums ml-0.5">{websites.length}</span>
          </button>
          <button
            ref={(el) => {
              itemRefs.current.ecosystem = el;
            }}
            type="button"
            role="tab"
            aria-selected={subTab === 'ecosystem'}
            onClick={() => switchSub('ecosystem')}
            className={`relative z-10 px-4 py-1.5 rounded-full text-[12.5px] font-medium whitespace-nowrap transition-colors cursor-pointer ${
              subTab === 'ecosystem'
                ? 'text-[var(--ink)]'
                : 'text-[var(--ink-muted)] hover:text-[var(--ink)]'
            }`}
          >
            Tools <span className="tabular-nums ml-0.5">{ecosystem.length}</span>
          </button>
        </div>
      </div>

      <div className="overflow-x-clip">
        <div
          key={`${subTab}-${subMotion.seq}`}
          className={
            subMotion.seq === 0
              ? undefined
              : subMotion.dir > 0
              ? 'page-scroll-sub-next'
              : 'page-scroll-sub-prev'
          }
        >
          {subTab === 'websites' ? (
            <WebsitesView
              websites={websites}
              focusedWebsiteId={focusedWebsiteId}
              selectedWebsiteIds={selectedWebsiteIds}
              onToggleBrandWebsite={onToggleBrandWebsite}
              onOpenPattern={onOpenPattern}
            />
          ) : (
            <EcosystemView
              resources={ecosystem}
              focusedEcosystemId={focusedEcosystemId}
            />
          )}
        </div>
      </div>
    </div>
  );
}
