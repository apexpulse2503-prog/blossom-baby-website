import { lazy, Suspense } from 'react';
import { Navigate, Route, Routes } from 'react-router-dom';
import { tr } from '../localization/runtime';
import { legalDocuments } from '../legal/legalDocuments';
import { paths } from './paths';

const PublicLayout = lazy(() => import('../layouts/PublicLayout'));
const AdvertisersPage = lazy(() => import('../pages/AdvertisersPage'));
const AboutLeiaPage = lazy(() => import('../pages/AboutLeiaPage'));
const ArticlePage = lazy(() => import('../pages/ArticlePage'));
const AskLeiaPage = lazy(() => import('../pages/AskLeiaPage'));
const CommunityPage = lazy(() => import('../pages/CommunityPage'));
const ContactPage = lazy(() => import('../pages/ContactPage'));
const HealthcarePage = lazy(() => import('../pages/HealthcarePage'));
const HomePage = lazy(() => import('../pages/HomePage'));
const InvestorsPage = lazy(() => import('../pages/InvestorsPage'));
const KnowledgePage = lazy(() => import('../pages/KnowledgePage'));
const LegalPage = lazy(() => import('../pages/LegalPage'));
const LeiaArticlesPage = lazy(() => import('../pages/LeiaArticlesPage'));
const LeiaHubPage = lazy(() => import('../pages/LeiaHubPage'));
const LeiaPodcastPage = lazy(() => import('../pages/LeiaPodcastPage'));
const LeiaShortsPage = lazy(() => import('../pages/LeiaShortsPage'));
const LeiaTimelinePage = lazy(() => import('../pages/LeiaTimelinePage'));
const LeiaVideosPage = lazy(() => import('../pages/LeiaVideosPage'));
const NotFoundPage = lazy(() => import('../pages/NotFoundPage'));
const PlaceholderPage = lazy(() => import('../pages/PlaceholderPage'));
const LocaleRedirect = lazy(() => import('./LocaleRedirect'));
const AdminPlatformPage = lazy(() => import('../pages/admin/AdminPlatformPage'));

const relative = (path: string) => path.replace(/^\//, '');

function RouteLoading() {
  return (
    <div className="relative min-h-[45vh] overflow-hidden flex items-center justify-center bg-gradient-to-br from-bg via-white to-primary/8 px-4" role="status" aria-live="polite">
      <span className="sr-only">{tr('system.loading')}</span>
      <div className="absolute -top-20 right-[12%] w-64 h-64 orb bg-primary/10" aria-hidden="true" />
      <div className="w-full max-w-xl text-center" aria-hidden="true">
        <span className="inline-block w-10 h-10 rounded-full border-2 border-primary/20 border-t-primary animate-spin mb-7" />
        <div className="h-10 max-w-sm rounded-3xl skeleton-premium mx-auto mb-4" />
        <div className="h-3 max-w-md rounded-full skeleton-premium mx-auto mb-8" />
        <div className="grid grid-cols-3 gap-3">
          {[0, 1, 2].map((item) => <div key={item} className="h-24 rounded-3xl bg-white/80 border border-white shadow-soft skeleton-premium" />)}
        </div>
      </div>
    </div>
  );
}

export default function AppRoutes() {
  return (
    <Suspense fallback={<RouteLoading />}>
      <Routes>
        <Route path="/" element={<LocaleRedirect />} />
        <Route path="/admin/*" element={<AdminPlatformPage />} />
        <Route path="/dashboard" element={<Navigate replace to="/admin/dashboard" />} />
        <Route path="/cms/*" element={<Navigate replace to="/admin/pages" />} />
        <Route path="/studio/*" element={<Navigate replace to="/admin/pages" />} />
        <Route path="/:locale" element={<PublicLayout />}>
        <Route index element={<HomePage />} />
        <Route path={relative(paths.healthcare)} element={<HealthcarePage />} />
        <Route path={relative(paths.community)} element={<CommunityPage />} />
        <Route path={relative(paths.advertisers)} element={<AdvertisersPage />} />
        <Route path={relative(paths.investors)} element={<InvestorsPage />} />
        <Route path={relative(paths.knowledge)} element={<KnowledgePage />} />
        <Route path="knowledge/:category/:slug" element={<ArticlePage />} />
        <Route path="blog/:category/:slug" element={<ArticlePage />} />
        <Route path={relative(paths.contact)} element={<ContactPage />} />
        <Route path={relative(paths.leia)} element={<LeiaHubPage />} />
        <Route path={relative(paths.leiaVideos)} element={<LeiaVideosPage />} />
        <Route path={relative(paths.leiaShorts)} element={<LeiaShortsPage />} />
        <Route path={relative(paths.leiaPodcast)} element={<LeiaPodcastPage />} />
        <Route path={relative(paths.leiaArticles)} element={<LeiaArticlesPage />} />
        <Route path={relative(paths.askLeia)} element={<AskLeiaPage />} />
        <Route path={relative(paths.aboutLeia)} element={<AboutLeiaPage />} />
        <Route path={relative(paths.leiaStory)} element={<LeiaTimelinePage />} />

        <Route path={relative(paths.privacy)} element={<LegalPage document={legalDocuments.privacy} />} />
        <Route path={relative(paths.terms)} element={<LegalPage document={legalDocuments.terms} />} />
        <Route path={relative(paths.cookies)} element={<LegalPage document={legalDocuments.cookies} />} />
        <Route path={relative(paths.gdpr)} element={<LegalPage document={legalDocuments.gdpr} />} />
        <Route path={relative(paths.healthcareDisclaimer)} element={<LegalPage document={legalDocuments['healthcare-disclaimer']} />} />
        <Route path={relative(paths.advertisingPolicy)} element={<LegalPage document={legalDocuments['advertising-policy']} />} />

        <Route path={relative(paths.blog)} element={<PlaceholderPage title={tr("content.blog.0b9d2b2362")} description={tr("content.blog.route.description")} />} />
        <Route path={relative(paths.press)} element={<PlaceholderPage title={tr("content.press.ea683ad616")} description={tr("content.press.route.description")} />} />
        <Route path={relative(paths.careers)} element={<PlaceholderPage title={tr("content.careers.68d70e596c")} description={tr("content.careers.route.description")} />} />
        <Route path="*" element={<NotFoundPage />} />
        </Route>
        <Route path="*" element={<LocaleRedirect />} />
      </Routes>
    </Suspense>
  );
}
