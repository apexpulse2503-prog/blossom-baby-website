import { useEffect, useMemo, useRef, useState } from 'react';

export function useInfiniteMedia<T>(items: T[], pageSize = 6) {
  const [page, setPage] = useState(1);
  const sentinelRef = useRef<HTMLDivElement>(null);
  const visibleItems = useMemo(
    () => items.slice(0, page * pageSize),
    [items, page, pageSize],
  );

  const hasMore = visibleItems.length < items.length;

  useEffect(() => {
    const sentinel = sentinelRef.current;
    if (!sentinel || !hasMore || typeof IntersectionObserver === 'undefined') return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setPage((value) => value + 1);
      },
      { rootMargin: '300px' },
    );
    observer.observe(sentinel);
    return () => observer.disconnect();
  }, [hasMore]);

  return {
    visibleItems,
    hasMore,
    loadMore: () => setPage((value) => value + 1),
    reset: () => setPage(1),
    sentinelRef,
  };
}
