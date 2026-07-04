import { Smartphone } from 'lucide-react';
import MediaCollection from '../components/leia/MediaCollection';
import PageHero from '../components/page/PageHero';
import { mediaCatalog } from '../media/repository';
import { tr } from '../localization/runtime';

export default function LeiaShortsPage() {
  return (
    <>
      <PageHero eyebrow={tr('media.shorts.eyebrow')} title={tr('media.shorts.title')} highlight="" description={tr('media.shorts.description')} icon={Smartphone} primaryAction={{ label: tr('media.navigation.ask'), to: '/ask-leia' }} secondaryAction={{ label: tr('media.navigation.videos'), to: '/leia/videos' }} />
      <section className="section-padding bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="max-w-xl mx-auto md:max-w-none">
            <MediaCollection items={mediaCatalog.shorts} infinite />
          </div>
        </div>
      </section>
    </>
  );
}
