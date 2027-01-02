import { useEffect, useId, useState } from 'react';
import { useSlidingThumb } from '../hooks/useSlidingThumb';
import type { EcosystemResource, Industry, IndustryLookId, WebsiteEntry } from '../types/catalog';
import { moveWithArrows } from '../utils/moveWithArrows';
import { EcosystemView } from './EcosystemView';
import { IndustriesView } from './IndustriesView';
import { WebsitesView } from './WebsitesView';

export type ExploreSubTab = 'industries' | 'websites' | 'ecosystem';
const ORDER: ExploreSubTab[] = ['industries', 'websites', 'ecosystem'];

interface ExploreViewProps {
  industries: Industry[];
  websites: WebsiteEntry[];
  ecosystem: EcosystemResource[];
  initialSubTab?: ExploreSubTab;
  onSubTabChange?: (sub: ExploreSubTab) => void;
  focusedIndustryId?: string | null;
  brandIndustryId?: string | null;
  brandLook?: IndustryLookId;
  onUseIndustry: (industry: Industry, look: IndustryLookId) => void;
  focusedWebsiteId?: string | null;
  focusedEcosystemId?: string | null;
  selectedWebsiteIds?: Set<string>;
  onToggleBrandWebsite?: (id: string) => void;
  onOpenPattern: (id: string) => void;
}

export function ExploreView({
  industries,
  websites,
  ecosystem,
  initialSubTab = 'industries',
  onSubTabChange,
  focusedIndustryId,
  brandIndustryId,
  brandLook,
  onUseIndustry,
  focusedWebsiteId,
  focusedEcosystemId,
  selectedWebsiteIds,
  onToggleBrandWebsite,
  onOpenPattern,
}: ExploreViewProps) {
  const [subTab, setSubTab] = useState<ExploreSubTab>(initialSubTab);
  const tabsId = useId();
  const [subMotion, setSubMotion] = useState<{ dir: -1 | 0 | 1; seq: number }>({ dir: 0, seq: 0 });
  const { containerRef, itemRefs, thumb } = useSlidingThumb<ExploreSubTab, HTMLDivElement>(subTab, true);

  const show = (next: ExploreSubTab) => {
    if (next === subTab) return;
    const dir = ORDER.indexOf(next) > ORDER.indexOf(subTab) ? 1 : -1;
    setSubMotion((m) => ({ dir, seq: m.seq + 1 }));
    setSubTab(next);
  };

  // Search and links can open another sub-view while this one is on screen.
  useEffect(() => {
    show(initialSubTab);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [initialSubTab]);

  const tabs: Record<ExploreSubTab, [label: string, count: number]> = {
    industries: ['Templates', industries.length],
    websites: ['Websites', websites.length],
    ecosystem: ['Tools', ecosystem.length],
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-center sm:justify-start">
        <div
          ref={containerRef}
          role="tablist"
          onKeyDown={moveWithArrows}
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
          {ORDER.map((id) => (
            <button
              key={id}
              ref={(el) => {
                itemRefs.current[id] = el;
              }}
              type="button"
              role="tab"
              id={`${tabsId}-${id}`}
              aria-selected={subTab === id}
              aria-controls={subTab === id ? `${tabsId}-panel` : undefined}
              tabIndex={subTab === id ? 0 : -1}
              onClick={() => {
                show(id);
                onSubTabChange?.(id);
              }}
              className={`relative z-10 px-4 py-1.5 rounded-full text-[12.5px] font-medium whitespace-nowrap transition-colors cursor-pointer ${
                subTab === id ? 'text-[var(--ink)]' : 'text-[var(--ink-muted)] hover:text-[var(--ink)]'
              }`}
            >
              {tabs[id][0]} <span className="tabular-nums ml-0.5">{tabs[id][1]}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="overflow-x-clip">
        <div
          key={`${subTab}-${subMotion.seq}`}
          role="tabpanel"
          id={`${tabsId}-panel`}
          aria-labelledby={`${tabsId}-${subTab}`}
          className={subMotion.seq === 0 ? undefined : subMotion.dir > 0 ? 'page-scroll-sub-next' : 'page-scroll-sub-prev'}
        >
          {subTab === 'industries' && (
            <IndustriesView industries={industries} focusedIndustryId={focusedIndustryId} brandIndustryId={brandIndustryId} brandLook={brandLook} onUseIndustry={onUseIndustry} />
          )}
          {subTab === 'websites' && (
            <WebsitesView
              websites={websites}
              focusedWebsiteId={focusedWebsiteId}
              selectedWebsiteIds={selectedWebsiteIds}
              onToggleBrandWebsite={onToggleBrandWebsite}
              onOpenPattern={onOpenPattern}
            />
          )}
          {subTab === 'ecosystem' && <EcosystemView resources={ecosystem} focusedEcosystemId={focusedEcosystemId} />}
        </div>
      </div>
    </div>
  );
}
