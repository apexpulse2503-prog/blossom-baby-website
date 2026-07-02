import { useMemo, useState } from 'react';
import { mediaCategories } from '../../media/categories';
import type { BaseMediaItem } from '../../media/types';
import { useInfiniteMedia } from '../../media/useInfiniteMedia';
import { tr } from '../../localization/runtime';
import MediaEmptyState from './MediaEmptyState';
import MediaSearchFilters from './MediaSearchFilters';
import EngagementActions from './EngagementActions';
import type { AbstractVisualVariant } from '../AbstractVisual';
import { ArrowRight, Clock3 } from 'lucide-react';
import MediaAssetVisual from './MediaAssetVisual';
import { resolveMediaAsset } from '../../media/assets';

type MediaCollectionProps<T extends BaseMediaItem> = {
  items: T[];
  infinite?: boolean;
};

export default function MediaCollection<T extends BaseMediaItem>({
  items,
  infinite = false,
}: MediaCollectionProps<T>) {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('');
  const filtered = useMemo(
    () =>
      items.filter(
        (item) =>
          (!category || item.category === category) &&
          (!query ||
            `${item.title} ${item.description} ${item.tags.join(' ')}`
              .toLowerCase()
              .includes(query.toLowerCase())),
      ),
    [category, items, query],
  );
  const { visibleItems, hasMore, loadMore, sentinelRef } = useInfiniteMedia(
    filtered,
    infinite ? 6 : Math.max(filtered.length, 1),
  );

  const visualFor = (item: BaseMediaItem): AbstractVisualVariant => {
    if (item.category === 'healthcare') return 'healthcare';
    if (item.category === 'baby-care' || item.category === 'sleep') return 'baby-room';
    if (item.category === 'family' || item.category === 'community') return 'family-garden';
    if (item.category === 'technology' || item.category === 'ai') return 'leia-signal';
    if (item.category === 'motherhood' || item.category === 'pregnancy') return 'community';
    return 'knowledge-library';
  };

  return (
    <>
      <MediaSearchFilters
        query={query}
        onQueryChange={setQuery}
        category={category}
        onCategoryChange={setCategory}
      />
      {visibleItems.length === 0 ? (
        <MediaEmptyState />
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {visibleItems.map((item) => {
            const articleBody = 'bodySource' in item ? String(item.bodySource) : '';
            const presentation = resolveMediaAsset(item);
            const statusLabel =
              presentation.state === 'coming-soon'
                ? tr('phase4.media.comingSoon')
                : presentation.state === 'planned-episode'
                  ? tr('phase4.media.comingSoon')
                  : presentation.state === 'ready'
                    ? tr('media.podcast.ready')
                    : tr('phase4.media.editorial');
            return (
              <article key={item.id} className="card-base group flex flex-col">
                <MediaAssetVisual item={item} fallback={visualFor(item)} className="h-44 sm:h-48" />
                <div className="p-6 flex flex-1 flex-col">
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                    <span className="section-tag">
                      {mediaCategories.find(({ id }) => id === item.category)?.label ?? item.category}
                    </span>
                    <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-text-muted">
                      <Clock3 size={13} />
                      {statusLabel}
                    </span>
                  </div>
                  <h3 className="font-serif text-2xl font-bold text-text-primary mb-3">
                    {item.title}
                  </h3>
                  <p className="text-text-secondary leading-relaxed">{item.description}</p>
                  {articleBody && (
                    <details className="mt-5 rounded-2xl bg-bg border border-primary/10 p-4">
                      <summary className="min-h-11 cursor-pointer list-none inline-flex items-center gap-2 text-sm font-semibold text-primary">
                        {tr('phase4.media.readOverview')}
                        <ArrowRight size={14} />
                      </summary>
                      <p className="pt-3 text-sm text-text-secondary leading-relaxed">{articleBody}</p>
                    </details>
                  )}
                  <EngagementActions engagement={item.engagement} />
                </div>
              </article>
            );
          })}
        </div>
      )}
      {infinite && <div ref={sentinelRef} className="h-px" aria-hidden="true" />}
      {hasMore && !infinite && (
        <div className="text-center mt-8">
          <button type="button" onClick={loadMore} className="btn-secondary">
            {tr('media.loadMore')}
          </button>
        </div>
      )}
    </>
  );
}
