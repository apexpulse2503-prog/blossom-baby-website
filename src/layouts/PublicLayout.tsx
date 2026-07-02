import { Outlet, useParams } from 'react-router-dom';
import Footer from '../components/Footer';
import Header from '../components/Header';
import TranslationProvider from '../localization/TranslationProvider';
import LocalizedAnchors from '../localization/LocalizedAnchors';
import { isLocale } from '../localization/config';
import LocaleRedirect from '../routes/LocaleRedirect';
import ScrollManager from '../routes/ScrollManager';
import SEOManager from '../seo/SEOManager';
import GlobalAnalytics from '../analytics/GlobalAnalytics';
import LeiaContextRuntime from '../leia/context/LeiaContextRuntime';
import MotionExperience from '../components/MotionExperience';
import LocalizedLink from '../localization/LocalizedLink';
import { useState } from 'react';
import { tr } from '../localization/runtime';

export default function PublicLayout() {
  const { locale } = useParams();
  const [cookieNoticeVisible, setCookieNoticeVisible] = useState(
    () => typeof window !== 'undefined' && localStorage.getItem('blossom-cookie-notice') !== 'acknowledged',
  );

  if (!isLocale(locale)) return <LocaleRedirect />;

  return (
    <TranslationProvider>
      <div className="min-h-screen bg-bg overflow-x-hidden">
        <ScrollManager />
        <LocalizedAnchors />
        <SEOManager />
        <GlobalAnalytics />
        <LeiaContextRuntime />
        <MotionExperience />
        <Header />
        <main>
          <Outlet />
        </main>
        <Footer />
        {cookieNoticeVisible && (
          <aside className="fixed z-[80] bottom-4 left-4 right-4 sm:left-auto sm:max-w-md card-base p-5 shadow-float" role="dialog" aria-label={tr("content.cookie.choices.a66d72080c")}>
            <h2 className="font-serif text-xl font-bold text-text-primary mb-2">{tr("content.cookie.choices.a66d72080c")}</h2>
            <p className="text-text-secondary text-sm leading-relaxed mb-4">{tr("legal.cookies.description")}</p>
            <div className="flex flex-wrap gap-2"><LocalizedLink to="/cookies" className="btn-secondary">{tr("content.cookie.policy.e6e178ccc8")}</LocalizedLink><button type="button" className="btn-primary" onClick={() => { localStorage.setItem('blossom-cookie-notice', 'acknowledged'); setCookieNoticeVisible(false); }}>{tr("content.essential.storage.f7f1febc2e")}</button></div>
          </aside>
        )}
      </div>
    </TranslationProvider>
  );
}
