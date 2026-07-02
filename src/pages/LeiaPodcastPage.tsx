import { Headphones, Podcast, Search } from 'lucide-react';
import AudioPlayer from '../components/leia/AudioPlayer';
import MediaCollection from '../components/leia/MediaCollection';
import PageHero from '../components/page/PageHero';
import PageSection from '../components/page/PageSection';
import { mediaCatalog } from '../media/repository';
import { tr } from '../localization/runtime';

export default function LeiaPodcastPage() {
  return (
    <>
      <PageHero eyebrow={tr('media.podcast.eyebrow')} title={tr('media.podcast.title')} highlight="" description={tr('media.podcast.description')} icon={Podcast} primaryAction={{ label: tr('content.join.early.access.ca500d1f8a'), to: '/#early-access' }} secondaryAction={{ label: tr('media.navigation.articles'), to: '/leia/articles' }} />
      <section id="audio-player" className="section-padding bg-white">
        <div className="max-w-4xl mx-auto"><AudioPlayer episodeId={mediaCatalog.podcasts[0]?.id} audioUrl={mediaCatalog.podcasts[0]?.audioUrl} /></div>
      </section>
      <section id="episodes" className="section-padding bg-bg">
        <div className="max-w-7xl mx-auto">
          <MediaCollection items={mediaCatalog.podcasts} />
        </div>
      </section>
      <PageSection id="podcast-platforms" eyebrow={tr('media.podcast.platforms')} title={tr('media.podcast.platforms')} description={tr('media.podcast.platformsDescription')} items={[{ title: 'Spotify', description: tr('media.podcast.notConfigured'), icon: Headphones }, { title: 'Apple Podcasts', description: tr('media.podcast.notConfigured'), icon: Podcast }, { title: tr('media.search.title'), description: tr('media.search.description'), icon: Search }]} />
    </>
  );
}
