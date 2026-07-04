import { tr } from '../localization/runtime';
import ResponsiveImage from './ResponsiveImage';
import { mediaRegistry } from '../content/mediaRegistry';
import { Brain, Mic, Sparkles, Zap, Shield, Globe, Clock, TrendingUp, ArrowRight } from 'lucide-react';
const capabilities = [
    {
        icon: Mic,
        title: tr("content.voice.ai.interface.f49b6d957b"),
        description: tr("content.speak.naturally.to.leia.she.understands.co.75d13cf9d9"),
        color: 'text-primary',
        bg: 'bg-primary/10',
        tag: tr("content.voice.3091c8446f"),
    },
    {
        icon: Brain,
        title: tr("content.adaptive.learning.373c9eca07"),
        description: tr("content.leia.learns.your.family.s.unique.patterns..701ed95e40"),
        color: 'text-leia',
        bg: 'bg-leia/10',
        tag: tr("content.labels.aiCore"),
    },
    {
        icon: Globe,
        title: tr("content.multilingual.support.958b6a99fa"),
        description: tr("content.fluent.in.6.languages.with.cultural.contex.72bc50a602"),
        color: 'text-accent-dark',
        bg: 'bg-accent/15',
        tag: tr("content.global.5f1184f7df"),
    },
    {
        icon: Shield,
        title: tr("content.medical.safety.layer.b9d3c6740a"),
        description: tr("content.every.health.response.is.filtered.through..be3090a6a6"),
        color: 'text-gold-dark',
        bg: 'bg-gold/15',
        tag: tr("content.safety.db6e7e4104"),
    },
    {
        icon: Clock,
        title: tr("content.24.7.availability.c49bb55f76"),
        description: tr("content.leia.never.sleeps.whether.it.s.a.3am.feedi.60c17b933b"),
        color: 'text-primary',
        bg: 'bg-primary/10',
        tag: tr("content.always.on.d50f042b76"),
    },
    {
        icon: TrendingUp,
        title: tr("content.predictive.intelligence.8733d3cc81"),
        description: tr("content.leia.anticipates.what.you.need.before.you..38a02ca052"),
        color: 'text-leia',
        bg: 'bg-leia/10',
        tag: tr("content.predictive.280dcfcccd"),
    }
];
const roadmapItems = [
    { phase: tr("phase3.roadmap.now"), title: tr("phase4.leiaRoadmap.contentFoundation"), status: 'foundation', color: 'bg-primary' },
    { phase: tr("phase3.roadmap.next"), title: tr("phase3.roadmap.earlyAccess"), status: 'soon', color: 'bg-accent-dark' },
    { phase: tr("phase3.roadmap.then"), title: tr("phaseX.global.launching"), status: 'planned', color: 'bg-leia' },
    { phase: tr("phase3.roadmap.then"), title: tr("content.global.expansion.d60cbb2274"), status: 'planned', color: 'bg-gold' },
    { phase: tr("phase3.roadmap.later"), title: tr("phase4.leiaRoadmap.professionalPathways"), status: 'future', color: 'bg-primary/70' },
    { phase: tr("phase3.roadmap.later"), title: tr("phase4.leiaRoadmap.voiceExploration"), status: 'future', color: 'bg-leia/70' },
    { phase: tr("phase3.roadmap.later"), title: tr("phase4.leiaRoadmap.multilingualMedia"), status: 'future', color: 'bg-primary/60' }
];
const leiaExperience = [
    [tr("media.about.who"), tr("media.about.whoDescription"), tr("phase20.family.welcome")],
    [tr("media.about.why"), tr("media.about.whyDescription"), tr("phase20.family.beforeLaunch")],
    [tr("content.what.leia.can.do.bfa08d6a3b"), tr("phase11.leia.story.description"), tr("phase3.preview.leiaAnswer")],
    [tr("media.about.valueLearning"), tr("media.about.valueLearningDescription"), tr("phase3.preview.source")],
    [tr("content.a.structured.space.for.questions.encourage.143448f788"), tr("phase11.healthcare.boundary"), tr("phase3.preview.boundary")],
    [tr("media.about.future"), tr("media.about.futureDescription"), tr("phase20.family.leiaGuide")],
];
export default function MeetLeiaAI() {
    return (<section id="leia" className="section-padding bg-bg relative overflow-hidden">
      {/* Leia gradient atmosphere */}
      <div className="absolute inset-0 bg-gradient-to-br from-leia/5 via-transparent to-primary/5 pointer-events-none"/>
      <div className="absolute top-20 right-20 w-96 h-96 orb bg-leia/10 pointer-events-none animate-float"/>

      <div className="max-w-7xl mx-auto relative">
        {/* Section header */}
        <div className="grid lg:grid-cols-2 gap-12 items-center mb-20">
          <div>
            <div className="section-tag mb-6" style={{ background: 'rgba(185,138,248,0.1)', color: '#9A6AE8' }}>
              <Sparkles size={12}/>
              <span>{tr("content.leia.ai.engine.48a290486b")}</span>
            </div>
            <h2 className="font-serif text-4xl sm:text-5xl font-bold text-text-primary leading-tight mb-6">{tr("content.the.ai.that.be17814a98")}{' '}
              <span style={{ backgroundImage: 'linear-gradient(135deg, #B98AF8 0%, #F47FB0 100%)' }} className="bg-clip-text text-transparent">{tr("content.understands.9dcaed1d81")}</span>
              {' '}{tr("content.families.37e616d405")}</h2>
            <p className="text-text-secondary text-lg leading-relaxed mb-6 font-light">{tr("content.leia.isn.t.built.on.generic.ai.models.she..1f69634cef")}</p>
            <ul className="space-y-3">
              {[
            tr("phase4.media.articles.what-leia-can-and-cannot-do.description"),
            tr("content.every.health.response.is.filtered.through..be3090a6a6"),
            tr("content.leia.learns.your.family.s.unique.patterns..701ed95e40"),
            tr("content.a.foundation.designed.for.future.market.an.99b0cfea6e"),
            tr("content.a.structured.space.for.questions.encourage.143448f788")
        ].map((item) => (<li key={item} data-motion-reveal className="flex items-center gap-3 text-text-secondary">
                  <div className="w-5 h-5 rounded-full bg-leia/15 flex items-center justify-center shrink-0">
                    <Zap size={10} className="text-leia"/>
                  </div>
                  {item}
                </li>))}
            </ul>
          </div>

          {/* Leia visual card */}
          <div className="relative leia-presence group">
            <div className="leia-orbit" aria-hidden="true">
              {[0, 1, 2, 3, 4].map((item) => <span key={item} style={{ '--orbit-index': item } as React.CSSProperties}/>) }
            </div>
            <div className="relative min-h-[34rem] lg:min-h-[36rem] rounded-4xl overflow-hidden shadow-float bg-gradient-to-br from-leia/15 to-primary/10 transition-transform duration-500 group-hover:scale-[1.01]">
              <ResponsiveImage src={mediaRegistry.meetLeia.image!} alt="" aria-hidden="true" width="935" height="1683" loading="lazy" decoding="async" className="absolute inset-0 w-full h-full object-cover object-center scale-105 blur-2xl opacity-25"/>
              <ResponsiveImage src={mediaRegistry.meetLeia.image!} alt={tr("content.leia.ai.family.intelligence.guide.2ac7e48cbc")} width="935" height="1683" loading="lazy" decoding="async" className="leia-focus-image relative w-full h-[34rem] lg:h-[36rem] object-contain object-center"/>
              <span className="leia-eye-focus" aria-hidden="true"/>
              <div className="absolute inset-0 bg-gradient-to-t from-text-primary/60 via-transparent to-transparent"/>
              <span className="leia-signal-ring !top-[36%]" aria-hidden="true"/>
              <span className="leia-signal-ring !top-[36%] [animation-delay:1.05s]" aria-hidden="true"/>
              <div className="absolute bottom-6 left-6 right-6">
                <div className="glass rounded-3xl p-4">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-leia to-primary flex items-center justify-center">
                      <Brain size={16} className="text-white"/>
                    </div>
                    <div>
                      <p className="font-semibold text-text-primary text-sm">{tr("content.leia.e71b60237e")}</p>
                      <p className="text-text-muted text-xs">{tr("phase4.media.articles.what-leia-can-and-cannot-do.description")}</p>
                      <span className="mt-1.5 flex gap-1 text-leia" aria-hidden="true">
                        <span className="leia-thinking-dot"/><span className="leia-thinking-dot [animation-delay:.16s]"/><span className="leia-thinking-dot [animation-delay:.32s]"/>
                      </span>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    {[tr("content.nutrition.acfa4f5ea2"), tr("content.sleep.21d9760fdb"), tr("content.mood.c7f51ad62f"), tr("content.activity.3d37c12f3c")].map((tag) => (<span key={tag} className="px-2 py-1 bg-primary/10 text-primary text-[10px] font-semibold rounded-full">
                        {tag}
                      </span>))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="mb-20" data-motion-reveal>
          <div className="text-center mb-10"><span className="section-tag mx-auto mb-4">{tr("phase20.family.welcome")}</span><h3 className="font-serif text-3xl sm:text-4xl font-bold text-text-primary">{tr("phase11.leia.media.title")}</h3></div>
          <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-5">
            {leiaExperience.map(([title, description, message], index) => <article key={`${title}-${index}`} className="card-base p-6 flex flex-col"><span className="text-leia text-xs font-bold mb-3">Leia · {tr("phase3.status.planned")}</span><h3 className="font-serif text-xl font-bold text-text-primary mb-2">{title}</h3><p className="text-text-secondary text-sm leading-relaxed mb-5">{description}</p><div className="mt-auto rounded-2xl bg-leia/8 border border-leia/10 p-4 text-sm text-text-primary">“{message}”</div><a href="#early-access" className="mt-5 text-sm font-semibold text-primary hover:underline">{tr("phase11.cta.askLeia")}</a></article>)}
          </div>
        </div>

        {/* Capabilities grid */}
        <h3 className="font-serif text-3xl font-bold text-text-primary text-center mb-10">{tr("content.what.leia.can.do.bfa08d6a3b")}</h3>
        <p className="text-center text-text-secondary max-w-3xl mx-auto -mt-6 mb-10">{tr("phase11.leia.story.description")}</p>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-20">
          {capabilities.map(({ icon: Icon, title, description, color, bg, tag }) => (<div key={title} data-motion-card className="group relative overflow-hidden p-6 rounded-3xl bg-white/85 backdrop-blur-xl border border-white/80 shadow-card
                         hover:border-leia/20 hover:shadow-card transition-all duration-300">
              <div className="flex items-start justify-between mb-4">
                <div className={`w-11 h-11 rounded-2xl ${bg} flex items-center justify-center 
                                group-hover:scale-110 transition-transform duration-200`}>
                  <Icon size={22} className={color}/>
                </div>
                <span className={`px-2 py-1 rounded-full text-[10px] font-bold uppercase tracking-wide ${bg} ${color}`}>
                  {tag}
                </span>
              </div>
              <h3 className="font-semibold text-text-primary mb-2">{title}</h3>
              <p className="text-text-secondary text-sm leading-relaxed">{description}</p>
            </div>))}
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-12" data-motion-reveal>
          {[
            [tr("content.you.asked.1ae5549106"), tr("phase3.preview.familyQuestion")],
            [tr("content.leia.says.b72630c6e1"), tr("phase3.preview.leiaAnswer")],
            [tr("content.source.6da13addb0"), tr("phase3.preview.source")],
            [tr("content.confidence.82fa7d52c8"), tr("phase3.preview.boundary")],
          ].map(([title, description]) => (<div key={title} className="card-base p-5"><p className="text-leia text-xs font-semibold mb-2">{title}</p><p className="text-text-primary text-sm font-medium">{description}</p></div>))}
        </div>
        <div className="mt-10 p-5 rounded-3xl bg-accent/10 border border-accent/20 text-center" data-motion-reveal>
          <p className="text-text-secondary text-sm leading-relaxed max-w-4xl mx-auto">{tr("phase11.healthcare.boundary")}</p>
        </div>

        {/* Roadmap */}
        <div className="p-8 sm:p-10 rounded-4xl bg-white border border-text-primary/5 shadow-soft">
          <h3 className="font-serif text-2xl font-bold text-text-primary mb-8 text-center">{tr("content.leia.s.development.roadmap.a6fb69134a")}</h3>
          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-6 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary via-leia to-primary/20"/>
            <div className="space-y-6 pl-16">
              {roadmapItems.map(({ phase, title, status, color }) => (<div key={title} data-motion-reveal className="relative flex items-center gap-4">
                  {/* Dot */}
                  <div className={`absolute -left-10 w-4 h-4 rounded-full ${color} 
                                  ${status === 'foundation' ? 'animate-pulse-soft' : ''} 
                                  border-2 border-white shadow-soft`}/>
                  <div className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wide shrink-0
                                  ${status === 'foundation' ? 'bg-primary/10 text-primary' :
                status === 'soon' ? 'bg-accent/15 text-accent-dark' :
                    'bg-text-primary/5 text-text-muted'}`}>
                    {phase}
                  </div>
                  <h3 className="font-semibold text-text-primary">{title}</h3>
                  {status === 'foundation' && (<span className="ml-auto px-2 py-0.5 bg-primary text-white text-[10px] font-bold rounded-full">
                      {tr("phase3.status.foundation")}
                    </span>)}
                </div>))}
            </div>
          </div>

          <div className="mt-8 text-center">
            <a href="#early-access" className="inline-flex items-center gap-2 text-leia font-semibold text-sm hover:underline">{tr("content.get.early.access.to.new.features.28998879d2")}<ArrowRight size={14}/>
            </a>
            <a href="#story" className="inline-flex items-center gap-2 text-primary font-semibold text-sm hover:underline ml-6">{tr("phase11.cta.followLeia")}<ArrowRight size={14}/></a>
          </div>
        </div>
      </div>
    </section>);
}
