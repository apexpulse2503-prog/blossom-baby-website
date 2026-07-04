import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

const revealSelector = [
  'main section',
  '.card-base',
  '[data-motion-card]',
  '[data-motion-reveal]',
].join(',');

export default function MotionExperience() {
  const { pathname } = useLocation();

  useEffect(() => {
    const root = document.documentElement;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    root.classList.add('experience-ready');

    if (reducedMotion || typeof IntersectionObserver === 'undefined') return;

    root.classList.add('motion-enabled');
    const observed = new WeakSet<Element>();
    const counters = new WeakSet<Element>();

    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add('is-visible');
          revealObserver.unobserve(entry.target);
        });
      },
      { rootMargin: '0px 0px -7% 0px', threshold: 0.08 },
    );

    const counterObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const element = entry.target as HTMLElement;
          const target = Number(element.dataset.count);
          if (!Number.isFinite(target)) return;
          const startedAt = performance.now();
          const duration = 900;
          const update = (now: number) => {
            const progress = Math.min((now - startedAt) / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            element.textContent = String(Math.round(target * eased));
            if (progress < 1) requestAnimationFrame(update);
          };
          requestAnimationFrame(update);
          counterObserver.unobserve(element);
        });
      },
      { threshold: 0.55 },
    );

    const register = (scope: ParentNode = document) => {
      const candidates = [
        ...(scope instanceof Element && scope.matches(revealSelector) ? [scope] : []),
        ...scope.querySelectorAll(revealSelector),
      ];
      candidates.forEach((element, index) => {
        if (observed.has(element)) return;
        if (element.matches('main > section:first-child, .home-page > section:first-child, #hero')) return;
        observed.add(element);
        element.classList.add('motion-reveal');
        if (element.matches('.card-base, [data-motion-card]')) {
          (element as HTMLElement).style.setProperty('--reveal-delay', `${Math.min(index % 4, 3) * 65}ms`);
        }
        revealObserver.observe(element);
      });
      scope.querySelectorAll<HTMLElement>('[data-count]').forEach((element) => {
        if (counters.has(element)) return;
        counters.add(element);
        counterObserver.observe(element);
      });
    };

    const frame = requestAnimationFrame(() => register());
    const mutationObserver = new MutationObserver((mutations) => {
      mutations.forEach((mutation) => {
        mutation.addedNodes.forEach((node) => {
          if (node instanceof HTMLElement) register(node);
        });
      });
    });
    const main = document.querySelector('main');
    if (main) mutationObserver.observe(main, { childList: true, subtree: true });

    return () => {
      cancelAnimationFrame(frame);
      mutationObserver.disconnect();
      revealObserver.disconnect();
      counterObserver.disconnect();
      root.classList.remove('motion-enabled');
    };
  }, [pathname]);

  return null;
}
