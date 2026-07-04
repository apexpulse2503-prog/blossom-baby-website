import { lazy, startTransition, Suspense, useEffect, useState, type ReactNode } from 'react';
import Hero from '../components/Hero';
import { tr } from '../localization/runtime';

const HomeBelowFold = lazy(() => import('../components/HomeBelowFold'));

function HomeLoadingPreview() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-white via-bg to-primary/5 px-4 py-20" role="status" aria-live="polite">
      <span className="sr-only">{tr('system.loading')}</span>
      <div className="max-w-7xl mx-auto">
        <div className="h-5 w-32 rounded-full skeleton-premium mx-auto mb-6" />
        <div className="h-10 sm:h-14 max-w-xl rounded-3xl skeleton-premium mx-auto mb-4" />
        <div className="h-4 max-w-md rounded-full skeleton-premium mx-auto mb-12" />
        <div className="grid sm:grid-cols-3 gap-5">
          {[0, 1, 2].map((item) => (
            <div key={item} className="min-h-56 rounded-3xl border border-white/80 bg-white/75 shadow-card p-6">
              <div className="h-11 w-11 rounded-2xl skeleton-premium mb-8" />
              <div className="h-5 w-2/3 rounded-full skeleton-premium mb-4" />
              <div className="h-3 w-full rounded-full skeleton-premium mb-2" />
              <div className="h-3 w-4/5 rounded-full skeleton-premium" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function DeferredMobileContent({ children }: { children: ReactNode }) {
  const [ready, setReady] = useState(
    () => !window.matchMedia('(max-width: 767px)').matches,
  );

  useEffect(() => {
    if (ready) return;
    const timer = window.setTimeout(() => {
      startTransition(() => setReady(true));
    }, 700);
    return () => window.clearTimeout(timer);
  }, [ready]);

  if (!ready) {
    return <HomeLoadingPreview />;
  }

  return children;
}

export default function HomePage() {
  return (
    <div className="home-page">
      <Hero />
      <DeferredMobileContent>
        <Suspense fallback={<HomeLoadingPreview />}>
          <HomeBelowFold />
        </Suspense>
      </DeferredMobileContent>
    </div>
  );
}
