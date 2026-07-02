import { tr } from '../localization/runtime';
import ResponsiveImage from './ResponsiveImage';
import { mediaRegistry } from '../content/mediaRegistry';
import { Smartphone, Bell, TrendingUp, Heart, CheckCircle2, Star } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import AbstractVisual, { type AbstractVisualVariant } from './AbstractVisual';
import ResponsiveVideo from './ResponsiveVideo';
import { videoRegistry, type VideoRegistryKey } from '../media/videoRegistry';
const screens = [
    {
        title: tr("content.pregnancy.e7511e02e6"),
        bg: 'from-primary/10 to-primary/5',
        preview: [
            { label: tr("content.week.24.of.pregnancy.1a9d520c54"), value: tr("phase3.preview.pregnancyDay"), color: 'text-primary' },
            { label: tr("content.baby.size.d0c93d61ab"), value: tr("phase3.preview.sizeExample"), color: 'text-text-primary' },
            { label: tr("content.next.appointment.45b9f9e3d6"), value: tr("phase3.preview.appointment"), color: 'text-accent-dark' },
            { label: tr("content.today.s.task.0cf9a0ebca"), value: tr("phase3.preview.observation"), color: 'text-leia' }
        ],
    },
    {
        title: tr("content.baby.tracker.f619b4eca0"),
        bg: 'from-accent/15 to-accent/5',
        preview: [
            { label: tr("content.last.feed.e2e40b8b47"), value: tr("phase3.preview.recently"), color: 'text-accent-dark' },
            { label: tr("content.sleep.total.d1cec054d0"), value: tr("phase3.preview.dailySummary"), color: 'text-leia' },
            { label: tr("content.weight.69c0b81540"), value: tr("phase3.preview.trend"), color: 'text-primary' },
            { label: tr("content.mood.c16981e681"), value: tr("phase3.preview.familyNote"), color: 'text-gold-dark' }
        ],
    },
    {
        title: tr("content.mom.0967082f2a"),
        bg: 'from-gold/15 to-primary/5',
        preview: [
            { label: tr("content.mood.c16981e681"), value: tr("phase3.preview.familyNote"), color: 'text-primary' },
            { label: tr("content.wellness.score.4edf927bfa"), value: tr("phase3.preview.trend"), color: 'text-leia' },
            { label: tr("content.activity.3d37c12f3c"), value: tr("phase3.preview.dailySummary"), color: 'text-accent-dark' },
            { label: tr("content.leia.says.b72630c6e1"), value: tr("phase3.preview.leiaAnswer"), color: 'text-gold-dark' }
        ],
    },
    {
        title: tr("content.leia.chat.539ba1fd24"),
        bg: 'from-leia/10 to-leia/5',
        preview: [
            { label: tr("content.you.asked.1ae5549106"), value: tr("phase3.preview.familyQuestion"), color: 'text-text-secondary' },
            { label: tr("content.leia.says.b72630c6e1"), value: tr("phase3.preview.leiaAnswer"), color: 'text-leia' },
            { label: tr("content.confidence.82fa7d52c8"), value: tr("phase3.preview.boundary"), color: 'text-accent-dark' },
            { label: tr("content.source.6da13addb0"), value: tr("phase3.preview.source"), color: 'text-gold-dark' }
        ],
    }
];
const highlights = [
    { icon: Bell, title: tr("content.smart.alerts.50506514da"), description: tr("content.personalized.reminders.for.vaccines.milest.1f2f78f8a2") },
    { icon: TrendingUp, title: tr("content.growth.analytics.5ab5b6bb49"), description: tr("content.beautiful.charts.showing.your.baby.s.progr.56023a7c78") },
    { icon: Heart, title: tr("content.wellness.score.4edf927bfa"), description: tr("content.daily.family.wellbeing.score.based.on.mult.5b9fcbccb1") },
    { icon: CheckCircle2, title: tr("content.task.management.59d207ee35"), description: tr("content.never.miss.an.important.step.in.your.paren.ef03645b10") }
];
const familyJourneys = [
    { title: tr("content.pregnancy.e7511e02e6"), description: tr("content.week.by.week.tracking.symptom.management.b.410a6f3f87"), benefit: tr("phase3.preview.observation"), scenario: tr("phase3.preview.appointment"), visual: 'family-garden' as AbstractVisualVariant },
    { title: tr("content.baby.13c3d98d3a"), description: tr("content.development.milestones.feeding.logs.sleep..f48d50550b"), benefit: tr("phase3.preview.dailySummary"), scenario: tr("phase3.preview.familyNote"), visual: 'baby-room' as AbstractVisualVariant },
    { title: tr("content.mom.0967082f2a"), description: tr("content.postpartum.recovery.mental.health.nutritio.bd476fb341"), benefit: tr("content.wellness.score.4edf927bfa"), scenario: tr("content.mood.c7f51ad62f"), visual: 'family-garden' as AbstractVisualVariant },
    { title: tr("content.family.4efb6cb7c0"), description: tr("content.partner.bonding.family.routines.relationsh.74a9ebc988"), benefit: tr("content.task.management.59d207ee35"), scenario: tr("phase20.family.leiaGuide"), visual: 'ecosystem-map' as AbstractVisualVariant },
    { title: tr("content.community.bfd58ee3a2"), description: tr("phase11.community.description"), benefit: tr("phase3.principles.trust"), scenario: tr("phase3.roadmap.regionalLearning"), visual: 'community' as AbstractVisualVariant },
    { title: tr("content.leia.e71b60237e"), description: tr("phase11.leia.story.description"), benefit: tr("phase3.preview.leiaAnswer"), scenario: tr("phase3.preview.boundary"), visual: 'leia-signal' as AbstractVisualVariant },
];
const mediaPresentation = [
    [tr("content.the.app.e37142db23"), 'family-garden'],
    [tr("phaseX.media.leia"), 'leia-signal'],
    [tr("phaseX.media.family"), 'family-garden'],
    [tr("phaseX.media.healthcare"), 'healthcare'],
    [tr("phaseX.media.community"), 'community'],
    [tr("phaseX.media.app"), 'knowledge-library'],
    [tr("phaseX.media.phone"), 'baby-room'],
    [tr("phaseX.media.video"), 'leia-signal'],
    [tr("phaseX.media.partner"), 'ecosystem-map'],
    [tr("phaseX.media.global"), 'ecosystem-map'],
] as const;
const mediaCenter: Array<[string, '16:9' | '9:16' | '1:1', VideoRegistryKey]> = [
    [tr("phase11.hero.title"), '16:9', 'hero'],
    [tr("phaseX.media.leia"), '16:9', 'leiaStory'],
    [tr("phaseX.media.family"), '16:9', 'vision'],
    [tr("phaseX.media.app"), '16:9', 'vision'],
    [tr("phaseX.media.healthcare"), '1:1', 'healthcare'],
    [tr("content.for.investors.ef3c7b2ffe"), '16:9', 'investor'],
    [tr("phaseX.media.partner"), '1:1', 'advertiser'],
    [tr("phaseX.media.community"), '9:16', 'community'],
] as const;
export default function AppShowcase() {
    const [activeScreen, setActiveScreen] = useState(1);
    const showcaseRef = useRef<HTMLDivElement>(null);
    useEffect(() => {
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
        const timer = window.setInterval(() => setActiveScreen((current) => (current + 1) % screens.length), 5200);
        return () => window.clearInterval(timer);
    }, []);
    useEffect(() => {
        const showcase = showcaseRef.current;
        if (!showcase || showcase.scrollWidth <= showcase.clientWidth) return;
        const card = showcase.querySelectorAll<HTMLElement>('.device-showcase-card')[activeScreen];
        if (!card) return;
        const left = card.offsetLeft - (showcase.clientWidth - card.offsetWidth) / 2;
        showcase.scrollTo({ left, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
    }, [activeScreen]);
    return (<section id="app" className="section-padding bg-white relative overflow-hidden">
      <div className="absolute -top-32 right-0 w-[500px] h-[500px] orb bg-primary/5 pointer-events-none"/>
      <div className="absolute -bottom-32 left-0 w-[400px] h-[400px] orb bg-accent/8 pointer-events-none"/>

      <div className="max-w-7xl mx-auto relative">
        <div className="text-center mb-16">
          <div className="section-tag mx-auto mb-6">
            <Smartphone size={12}/>
            <span>{tr("content.the.app.e37142db23")}</span>
          </div>
          <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold text-text-primary leading-tight mb-6">{tr("content.beautiful.design.d2f3e42155")}{' '}
            <span className="gradient-text italic">{tr("content.powerful.dd09dbe26e")}</span>{' '}{tr("content.intelligence.70e4c43c9c")}</h2>
          <p className="text-text-secondary text-xl leading-relaxed max-w-2xl mx-auto font-light">{tr("content.every.pixel.designed.for.the.exhausted.new.109a3a680f")}</p>
        </div>

        <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-5 mb-16" data-motion-reveal>
          {familyJourneys.map(({ title, description, benefit, scenario, visual }) => (<article key={title} className="card-base overflow-hidden group" data-motion-card>
            <div className="h-36 overflow-hidden"><AbstractVisual variant={visual} title={title} className="w-full h-full transition-transform duration-500 group-hover:scale-[1.03]"/></div>
            <div className="p-6"><h3 className="font-serif text-xl font-bold text-text-primary mb-2">{title}</h3><p className="text-text-secondary text-sm leading-relaxed mb-4">{description}</p>
              <div className="space-y-2 mb-5"><p className="text-xs text-primary font-semibold">{benefit}</p><p className="text-xs text-text-muted">{scenario}</p></div>
              <a href="#early-access" className="inline-flex text-sm font-semibold text-primary hover:underline">{tr("phaseX.cta.startFamilyJourney")}</a>
            </div>
          </article>))}
        </div>

        {/* Phone mockups */}
        <div ref={showcaseRef} className="device-showcase-shell mb-16 px-4 overflow-x-auto no-scrollbar pb-6">
          <div className="device-showcase-track flex justify-center items-end gap-4 sm:gap-8 min-w-max mx-auto">
          {screens.map(({ title, bg, preview }, index) => (<div key={title} className={`device-showcase-card shrink-0 w-64 sm:w-72 ${index === activeScreen ? 'is-active z-10' : 'opacity-75'} transition-all duration-700`}>
              {/* Phone frame */}
              <div className="device-frame relative bg-text-primary rounded-[2.5rem] p-2 shadow-float" data-motion-card>
                <span className="device-reflection" aria-hidden="true"/>
                <div className="rounded-[2rem] overflow-hidden">
                  {/* Notch */}
                  <div className="relative bg-text-primary h-6 flex items-center justify-center">
                    <div className="w-20 h-3.5 bg-black rounded-full"/>
                  </div>

                  {/* Screen */}
                  <div className={`bg-gradient-to-br ${bg} min-h-[480px] p-4 relative`}>
                    {/* Status bar */}
                    <div className="flex justify-between items-center mb-4">
                      <span className="text-[10px] text-text-secondary font-medium">9:41</span>
                      <div className="flex items-center gap-1">
                        <div className="w-3 h-1.5 rounded-sm bg-text-muted"/>
                        <div className="w-1 h-1 rounded-full bg-text-muted"/>
                      </div>
                    </div>

                    {/* App header */}
                    <div className="flex items-center gap-2 mb-5">
                      {title === tr("content.leia.chat.539ba1fd24") ? (<ResponsiveImage src={mediaRegistry.appShowcase.image!} alt={tr("content.leia.e71b60237e")} width="1122" height="1402" loading="lazy" decoding="async" sizes="28px" className="w-7 h-7 rounded-xl object-cover object-top"/>) : (<div className="w-7 h-7 rounded-xl bg-primary flex items-center justify-center">
                          <span className="text-white text-xs font-bold">B</span>
                        </div>)}
                      <span className="font-semibold text-text-primary text-sm">{title}</span>
                    </div>

                    {/* Content cards */}
                    <div className="space-y-2.5">
                      {preview.map(({ label, value, color }) => (<div key={label} className="bg-white/80 rounded-2xl p-3">
                          <p className="text-[10px] text-text-muted mb-0.5">{label}</p>
                          <p className={`text-xs font-semibold ${color}`}>{value}</p>
                        </div>))}
                    </div>

                    {/* Demo status */}
                    <div className="planned-state absolute bottom-4 right-4 flex items-center gap-1 text-[10px] font-semibold text-gold-dark bg-gold/15 px-2 py-1 rounded-full">
                      <Star size={10}/>{tr("phase3.status.planned")}
                    </div>
                  </div>
                </div>
              </div>

              {/* Label */}
              <p className="text-center font-semibold text-text-primary mt-4 text-sm">{title}</p>
            </div>))}
          </div>
        </div>

        {/* Highlights grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {highlights.map(({ icon: Icon, title, description }) => (<div key={title} data-motion-card className="p-6 rounded-3xl bg-bg border border-primary/10 hover:border-primary/20 
                         hover:shadow-soft transition-all duration-300 group text-center">
              <div className="w-12 h-12 rounded-2xl bg-primary/10 text-primary flex items-center justify-center 
                              mx-auto mb-4 group-hover:bg-primary group-hover:text-white transition-all duration-300">
                <Icon size={22}/>
              </div>
              <h3 className="font-semibold text-text-primary mb-2">{title}</h3>
              <p className="text-text-secondary text-sm leading-relaxed">{description}</p>
            </div>))}
        </div>

        <div className="mt-20" data-motion-reveal>
          <div className="text-center mb-10"><span className="section-tag mx-auto mb-4">{tr("content.the.app.e37142db23")}</span><h3 className="font-serif text-3xl sm:text-4xl font-bold text-text-primary">{tr("phase11.leia.media.title")}</h3><p className="text-text-secondary mt-3">{tr("content.beautiful.design.d2f3e42155")} · {tr("content.powerful.dd09dbe26e")} · {tr("content.intelligence.70e4c43c9c")}</p></div>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
            {mediaPresentation.map(([title, visual]) => <div key={title} className="card-base overflow-hidden"><div className="h-28"><AbstractVisual variant={visual as AbstractVisualVariant} title={title} className="w-full h-full"/></div><p className="p-3 text-xs font-semibold text-text-primary text-center">{title}</p></div>)}
          </div>
        </div>

        <div className="mt-20" data-motion-reveal>
          <div className="text-center mb-10"><span className="section-tag mx-auto mb-4">{tr("phase11.leia.media.eyebrow")}</span><h3 className="font-serif text-3xl sm:text-4xl font-bold text-text-primary">{tr("phase11.leia.media.title")}</h3><p className="text-text-secondary mt-3 max-w-2xl mx-auto">{tr("phase11.leia.story.description")}</p></div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">{mediaCenter.map(([title, ratio, videoKey]) => <article key={`${title}-${ratio}`} className="card-base overflow-hidden group"><ResponsiveVideo video={videoRegistry[videoKey]} aspect={ratio} title={title} unavailableLabel={tr("phase11.early.benefit.previews")} retryLabel={tr("system.retry")} className="w-full"/><div className="p-5"><h3 className="font-semibold text-text-primary mb-2">{title}</h3><p className="text-text-secondary text-xs mb-4">{tr("phase11.early.benefit.previews")}</p><a href="#early-access" className="text-primary text-xs font-semibold hover:underline">{tr("content.join.early.access.ca500d1f8a")}</a></div></article>)}</div>
        </div>

        {/* Product preview status */}
        <p className="mt-12 text-center text-text-secondary max-w-3xl mx-auto leading-relaxed" data-motion-reveal>{tr("phase11.early.benefit.shape")} · {tr("phase11.early.benefit.previews")} · {tr("phase11.early.benefit.leia")}</p>
        <div className="mt-6 flex flex-wrap justify-center gap-4" data-motion-reveal>
          <div className="flex items-center gap-3 px-6 py-3.5 bg-text-primary rounded-2xl shadow-card cursor-default">
            <div className="text-white">
              <div className="text-[10px] leading-tight opacity-70">{tr("content.the.app.e37142db23")}</div>
              <div className="text-sm font-bold leading-tight">{tr("content.dashboard.d87f47b47e")}</div>
              <div className="text-[9px] leading-tight text-primary mt-1">{tr("phase3.status.planned")}</div>
            </div>
          </div>
          <div className="flex items-center gap-3 px-6 py-3.5 bg-text-primary rounded-2xl shadow-card cursor-default">
            <div className="text-white">
              <div className="text-[10px] leading-tight opacity-70">{tr("content.leia.e71b60237e")}</div>
              <div className="text-sm font-bold leading-tight">{tr("content.leia.chat.539ba1fd24")}</div>
              <div className="text-[9px] leading-tight text-primary mt-1">{tr("phase3.status.planned")}</div>
            </div>
          </div>
          <a href="#early-access" className="flex items-center gap-2 px-6 py-3.5 bg-primary/10 rounded-2xl border border-primary/20 hover:bg-primary/15 transition-colors">
            <span className="text-primary font-semibold text-sm">{tr("content.join.early.access.ca500d1f8a")}</span>
          </a>
          <a href="#leia" className="btn-secondary">{tr("phase11.cta.meetLeia")}</a>
        </div>
      </div>
    </section>);
}
