import { tr } from '../localization/runtime';
import { MessageCircle, Users, Heart, BookOpen, Calendar, MapPin, ArrowRight } from 'lucide-react';
import AbstractVisual from './AbstractVisual';
import { communityStories } from '../content/collections/communityStories';
import LocalizedLink from '../localization/LocalizedLink';
const communityFeatures = [
    { icon: Users, title: tr("content.parent.groups.fb78bbef82"), description: tr("content.communities.organized.around.stage.locatio.cd8a9861d9"), color: 'text-primary', bg: 'bg-primary/10' },
    { icon: MessageCircle, title: tr("content.anonymous.support.5fdb745947"), description: tr("content.a.structured.space.for.questions.encourage.143448f788"), color: 'text-leia', bg: 'bg-leia/10' },
    { icon: BookOpen, title: tr("content.expert.q.a.1ca28c67f2"), description: tr("content.a.future.ready.destination.for.moderated.e.6e4197a53c"), color: 'text-accent-dark', bg: 'bg-accent/15' },
    { icon: Calendar, title: tr("content.family.events.d1aa227123"), description: tr("content.a.scalable.home.for.local.groups.stage.bas.4c62af5613"), color: 'text-gold-dark', bg: 'bg-gold/15' },
    { icon: MapPin, title: tr("content.local.networks.3ce744bd4c"), description: tr("content.build.local.and.global.family.support.netw.69e88afa5f"), color: 'text-primary', bg: 'bg-primary/10' },
    { icon: Heart, title: tr("content.story.sharing.e16b0e1a61"), description: tr("content.an.architecture.for.community.voices.famil.da2d8c7669"), color: 'text-leia', bg: 'bg-leia/10' }
];
export default function CommunitySection() {
    return (<section id="community" className="section-padding bg-bg relative overflow-hidden">
      <div className="absolute top-0 right-0 w-[400px] h-[400px] orb bg-primary/6 pointer-events-none"/>

      <div className="max-w-7xl mx-auto relative">
        <div className="text-center mb-16">
          <div className="section-tag mx-auto mb-6">
            <Users size={12}/>
            <span>{tr("content.community.bfd58ee3a2")}</span>
          </div>
          <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold text-text-primary leading-tight mb-6">{tr("content.you.re.never.f5bb6b68d1")}{' '}
            <span className="gradient-text italic">{tr("content.parenting.alone.7ae7539808")}</span>
          </h2>
          <p className="text-text-secondary text-xl leading-relaxed max-w-3xl mx-auto font-light">{tr("phase11.community.description")}</p>
          <p className="text-text-primary text-sm leading-relaxed max-w-3xl mx-auto mt-4 font-medium">{tr("phase19.copy.community")}</p>
        </div>

        {/* Hero community image */}
        <div className="community-visual relative h-[28rem] sm:h-[30rem] rounded-4xl overflow-hidden mb-16 shadow-float bg-text-primary">
          <AbstractVisual variant="community" title={tr("content.community.of.parents.and.families.6e5ff242ff")} className="absolute inset-0 w-full h-full" />
          <span className="community-bubble community-bubble-a" aria-hidden="true"><MessageCircle size={17}/></span>
          <span className="community-bubble community-bubble-b" aria-hidden="true"><Heart size={16}/></span>
          <span className="community-bubble community-bubble-c" aria-hidden="true"><Users size={16}/></span>
          <div className="absolute inset-0 bg-gradient-to-t from-text-primary/70 via-text-primary/20 to-transparent"/>
          <div className="absolute bottom-8 left-0 right-0 flex justify-center">
            <div className="flex items-center gap-6 glass rounded-2xl px-8 py-4">
              {[
            { value: tr("phase3.principles.safety"), label: tr("content.members.1cb449c112") },
            { value: tr("phase3.principles.support"), label: tr("content.daily.conversations.8bb698e9e9") },
            { value: tr("phase3.principles.local"), label: tr("content.countries.8467c0d99c") },
            { value: tr("phase3.principles.consent"), label: tr("content.feel.supported.dabc0a602b") }
        ].map(({ value, label }) => (<div key={label} className="text-center">
                  <p className="font-serif text-xl font-bold text-text-primary">{value}</p>
                  <p className="text-text-secondary text-xs">{label}</p>
                </div>))}
            </div>
          </div>
        </div>

        {/* Features grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {communityFeatures.map(({ icon: Icon, title, description, color, bg }) => (<div key={title} data-motion-card className="group p-6 rounded-3xl bg-white border border-text-primary/5 
                         hover:border-primary/20 hover:shadow-card transition-all duration-300">
              <div className={`w-11 h-11 rounded-2xl ${bg} flex items-center justify-center mb-4 
                              group-hover:scale-110 transition-transform duration-200`}>
                <Icon size={22} className={color}/>
              </div>
              <h3 className="font-semibold text-text-primary mb-2">{title}</h3>
              <p className="text-text-secondary text-sm leading-relaxed">{description}</p>
            </div>))}
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-16" data-motion-reveal>
          {[
            [tr("content.parent.groups.fb78bbef82"), tr("content.communities.organized.around.stage.locatio.cd8a9861d9")],
            [tr("content.local.networks.3ce744bd4c"), tr("content.build.local.and.global.family.support.netw.69e88afa5f")],
            [tr("content.story.sharing.e16b0e1a61"), tr("content.an.architecture.for.community.voices.famil.da2d8c7669")],
            [tr("content.expert.q.a.1ca28c67f2"), tr("content.a.future.ready.destination.for.moderated.e.6e4197a53c")],
          ].map(([title, description]) => (<div key={title} className="card-base p-5"><h3 className="font-semibold text-text-primary mb-2">{title}</h3><p className="text-text-secondary text-sm leading-relaxed">{description}</p></div>))}
        </div>

        {/* Testimonials */}
        <div className="grid md:grid-cols-3 gap-6 mb-12">
          {communityStories.map(({ id, textKey }, index) => (<div key={id} className="story-preview-card card-base p-6 hover:shadow-float transition-all duration-300" style={{ '--story-delay': `${index * -1.2}s` } as React.CSSProperties}>
              <span className="section-tag mb-4">{tr("phase11.community.previewStory")}</span>
              <p className="text-text-secondary leading-relaxed mb-5 italic text-sm">“{tr(textKey)}”</p>
              <p className="font-semibold text-text-primary text-sm">{tr("content.parent.stories.4cdbc41c80")}</p>
              <p className="text-text-muted text-xs mt-1">{tr("content.an.architecture.for.community.voices.famil.da2d8c7669")}</p>
            </div>))}
        </div>

        <aside data-placement="community-partners" className="mb-12 p-6 sm:p-8 rounded-4xl bg-white border border-primary/15 flex flex-col lg:flex-row lg:items-center justify-between gap-6" data-motion-reveal>
          <div className="max-w-3xl"><span className="section-tag mb-3">{tr("phase3.status.planned")}</span><h3 className="font-serif text-2xl font-bold text-text-primary mb-2">{tr("phase11.advertisers.inventory.category.title")}</h3><p className="text-text-secondary leading-relaxed">{tr("phase11.advertisers.inventory.category.description")}</p><p className="text-text-muted text-xs mt-3">{tr("legal.advertising-policy.sections.principles.body")}</p></div>
          <LocalizedLink to="/contact?topic=partners" className="btn-secondary shrink-0">{tr("phase11.cta.partnershipInquiry")}</LocalizedLink>
        </aside>

        {/* Community CTA */}
        <div className="text-center p-10 rounded-4xl bg-gradient-to-br from-primary/8 via-bg to-accent/8 
                        border border-primary/15">
          <h3 className="font-serif text-3xl font-bold text-text-primary mb-4">{tr("content.join.e0d73143de")}{' '}
            <span className="gradient-text">{tr("content.community.bfd58ee3a2")}</span>
          </h3>
          <p className="text-text-secondary mb-6 max-w-xl mx-auto">{tr("content.get.early.access.to.the.full.blossom.baby..c3172cc875")}</p>
          <div className="flex flex-wrap justify-center gap-3">
            <a href="#early-access" className="btn-primary inline-flex items-center gap-2">{tr("phase11.cta.requestEarlyAccess")}<ArrowRight size={16}/></a>
            <LocalizedLink to="/community" className="btn-secondary">{tr("content.community.bfd58ee3a2")}</LocalizedLink>
          </div>
        </div>
      </div>
    </section>);
}
