import { tr } from '../localization/runtime';
import { Heart, Baby, Activity, Users, Stethoscope, Brain, BookOpen, MessageCircle, ArrowRight } from 'lucide-react';
import AbstractVisual, { type AbstractVisualVariant } from './AbstractVisual';
const ecosystemNodes = [
    {
        id: 'pregnancy',
        icon: Heart,
        title: tr("content.pregnancy.e7511e02e6"),
        description: tr("phase3.preview.observation"),
        color: 'bg-primary',
        light: 'bg-primary/10',
        text: 'text-primary',
        features: [tr("phase3.preview.observation"), tr("phase3.preview.familyQuestion"), tr("phase3.preview.appointment"), tr("phase3.preview.familyNote")],
        visual: 'family-garden' as AbstractVisualVariant,
    },
    {
        id: 'baby',
        icon: Baby,
        title: tr("content.baby.13c3d98d3a"),
        description: tr("content.category.structure.for.newborn.and.early.c.70b61e376b"),
        color: 'bg-accent-dark',
        light: 'bg-accent/15',
        text: 'text-accent-dark',
        features: [tr("phase3.preview.observation"), tr("phase3.preview.familyNote"), tr("phase3.preview.familyQuestion"), tr("phase3.status.planned")],
        visual: 'baby-room' as AbstractVisualVariant,
    },
    {
        id: 'mom',
        icon: Activity,
        title: tr("content.mom.0967082f2a"),
        description: tr("content.category.structure.for.evidence.based.mate.bdd49f31b1"),
        color: 'bg-leia',
        light: 'bg-leia/10',
        text: 'text-leia',
        features: [tr("phase3.preview.observation"), tr("phase3.preview.familyNote"), tr("phase3.preview.familyQuestion"), tr("phase3.principles.support")],
        visual: 'community' as AbstractVisualVariant,
    },
    {
        id: 'leia',
        icon: Brain,
        title: tr("content.leia.e71b60237e"),
        description: tr("content.leia.learns.your.family.s.unique.needs.and.14415726b3"),
        color: 'bg-gold',
        light: 'bg-gold/15',
        text: 'text-gold-dark',
        features: [tr("phase3.principles.clarity"), tr("phase3.principles.context"), tr("phase3.principles.consent"), tr("phase3.preview.source")],
        visual: 'leia-signal' as AbstractVisualVariant,
    },
    {
        id: 'healthcare',
        icon: Stethoscope,
        title: tr("content.healthcare.bb6cad8763"),
        description: tr("content.a.clear.path.for.families.and.care.teams.t.ceba90db9f"),
        color: 'bg-accent-dark',
        light: 'bg-accent/15',
        text: 'text-accent-dark',
        features: [tr("phase3.preview.appointment"), tr("phase3.preview.familyQuestion"), tr("phase3.preview.observation"), tr("content.medical.safety.layer.b9d3c6740a")],
        visual: 'healthcare' as AbstractVisualVariant,
    },
    {
        id: 'community',
        icon: MessageCircle,
        title: tr("content.community.bfd58ee3a2"),
        description: tr("content.parent.groups.local.events.knowledge.shari.38d8258054"),
        color: 'bg-primary',
        light: 'bg-primary/10',
        text: 'text-primary',
        features: [tr("content.local.parent.groups.73b0abe1f3"), tr("content.expert.q.a.1ca28c67f2"), tr("content.events.calendar.90db8de98f"), tr("content.anonymous.support.8521688d23")],
        visual: 'community' as AbstractVisualVariant,
    }
];
const ecosystemFlow = [
    { icon: Heart, label: tr("content.pregnancy.e7511e02e6") },
    { icon: Baby, label: tr("content.baby.13c3d98d3a") },
    { icon: Activity, label: tr("content.mom.0967082f2a") },
    { icon: Users, label: tr("content.family.4efb6cb7c0") },
    { icon: Users, label: tr("content.community.bfd58ee3a2") },
    { icon: Brain, label: tr("content.leia.e71b60237e") },
];
export default function EcosystemSection() {
    return (<section id="ecosystem" className="section-padding bg-bg relative overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[800px] 
                      orb bg-primary/5 pointer-events-none"/>

      <div className="max-w-7xl mx-auto relative">
        <div className="text-center mb-16">
          <div className="section-tag mx-auto mb-6">
            <Brain size={12}/>
            <span>{tr("content.the.platform.01a41ad041")}</span>
          </div>
          <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold text-text-primary leading-tight mb-6">{tr("content.one.ecosystem.ef2fc5b82f")}{' '}
            <span className="gradient-text italic">{tr("content.everything.4a66d14807")}</span>{' '}{tr("content.your.family.needs.9fe1d7e810")}</h2>
          <p className="text-text-secondary text-xl leading-relaxed max-w-2xl mx-auto font-light">{tr("content.six.interconnected.pillars.guided.by.leia..e2759b07c2")}</p>
          <p className="text-text-primary text-sm leading-relaxed max-w-3xl mx-auto mt-4 font-medium">{tr("phase19.copy.ecosystem")}</p>
          <div className="mt-6 flex flex-wrap justify-center gap-2">
            {[tr("phase3.principles.context"), tr("phase3.principles.support"), tr("phase3.principles.trust")].map((label) => (<span key={label} className="section-tag">{label}</span>))}
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-4 mb-16" data-motion-reveal>
          {[
            [tr("content.one.ecosystem.ef2fc5b82f"), tr("content.blossom.baby.is.a.premium.family.ecosystem.4677e8d10a")],
            [tr("content.leia.ai.cd14d3ac9e"), tr("content.leia.is.your.ai.family.companion.trained.o.67cd8ea62a")],
            [tr("phase3.principles.consent"), tr("content.every.module.shares.context.leia.knows.you.1da2974c60")],
          ].map(([title, description]) => (<div key={title} className="card-base p-6"><h3 className="font-serif text-xl font-bold text-text-primary mb-3">{title}</h3><p className="text-text-secondary text-sm leading-relaxed">{description}</p></div>))}
        </div>

        <div className="ecosystem-flow mb-16" aria-label={tr("content.one.ecosystem.ef2fc5b82f")}>
          {ecosystemFlow.map(({ icon: Icon, label }, index) => (<div key={label} className="ecosystem-flow-step" data-motion-reveal>
            <div className="ecosystem-flow-node"><Icon size={18}/></div>
            <span>{label}</span>
            {index < ecosystemFlow.length - 1 && <span className="ecosystem-flow-connector" aria-hidden="true"/>}
          </div>))}
        </div>

        {/* Central Leia hub visualization */}
        <div className="relative mb-16">
          {/* Center hub */}
          <div className="flex justify-center mb-12" data-motion-reveal>
            <div className="relative">
              <div className="w-28 h-28 rounded-full bg-gradient-leia flex items-center justify-center 
                              shadow-glow animate-glow-pulse relative z-10">
                <Brain size={40} className="text-white"/>
              </div>
              {/* Orbiting ring */}
              <div className="absolute inset-0 rounded-full border-2 border-primary/20 animate-ping-slow scale-[1.4]"/>
              <div className="absolute inset-0 rounded-full border border-leia/15 scale-[1.8]"/>
              <p className="absolute -bottom-8 left-1/2 -translate-x-1/2 font-semibold text-text-primary whitespace-nowrap">{tr("content.leia.ai.cd14d3ac9e")}</p>
            </div>
          </div>

          {/* Ecosystem grid */}
          <div className="ecosystem-world-grid grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {ecosystemNodes.map(({ icon: Icon, title, description, color, light, text, features, visual }, index) => (<div key={title} data-motion-card className="group card-base ecosystem-world-card hover:shadow-float transition-all duration-300 cursor-default" style={{ '--ecosystem-delay': `${index * -1.1}s` } as React.CSSProperties}>
                {/* Image */}
                <div className={`relative h-60 sm:h-64 overflow-hidden bg-gradient-to-br from-primary-light/20 to-bg ${light}`}>
                  <AbstractVisual variant={visual} title={title} className="w-full h-full group-hover:scale-[1.02] transition-transform duration-500" />
                  <div className="absolute inset-0 bg-gradient-to-t from-white/90 via-white/20 to-transparent"/>
                  {/* Icon badge */}
                  <div className={`absolute top-4 right-4 w-10 h-10 rounded-2xl ${color} 
                                  flex items-center justify-center shadow-card`}>
                    <Icon size={20} className="text-white"/>
                  </div>
                </div>

                <div className="p-6">
                  <h3 className={`font-serif text-xl font-bold ${text} mb-2`}>{title}</h3>
                  <p className="text-text-secondary text-sm leading-relaxed mb-4">{description}</p>

                  {/* Features list */}
                  <ul className="space-y-1.5">
                    {features.map((f) => (<li key={f} className="flex items-center gap-2 text-xs text-text-secondary">
                        <div className={`w-1.5 h-1.5 rounded-full ${color}`}/>
                        {f}
                      </li>))}
                  </ul>
                </div>
              </div>))}
          </div>
        </div>

        <aside data-placement="family-brands" className="mb-16 p-6 sm:p-8 rounded-4xl bg-white border border-gold/20 flex flex-col lg:flex-row lg:items-center justify-between gap-6" data-motion-reveal>
          <div className="max-w-3xl"><span className="section-tag mb-3">{tr("phase3.status.planned")}</span><h3 className="font-serif text-2xl font-bold text-text-primary mb-2">{tr("phase11.advertisers.inventory.native.title")}</h3><p className="text-text-secondary leading-relaxed">{tr("phase11.advertisers.inventory.native.description")}</p><p className="text-text-muted text-xs mt-3">{tr("phase11.advertisers.safety")}</p></div>
          <a href="#advertisers" className="btn-secondary shrink-0">{tr("phase11.cta.joinAdvertiserWaitlist")}</a>
        </aside>

        {/* Integration callout */}
        <div data-motion-reveal className="p-8 sm:p-12 rounded-4xl bg-gradient-to-br from-primary/8 via-white to-leia/8 
                        border border-primary/15 text-center">
          <div className="flex justify-center mb-6">
            <div className="flex items-center gap-3">
              {[Heart, Baby, Activity, Users, Stethoscope, BookOpen].map((Icon, i) => (<div key={i} className="w-10 h-10 rounded-2xl bg-white shadow-soft flex items-center justify-center" style={{ transform: `translateY(${i % 2 === 0 ? -4 : 4}px)` }}>
                  <Icon size={18} className="text-primary"/>
                </div>))}
            </div>
          </div>
          <h3 className="font-serif text-3xl font-bold text-text-primary mb-4">{tr("content.all.connected.by.fb61797b0d")}<span className="gradient-text">{tr("content.leia.intelligence.6730f5dcbd")}</span>
          </h3>
          <p className="text-text-secondary text-lg max-w-2xl mx-auto mb-6">{tr("content.every.module.shares.context.leia.knows.you.1da2974c60")}</p>
          <a href="#early-access" className="btn-primary inline-flex items-center gap-2">{tr("content.explore.the.full.platform.fed0d47ed2")}<ArrowRight size={16}/>
          </a>
          <a href="#leia" className="btn-secondary inline-flex ml-3">{tr("phase11.cta.meetLeia")}</a>
        </div>
      </div>
    </section>);
}
