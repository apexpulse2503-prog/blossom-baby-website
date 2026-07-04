import { tr } from '../localization/runtime';
import ResponsiveImage from './ResponsiveImage';
import { Brain, Heart, Stethoscope, Sparkles, MessageCircle, TrendingUp, Shield, BookOpen } from 'lucide-react';
import { mediaRegistry } from '../content/mediaRegistry';
const features = [
    {
        icon: Brain,
        title: tr("content.labels.aiLearningCompanion"),
        description: tr("phase4.media.articles.what-leia-can-and-cannot-do.description"),
        color: 'bg-leia/10 text-leia',
        bg: 'from-leia/5 to-transparent',
    },
    {
        icon: Heart,
        title: tr("content.community.bfd58ee3a2"),
        description: tr("content.a.structured.space.for.questions.encourage.143448f788"),
        color: 'bg-primary/10 text-primary',
        bg: 'from-primary/5 to-transparent',
    },
    {
        icon: Stethoscope,
        title: tr("content.medical.safety.layer.b9d3c6740a"),
        description: tr("content.every.health.response.is.filtered.through..be3090a6a6"),
        color: 'bg-accent/20 text-accent-dark',
        bg: 'from-accent/5 to-transparent',
    },
    {
        icon: MessageCircle,
        title: tr("content.voice.chat.interface.a8ed6a8c87"),
        description: tr("content.speak.naturally.to.leia.she.understands.co.75d13cf9d9"),
        color: 'bg-gold/15 text-gold-dark',
        bg: 'from-gold/5 to-transparent',
    },
    {
        icon: TrendingUp,
        title: tr("content.developmental.tracking.0abf8937c3"),
        description: tr("content.leia.learns.your.family.s.unique.patterns..701ed95e40"),
        color: 'bg-leia/10 text-leia',
        bg: 'from-leia/5 to-transparent',
    },
    {
        icon: BookOpen,
        title: tr("content.evidence.based.knowledge.69ffde0f71"),
        description: tr("content.every.health.response.is.filtered.through..be3090a6a6"),
        color: 'bg-primary/10 text-primary',
        bg: 'from-primary/5 to-transparent',
    }
];
const trustBadges = [
    { label: tr("content.labels.gdprCompliant"), icon: Shield },
    { label: tr("content.medical.advisory.board.ca631ddb90"), icon: Stethoscope },
    { label: tr("content.privacy.first.b8351db60b"), icon: Shield },
    { label: tr("content.evidence.based.3e156e47e4"), icon: BookOpen }
];
export default function WhoIsLeia() {
    return (<section id="leia-intro" className="section-padding bg-white relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-96 h-96 orb bg-leia/8 pointer-events-none"/>
      <div className="absolute bottom-0 left-0 w-64 h-64 orb bg-primary/8 pointer-events-none"/>

      <div className="max-w-7xl mx-auto relative">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left: Visual */}
          <div className="relative order-2 lg:order-1">
            {/* Main Leia card */}
            <div className="relative leia-presence group">
              <div className="aspect-[4/5] rounded-4xl overflow-hidden shadow-float bg-gradient-to-br from-primary-light/20 to-bg transition-transform duration-500 group-hover:scale-[1.01]">
                <ResponsiveImage src={mediaRegistry.whoIsLeia.image!} alt={tr("content.leia.your.ai.family.companion.0115aff71a")} width="1122" height="1402" loading="lazy" decoding="async" className="w-full h-full object-contain object-top"/>
                <div className="absolute inset-0 bg-gradient-to-t from-text-primary/30 via-transparent to-transparent"/>
                <span className="leia-signal-ring" aria-hidden="true"/>
                <span className="leia-signal-ring [animation-delay:1.05s]" aria-hidden="true"/>
              </div>

              {/* Floating chat bubble */}
              <div className="absolute -right-4 top-12 glass rounded-3xl p-4 shadow-float max-w-[220px] animate-float">
                <div className="flex items-start gap-3">
                  <div className="w-9 h-9 rounded-2xl bg-gradient-leia flex items-center justify-center shrink-0">
                    <Sparkles size={16} className="text-white"/>
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-text-primary mb-1">{tr("content.leia.e71b60237e")}</p>
                    <p className="text-xs text-text-secondary leading-relaxed">{tr("content.your.baby.is.entering.the.20.week.mileston.98ce09da70")}</p>
                    <span className="mt-2 flex gap-1 text-leia" aria-hidden="true">
                      <span className="leia-thinking-dot"/><span className="leia-thinking-dot [animation-delay:.16s]"/><span className="leia-thinking-dot [animation-delay:.32s]"/>
                    </span>
                  </div>
                </div>
              </div>

              {/* Stats card */}
              <div className="absolute -left-4 bottom-16 glass rounded-3xl p-4 shadow-float animate-float-slow">
                <p className="text-xs text-text-secondary font-medium mb-2">{tr("content.weekly.progress.37ef30aad0")}</p>
                <div className="flex items-center gap-3">
                  <div className="flex-1 bg-primary/10 rounded-full h-2">
                    <div className="bg-primary h-2 rounded-full w-[68%] shimmer"/>
                  </div>
                  <span className="text-sm font-bold text-primary">{tr("content.week.28.567961b7b3")}</span>
                </div>
                <p className="text-xs text-text-muted mt-1.5">{tr("content.trimester.3.begins.soon.c1f87ec68f")}</p>
              </div>
            </div>
          </div>

          {/* Right: Content */}
          <div className="order-1 lg:order-2">
            <div className="section-tag mb-6">
              <Sparkles size={12}/>
              <span>{tr("content.meet.your.guide.3835625bcf")}</span>
            </div>

            <h2 className="font-serif text-4xl sm:text-5xl font-bold text-text-primary leading-tight mb-6">{tr("content.meet.c8b4225072")}{' '}
              <span className="gradient-text italic">{tr("content.leia.e71b60237e")}</span>
              {' '}—{' '}
              <br className="hidden sm:block"/>{tr("content.your.family.s.f94cf69c8e")}{' '}
              <span className="text-leia">{tr("content.leia.ai.companion.ee9a34cddc")}</span>
            </h2>

            <p className="text-text-secondary text-lg leading-relaxed mb-8 font-light">{tr("content.leia.isn.t.just.another.chatbot.she.s.an.i.63116bafe5")}</p>
            <p className="text-text-primary text-sm leading-relaxed mb-8 font-medium">{tr("phase19.copy.leia")}</p>

            {/* Features grid */}
            <div className="grid sm:grid-cols-2 gap-4 mb-8">
              {features.slice(0, 4).map(({ icon: Icon, title, description, color }) => (<div key={title} data-motion-card className="relative group p-4 rounded-2xl border border-text-primary/5 hover:border-primary/20 
                             hover:shadow-soft transition-all duration-300 cursor-default">
                  <div className={`w-9 h-9 rounded-xl ${color} flex items-center justify-center mb-3 
                                  group-hover:scale-110 transition-transform duration-200`}>
                    <Icon size={18}/>
                  </div>
                  <h3 className="font-semibold text-text-primary text-sm mb-1">{title}</h3>
                  <p className="text-text-muted text-xs leading-relaxed">{description}</p>
                </div>))}
            </div>

            {/* Trust badges */}
            <div className="flex flex-wrap gap-2">
              {trustBadges.map(({ label, icon: Icon }) => (<div key={label} className="flex items-center gap-1.5 px-3 py-1.5 bg-accent/10 text-accent-dark 
                             text-xs font-semibold rounded-full">
                  <Icon size={11}/>
                  {label}
                </div>))}
            </div>
          </div>
        </div>

        {/* Bottom feature row */}
        <div className="mt-20 grid sm:grid-cols-2 gap-6">
          {features.slice(4).map(({ icon: Icon, title, description, color, bg }) => (<div key={title} data-motion-card className={`p-6 rounded-3xl bg-gradient-to-br ${bg} border border-text-primary/5 
                          hover:border-primary/20 hover:shadow-card transition-all duration-300`}>
              <div className={`w-11 h-11 rounded-2xl ${color} flex items-center justify-center mb-4`}>
                <Icon size={22}/>
              </div>
              <h3 className="font-semibold text-text-primary mb-2">{title}</h3>
              <p className="text-text-secondary text-sm leading-relaxed">{description}</p>
            </div>))}
        </div>
        <div className="mt-12 p-8 rounded-4xl bg-bg border border-primary/10" data-motion-reveal>
          <div className="text-center max-w-3xl mx-auto mb-8"><h3 className="font-serif text-3xl font-bold text-text-primary mb-3">{tr("content.what.is.leia.and.how.does.she.help.my.fami.1b3d08835e")}</h3><p className="text-text-secondary">{tr("content.leia.is.your.ai.family.companion.trained.o.67cd8ea62a")}</p></div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              [tr("content.pregnancy.e7511e02e6"), tr("phase3.preview.familyQuestion")],
              [tr("content.baby.13c3d98d3a"), tr("phase3.preview.observation")],
              [tr("content.family.4efb6cb7c0"), tr("phase3.preview.familyNote")],
              [tr("content.healthcare.bb6cad8763"), tr("phase3.preview.appointment")],
            ].map(([title, description]) => (<div key={title} className="card-base p-4"><p className="font-semibold text-text-primary text-sm">{title}</p><p className="text-text-secondary text-xs mt-2">{description}</p></div>))}
          </div>
        </div>
        <div className="mt-10 flex flex-wrap justify-center gap-3" data-motion-reveal>
          <a href="#leia" className="btn-primary">{tr("phase11.cta.meetLeia")}</a>
          <a href="#ecosystem" className="btn-secondary">{tr("phase11.cta.exploreEcosystem")}</a>
        </div>
      </div>
    </section>);
}
