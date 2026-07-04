import { BookOpen } from 'lucide-react';
import MediaCollection from '../components/leia/MediaCollection';
import PageHero from '../components/page/PageHero';
import { mediaCatalog } from '../media/repository';
import { tr } from '../localization/runtime';

export default function LeiaArticlesPage() {
  return (
    <>
      <PageHero eyebrow={tr('media.articles.eyebrow')} title={tr('media.articles.title')} highlight="" description={tr('media.articles.description')} icon={BookOpen} primaryAction={{ label: tr('media.navigation.ask'), to: '/ask-leia' }} secondaryAction={{ label: tr('content.explore.the.full.platform.fed0d47ed2'), to: '/knowledge' }} />
      <section className="section-padding bg-white">
        <div className="max-w-7xl mx-auto">
          <MediaCollection items={mediaCatalog.articles} />
        </div>
      </section>
    </>
  );
}
