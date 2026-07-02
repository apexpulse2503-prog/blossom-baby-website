import { useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import { analyticsService } from './service';

const repeatVisitKey = 'blossom-visit-count';

export default function GlobalAnalytics() {
  const location = useLocation();
  const sessionStartedAt = useRef<number | null>(null);
  const previousPath = useRef<string | null>(null);

  useEffect(() => {
    analyticsService.track('page_view', {
      title: document.title,
      previousPath: previousPath.current,
    });
    if (location.pathname.includes('/knowledge')) {
      analyticsService.track('knowledge_usage', { action: 'page-opened' });
    }
    previousPath.current = location.pathname;
  }, [location.pathname]);

  useEffect(() => {
    sessionStartedAt.current = performance.now();
    try {
      const visits = Number(localStorage.getItem(repeatVisitKey) ?? '0') + 1;
      localStorage.setItem(repeatVisitKey, String(visits));
      if (visits > 1) analyticsService.track('repeat_visit', { visits });
    } catch {
      // Analytics remains functional when browser storage is unavailable.
    }

    const trackedDepths = new Set<number>();
    const onScroll = () => {
      const height = document.documentElement.scrollHeight - window.innerHeight;
      if (height <= 0) return;
      const depth = Math.round((window.scrollY / height) * 100);
      [25, 50, 75, 100].forEach((threshold) => {
        if (depth >= threshold && !trackedDepths.has(threshold)) {
          trackedDepths.add(threshold);
          analyticsService.track('scroll_depth', { depth: threshold });
        }
      });
    };
    const onClick = (event: MouseEvent) => {
      const target = (event.target as HTMLElement).closest<HTMLElement>('a,button');
      if (!target) return;
      const label = target.textContent?.trim().slice(0, 120) || target.getAttribute('aria-label');
      const destination = target instanceof HTMLAnchorElement ? target.href : undefined;
      if (
        target instanceof HTMLAnchorElement &&
        (target.hasAttribute('download') ||
          /\.(pdf|csv|xlsx?|docx?|zip)(?:$|\?)/i.test(target.href))
      ) {
        analyticsService.track('download', { label, destination });
      }
      const explicitEvent = target.dataset.analyticsEvent;
      analyticsService.track(
        explicitEvent === 'hero_cta_click'
          ? 'hero_cta_click'
          : target.classList.contains('btn-primary')
            ? 'cta_click'
            : 'button_click',
        { label, destination },
      );
    };
    const onPageHide = () => {
      analyticsService.track('session_duration', {
        seconds: Math.round(
          (performance.now() - (sessionStartedAt.current ?? performance.now())) / 1000,
        ),
      });
      analyticsService.track('exit_page');
      void analyticsService.flush();
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    document.addEventListener('click', onClick, true);
    window.addEventListener('pagehide', onPageHide);
    return () => {
      window.removeEventListener('scroll', onScroll);
      document.removeEventListener('click', onClick, true);
      window.removeEventListener('pagehide', onPageHide);
    };
  }, []);

  return null;
}
