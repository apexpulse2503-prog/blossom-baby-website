import { Brain, Globe, Heart, Rocket, Sparkles } from 'lucide-react';
import PageHero from '../components/page/PageHero';
import PageSection from '../components/page/PageSection';
import { tr } from '../localization/runtime';
import AbstractVisual from '../components/AbstractVisual';

export default function LeiaTimelinePage() {
  return (
    <>
      <PageHero eyebrow={tr('media.timeline.eyebrow')} title={tr('media.timeline.title')} highlight="" description={tr('media.timeline.description')} icon={Sparkles} primaryAction={{ label: tr('media.about.title'), to: '/about-leia' }} secondaryAction={{ label: tr('content.join.early.access.ca500d1f8a'), to: '/#early-access' }} />
      <section className="px-4 pb-16 sm:pb-20 bg-bg"><div className="max-w-5xl mx-auto rounded-4xl overflow-hidden shadow-card"><AbstractVisual variant="ecosystem-map" title={tr('media.timeline.title')} className="h-64 sm:h-80" /></div></section>
      <PageSection id="birth-of-leia" eyebrow={tr('media.timeline.birth')} title={tr('media.timeline.birth')} description={tr('media.timeline.birthDescription')} items={[{ title: tr('media.timeline.beginning'), description: tr('media.timeline.beginningDescription'), icon: Heart }]} />
      <PageSection id="learning-phase" eyebrow={tr('media.timeline.learning')} title={tr('media.timeline.learning')} description={tr('media.timeline.learningDescription')} items={[{ title: tr('media.timeline.knowledge'), description: tr('media.timeline.knowledgeDescription'), icon: Brain }]} tone="soft" />
      <PageSection id="building-blossom-baby" eyebrow={tr('media.timeline.building')} title={tr('media.timeline.building')} description={tr('media.timeline.buildingDescription')} items={[{ title: tr('media.timeline.ecosystem'), description: tr('media.timeline.ecosystemDescription'), icon: Rocket }]} />
      <PageSection id="global-expansion" eyebrow={tr('media.timeline.global')} title={tr('media.timeline.global')} description={tr('media.timeline.globalDescription')} items={[{ title: tr('media.timeline.languages'), description: tr('media.timeline.languagesDescription'), icon: Globe }]} tone="soft" />
      <PageSection id="future-vision" eyebrow={tr('media.timeline.future')} title={tr('media.timeline.future')} description={tr('media.timeline.futureDescription')} items={[{ title: tr('media.timeline.mediaPersonality'), description: tr('media.timeline.mediaPersonalityDescription'), icon: Sparkles }]} />
    </>
  );
}
