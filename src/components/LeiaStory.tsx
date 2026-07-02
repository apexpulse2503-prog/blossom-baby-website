import { tr } from '../localization/runtime';
import { Heart, Lightbulb, Rocket, Globe, Star, ArrowRight, FileText, MessageCircle } from 'lucide-react';
import AbstractVisual, { type AbstractVisualVariant } from './AbstractVisual';
import LocalizedLink from '../localization/LocalizedLink';
import ResponsiveImage from './ResponsiveImage';
import { downloadRegistry, getDownloadState } from '../media/downloadRegistry';
const timeline = [
    {
        year: tr("phase3.roadmap.now"),
        icon: Heart,
        title: tr("content.the.inspiration.865955b5bb"),
        description: tr("content.our.founder.herself.a.new.mother.experienc.2c93d6e85a"),
        color: 'text-primary',
        bg: 'bg-primary/10',
        visual: 'family-garden' as AbstractVisualVariant,
    },
    {
        year: tr("phase3.roadmap.next"),
        icon: Lightbulb,
        title: tr("content.the.concept.22440ceff5"),
        description: tr("content.after.12.months.of.research.speaking.to.1..c28a3502ef"),
        color: 'text-gold-dark',
        bg: 'bg-gold/15',
        visual: 'leia-signal' as AbstractVisualVariant,
    },
    {
        year: tr("phase3.roadmap.next"),
        icon: Rocket,
        title: tr("content.building.the.foundation.3f9fd59594"),
        description: tr("content.assembled.a.world.class.team.of.ai.enginee.5964203ec1"),
        color: 'text-leia',
        bg: 'bg-leia/10',
        visual: 'knowledge-library' as AbstractVisualVariant,
    },
    {
        year: tr("phase3.roadmap.then"),
        icon: Star,
        title: tr("content.first.families.b12fd70012"),
        description: tr("phase20.family.beforeLaunch"),
        color: 'text-accent-dark',
        bg: 'bg-accent/15',
        visual: 'community' as AbstractVisualVariant,
    },
    {
        year: tr("phase3.roadmap.later"),
        icon: Globe,
        title: tr("content.global.expansion.d60cbb2274"),
        description: tr("phase3.roadmap.responsibleScale"),
        color: 'text-primary',
        bg: 'bg-primary/10',
        visual: 'ecosystem-map' as AbstractVisualVariant,
    }
];
const mediaUniverse = [
    { icon: Heart, title: tr("media.about.who"), description: tr("media.about.whoDescription"), color: 'text-primary', bg: 'bg-primary/10' },
    { icon: Lightbulb, title: tr("media.about.why"), description: tr("media.about.whyDescription"), color: 'text-leia', bg: 'bg-leia/10' },
    { icon: FileText, title: tr("media.about.valueLearning"), description: tr("media.about.valueLearningDescription"), color: 'text-gold-dark', bg: 'bg-gold/15' },
    { icon: Rocket, title: tr("media.about.future"), description: tr("media.about.futureDescription"), color: 'text-accent-dark', bg: 'bg-accent/15' },
];
const blossomStory = [
    [tr("content.join.our.mission.8718c5a890"), tr("content.every.family.deserves.intelligent.compassi.fffa2bd1e2")],
    [tr("content.the.vision.8574373e98"), tr("phase11.investors.description")],
    [tr("phase11.trust.title"), tr("phase11.trust.description")],
    [tr("content.one.ecosystem.ef2fc5b82f"), tr("content.a.foundation.designed.for.future.market.an.99b0cfea6e")],
    [tr("phase11.investors.next.title"), tr("phase11.early.description")],
    [tr("content.our.story.c8927cf4e8"), tr("content.our.founder.herself.a.new.mother.experienc.2c93d6e85a")],
    [tr("content.global.expansion.d60cbb2274"), tr("phase3.roadmap.responsibleScale")],
    [tr("phase11.healthcare.title"), tr("phase11.healthcare.description")],
];
const pressAssets = [
    [tr("content.press.media.613ea387f4"), tr("content.a.dedicated.destination.for.media.speaking.dce573d58e")],
    [tr("phaseX.media.partner"), tr("phase11.trust.description")],
    [tr("phaseX.media.app"), tr("content.every.pixel.designed.for.the.exhausted.new.109a3a680f")],
    [tr("content.our.story.c8927cf4e8"), tr("phase11.leia.story.description")],
    [tr("phaseX.media.leia"), tr("media.about.whoDescription")],
];
const pressMedia = Object.values(downloadRegistry);
export default function LeiaStory() {
    return (<section id="story" className="section-padding bg-white relative overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-px bg-gradient-to-r from-transparent via-primary/20 to-transparent"/>

      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <div className="section-tag mx-auto mb-6">
            <Heart size={12}/>
            <span>{tr("content.our.story.c8927cf4e8")}</span>
          </div>
          <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold text-text-primary leading-tight mb-6">{tr("content.why.21e2caea44")}{' '}
            <span className="gradient-text italic">{tr("content.leia.e71b60237e")}</span>{' '}{tr("content.exists.c7f23e3ed0")}</h2>
          <p className="text-text-secondary text-xl leading-relaxed max-w-3xl mx-auto font-light">{tr("phase11.leia.story.description")}</p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-20" data-motion-reveal>
          {blossomStory.map(([title, description], index) => <article key={`${title}-${index}`} className="card-base p-6 flex flex-col"><span className="font-serif text-3xl font-bold text-primary/15 mb-3">0{index + 1}</span><h3 className="font-serif text-xl font-bold text-text-primary mb-3">{title}</h3><p className="text-text-secondary text-sm leading-relaxed mb-5">{description}</p><a href={index < 4 ? '#app' : '#early-access'} className="mt-auto text-sm font-semibold text-primary hover:underline">{index < 4 ? tr("phaseX.cta.learnVision") : tr("phaseX.cta.startFamilyJourney")}</a></article>)}
        </div>

        <div className="mt-20">
          <div className="text-center mb-10">
            <span className="section-tag mx-auto mb-4">{tr("phase11.leia.media.eyebrow")}</span>
            <h3 className="font-serif text-3xl sm:text-4xl font-bold text-text-primary">{tr("phase11.leia.media.title")}</h3>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            {mediaUniverse.map(({ icon: Icon, title, description, color, bg }, index) => (<div key={title} data-motion-card className="planned-universe-card card-base p-6" style={{ '--media-delay': `${index * -1.4}s` } as React.CSSProperties}>
              <div className={`w-11 h-11 rounded-2xl ${bg} flex items-center justify-center mb-4`}><Icon size={21} className={color}/></div>
              <h3 className="font-semibold text-text-primary mb-2">{title}</h3>
              <p className="text-text-secondary text-sm leading-relaxed">{description}</p>
            </div>))}
          </div>
          <div className="flex flex-wrap justify-center gap-3">
            <LocalizedLink to="/leia" className="btn-primary">{tr("phase11.cta.followLeia")}</LocalizedLink>
            <LocalizedLink to="/leia/articles" className="btn-secondary">{tr("phase11.cta.exploreLeiaArticles")}</LocalizedLink>
            <LocalizedLink to="/leia/ask" className="btn-secondary inline-flex items-center gap-2"><MessageCircle size={16}/>{tr("phase11.cta.askLeia")}</LocalizedLink>
          </div>
        </div>

        <div className="mt-20 mb-16" data-motion-reveal>
          <div className="text-center max-w-3xl mx-auto mb-9"><span className="section-tag mx-auto mb-4">{tr("content.press.ea683ad616")}</span><h3 className="font-serif text-3xl sm:text-4xl font-bold text-text-primary mb-3">{tr("content.press.media.613ea387f4")}</h3><p className="text-text-secondary">{tr("content.a.dedicated.destination.for.media.speaking.dce573d58e")}</p></div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-4">{pressAssets.map(([title, description], index) => { const asset = pressMedia[index % pressMedia.length]; return <article key={`${title}-${index}`} className="card-base p-5 flex flex-col"><div className="h-24 rounded-2xl overflow-hidden mb-4 bg-bg"><ResponsiveImage src={asset.preview} alt="" loading="lazy" decoding="async" className="w-full h-full object-cover"/></div><h3 className="font-semibold text-text-primary mb-2">{title}</h3><p className="text-text-secondary text-xs leading-relaxed mb-5">{description}</p><LocalizedLink to="/contact?topic=press" data-download-state={getDownloadState(asset)} className="text-primary text-xs font-semibold mt-auto">{tr("content.press.contact.c7f1fb0dfa")} →</LocalizedLink></article>; })}</div>
        </div>

        <div className="mb-16 p-6 rounded-3xl bg-gradient-to-r from-primary/8 via-white to-leia/8 border border-primary/10 text-center" data-motion-reveal>
          <p className="font-semibold text-text-primary mb-2">{tr("phase11.trust.title")}</p>
          <p className="text-text-secondary text-sm max-w-3xl mx-auto">{tr("phase11.trust.description")}</p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-16" data-motion-reveal>
          {[
            [tr("media.about.who"), tr("media.about.whoDescription")],
            [tr("media.about.why"), tr("media.about.whyDescription")],
            [tr("media.about.valueLearning"), tr("media.about.valueLearningDescription")],
            [tr("media.about.future"), tr("media.about.futureDescription")],
          ].map(([title, description]) => (<div key={title} className="card-base p-5"><h3 className="font-semibold text-text-primary mb-2">{title}</h3><p className="text-text-secondary text-sm leading-relaxed">{description}</p></div>))}
        </div>

        <div className="grid lg:grid-cols-2 gap-4 mb-16" data-motion-reveal>
          <aside data-placement="knowledge-partners" className="card-base p-6 border-primary/15"><span className="section-tag mb-3">{tr("phase3.status.planned")}</span><h3 className="font-serif text-2xl font-bold text-text-primary mb-2">{tr("content.editorial.placement.for.selected.guides.ex.c0a7ddb888")}</h3><p className="text-text-secondary text-sm leading-relaxed mb-5">{tr("phase11.advertisers.inventory.education.description")}</p><LocalizedLink to="/contact?topic=partners" className="btn-secondary">{tr("phase11.cta.partnershipInquiry")}</LocalizedLink></aside>
          <aside data-placement="educational-partners" className="card-base p-6 border-gold/20"><span className="section-tag mb-3">{tr("phase3.status.planned")}</span><h3 className="font-serif text-2xl font-bold text-text-primary mb-2">{tr("phase11.advertisers.inventory.education.title")}</h3><p className="text-text-secondary text-sm leading-relaxed mb-5">{tr("content.future.content.reviewed.by.qualified.contr.09bb59c53a")}</p><LocalizedLink to="/advertisers" className="btn-secondary">{tr("phase11.cta.requestMediaKit")}</LocalizedLink></aside>
        </div>

        {/* Timeline */}
        <div className="story-timeline relative">
          {/* Center line - desktop */}
          <div className="hidden lg:block absolute left-1/2 top-0 bottom-0 w-0.5 
                          bg-gradient-to-b from-primary via-leia via-accent-dark to-primary/30"/>

          <div className="space-y-12">
            {timeline.map(({ year, icon: Icon, title, description, color, bg, visual }, index) => (<div key={title} className={`story-timeline-step relative grid lg:grid-cols-2 gap-8 items-center 
                            ${index % 2 === 0 ? '' : 'lg:flex-row-reverse'}`}>
                {/* Content */}
                <div className={`${index % 2 === 0 ? 'lg:pr-16 lg:text-right' : 'lg:pl-16 lg:col-start-2'}`}>
                  <div className={`flex items-center gap-3 mb-4 ${index % 2 === 0 ? 'lg:justify-end' : 'justify-start'}`}>
                    <span className="font-serif text-4xl font-bold text-text-primary/10">{year}</span>
                    <div className={`w-10 h-10 rounded-2xl ${bg} flex items-center justify-center`}>
                      <Icon size={20} className={color}/>
                    </div>
                  </div>
                  <h3 className="font-serif text-2xl font-bold text-text-primary mb-4">{title}</h3>
                  <p className="text-text-secondary leading-relaxed">{description}</p>
                </div>

                {/* Center dot - desktop only */}
                <div className="hidden lg:block absolute left-1/2 -translate-x-1/2 
                                w-5 h-5 rounded-full border-4 border-white bg-primary shadow-glow"/>

                {/* Image */}
                <div className={`${index % 2 === 0 ? 'lg:col-start-2 lg:pl-16' : 'lg:pr-16 lg:row-start-1 lg:col-start-1'}`}>
                  <div className="story-visual relative rounded-3xl overflow-hidden shadow-card h-80 sm:h-[21rem] bg-gradient-to-br from-primary-light/20 to-bg">
                    <AbstractVisual variant={visual} title={title} className="w-full h-full" />
                    <div className="absolute inset-0 bg-gradient-to-t from-text-primary/20 to-transparent"/>
                    {/* Year badge */}
                    <div className="absolute top-4 left-4 px-4 py-2 bg-white/90 backdrop-blur-sm 
                                    rounded-full shadow-soft">
                      <span className="font-serif font-bold text-text-primary text-sm">{year}</span>
                    </div>
                  </div>
                </div>
              </div>))}
          </div>
        </div>

        {/* Mission statement */}
        <div className="mt-20 text-center p-10 sm:p-16 rounded-4xl 
                        bg-gradient-to-br from-primary/8 via-bg to-leia/8 
                        border border-primary/15 relative overflow-hidden">
          <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: 'radial-gradient(#B98AF8 1px, transparent 1px)', backgroundSize: '24px 24px' }}/>
          <div className="relative">
            <p className="font-serif text-2xl sm:text-3xl lg:text-4xl font-bold text-text-primary 
                          leading-tight mb-6 max-w-3xl mx-auto italic">{tr("content.every.family.deserves.intelligent.compassi.fffa2bd1e2")}</p>
            <p className="text-text-secondary font-medium mb-8">{tr("content.the.blossom.baby.team.e6afdc5574")}</p>
            <a href="#early-access" className="btn-primary inline-flex items-center gap-2">{tr("phase11.cta.requestEarlyAccess")}<ArrowRight size={16}/>
            </a>
          </div>
        </div>
      </div>
    </section>);
}
