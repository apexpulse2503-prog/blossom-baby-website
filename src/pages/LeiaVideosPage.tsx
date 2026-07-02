import { ListVideo, Play, Search, TrendingUp } from 'lucide-react';
import MediaCollection from '../components/leia/MediaCollection';
import PageHero from '../components/page/PageHero';
import PageSection from '../components/page/PageSection';
import { mediaCatalog } from '../media/repository';
import { tr } from '../localization/runtime';

export default function LeiaVideosPage() {
  return (
    <>
      <PageHero eyebrow={tr('media.videos.eyebrow')} title={tr('media.videos.title')} highlight="" description={tr('media.videos.description')} icon={Play} primaryAction={{ label: tr('media.navigation.ask'), to: '/ask-leia' }} secondaryAction={{ label: tr('content.join.early.access.ca500d1f8a'), to: '/#early-access' }} />
      <section id="featured-video" className="section-padding bg-white">
        <div className="max-w-5xl mx-auto">
          <div className="section-tag mb-6">{tr('media.videos.featured')}</div>
          <MediaCollection items={mediaCatalog.videos.slice(0, 1)} />
        </div>
      </section>
      <section id="latest-videos" className="section-padding bg-bg">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-10">
            <div className="section-tag mx-auto mb-5">{tr('media.videos.latest')}</div>
            <h2 className="font-serif text-4xl font-bold text-text-primary">{tr('media.videos.latest')}</h2>
          </div>
          <MediaCollection items={mediaCatalog.videos} />
        </div>
      </section>
      <PageSection id="trending-videos" eyebrow={tr('media.videos.trending')} title={tr('media.videos.trending')} description={tr('media.videos.trendingDescription')} items={[{ title: tr('media.videos.mostViewed'), description: tr('media.videos.mostViewedDescription'), icon: TrendingUp }]} />
      <PageSection id="video-categories" eyebrow={tr('media.videos.categories')} title={tr('media.videos.categories')} description={tr('media.videos.categoriesDescription')} items={[{ title: tr('media.videos.playlists'), description: tr('media.videos.playlistsDescription'), icon: ListVideo }, { title: tr('media.search.title'), description: tr('media.search.description'), icon: Search }]} tone="soft" />
    </>
  );
}
