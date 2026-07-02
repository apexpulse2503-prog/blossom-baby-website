import { BookHeart, Compass, Heart, Sparkles, Telescope, Users } from 'lucide-react';
import FollowLeia from '../components/leia/FollowLeia';
import PageHero from '../components/page/PageHero';
import PageSection from '../components/page/PageSection';
import { tr } from '../localization/runtime';
import AbstractVisual from '../components/AbstractVisual';

export default function AboutLeiaPage() {
  return (
    <>
      <PageHero eyebrow={tr('media.about.eyebrow')} title={tr('media.about.title')} highlight="" description={tr('media.about.description')} icon={Sparkles} primaryAction={{ label: tr('media.navigation.ask'), to: '/ask-leia' }} secondaryAction={{ label: tr('media.timeline.title'), to: '/leia-story' }} />
      <section className="px-4 pb-16 sm:pb-20 bg-bg"><div className="max-w-5xl mx-auto rounded-4xl overflow-hidden shadow-card"><AbstractVisual variant="leia-signal" title={tr('media.about.title')} className="h-64 sm:h-80" /></div></section>
      <PageSection id="who-is-leia" eyebrow={tr('media.about.who')} title={tr('media.about.who')} description={tr('media.about.whoDescription')} items={[{ title: tr('media.about.expert'), description: tr('media.about.expertDescription'), icon: BookHeart }]} />
      <PageSection id="why-leia-exists" eyebrow={tr('media.about.why')} title={tr('media.about.why')} description={tr('media.about.whyDescription')} items={[{ title: tr('media.about.mission'), description: tr('media.about.missionDescription'), icon: Compass }, { title: tr('media.about.vision'), description: tr('media.about.visionDescription'), icon: Telescope }]} tone="soft" />
      <PageSection id="core-values" eyebrow={tr('media.about.values')} title={tr('media.about.values')} items={[{ title: tr('media.about.valueCare'), description: tr('media.about.valueCareDescription'), icon: Heart }, { title: tr('media.about.valueTrust'), description: tr('media.about.valueTrustDescription'), icon: Users }, { title: tr('media.about.valueLearning'), description: tr('media.about.valueLearningDescription'), icon: BookHeart }]} />
      <PageSection id="story" eyebrow={tr('media.about.story')} title={tr('media.about.story')} description={tr('media.about.storyDescription')} items={[{ title: tr('media.about.future'), description: tr('media.about.futureDescription'), icon: Telescope }]} tone="soft" />
      <section className="section-padding bg-white"><div className="max-w-4xl mx-auto"><FollowLeia /></div></section>
    </>
  );
}
