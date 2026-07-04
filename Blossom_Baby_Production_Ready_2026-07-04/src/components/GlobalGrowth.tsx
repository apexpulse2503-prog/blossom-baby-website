import { tr } from '../localization/runtime';
import { Globe, TrendingUp, Users, MapPin, ArrowRight } from 'lucide-react';
import LocalizedLink from '../localization/LocalizedLink';
const regions = [
    { name: tr("content.europe.576347ec82"), focus: tr("phase3.roadmap.regionalLearning"), status: tr("phase3.status.roadmap"), color: 'bg-primary', flag: '🇪🇺' },
    { name: tr("content.eastern.europe.25e98506f4"), focus: tr("phase3.roadmap.referenceContent"), status: tr("phase3.status.foundation"), color: 'bg-leia', flag: '🇺🇦' },
    { name: tr("content.north.america.247ce5d5d9"), focus: tr("phase3.roadmap.partnerReadiness"), status: tr("phase3.status.roadmap"), color: 'bg-gold', flag: '🇺🇸' },
    { name: tr("content.asia.pacific.37e6c7f751"), focus: tr("phase3.roadmap.languageFoundation"), status: tr("phase3.status.roadmap"), color: 'bg-accent-dark', flag: '🌏' },
    { name: tr("content.middle.east.fb4e5d7285"), focus: tr("phase3.roadmap.languageFoundation"), status: tr("phase3.status.roadmap"), color: 'bg-primary/70', flag: '🌍' },
    { name: tr("content.latin.america.c18994deea"), focus: tr("phase3.roadmap.regionalLearning"), status: tr("phase3.status.roadmap"), color: 'bg-leia/70', flag: '🌎' }
];
const milestones = [
    { year: tr("phase3.roadmap.now"), label: tr("phase3.status.foundation"), note: tr("phase3.roadmap.languageFoundation") },
    { year: tr("phase3.roadmap.next"), label: tr("phase3.roadmap.referenceContent"), note: tr("phase3.roadmap.referenceContent") },
    { year: tr("phase3.roadmap.next"), label: tr("phase3.roadmap.partnerReadiness"), note: tr("phase3.roadmap.partnerReadiness") },
    { year: tr("phase3.roadmap.then"), label: tr("phase3.roadmap.earlyAccess"), note: tr("phase3.roadmap.earlyAccess") },
    { year: tr("phase3.roadmap.then"), label: tr("phase3.roadmap.regionalLearning"), note: tr("phase3.roadmap.regionalLearning") },
    { year: tr("phase3.roadmap.later"), label: tr("phase3.roadmap.responsibleScale"), note: tr("phase3.roadmap.responsibleScale") }
];
const globalExperience = [
    [tr("phase3.metrics.ecosystem"), tr("content.global.family.infrastructure.660b8c4a58")],
    [tr("phase3.metrics.languages"), tr("content.localized.for.every.culture.language.and.h.e0c705bcbf")],
    [tr("phase11.healthcare.title"), tr("phase11.healthcare.description")],
    [tr("content.community.bfd58ee3a2"), tr("phase11.community.description")],
    [tr("content.advertising.opportunities.69e9cd3519"), tr("phase11.advertisers.description")],
    [tr("content.global.expansion.d60cbb2274"), tr("phase3.roadmap.responsibleScale")],
];
export default function GlobalGrowth() {
    return (<section id="growth" className="section-padding bg-bg relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-accent/5 via-transparent to-primary/5 pointer-events-none"/>

      <div className="max-w-7xl mx-auto relative">
        <div className="text-center mb-16">
          <div className="section-tag mx-auto mb-6">
            <Globe size={12}/>
            <span>{tr("content.global.reach.45e21bb253")}</span>
          </div>
          <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold text-text-primary leading-tight mb-6">{tr("content.growing.across.b5119ffd27")}{' '}
            <span className="gradient-text italic">{tr("content.every.continent.1d0c478cd6")}</span>
          </h2>
          <p className="text-text-secondary text-xl leading-relaxed max-w-2xl mx-auto font-light">{tr("content.blossom.baby.is.expanding.at.extraordinary.036e0b24b9")}</p>
          <p className="text-text-muted text-sm max-w-2xl mx-auto mt-4">{tr("content.fluent.in.6.languages.with.cultural.contex.72bc50a602")}</p>
        </div>

        {/* World Map Visual */}
        <div className="relative rounded-4xl overflow-hidden mb-12 bg-gradient-to-br from-primary/5 to-accent/5 
                        border border-primary/10 shadow-card">
          <div className="p-10 sm:p-16">
            {/* SVG World Map simplified */}
            <div className="relative aspect-[2/1] max-w-3xl mx-auto mb-8">
              <svg viewBox="0 0 800 400" className="w-full h-full opacity-30 fill-primary/30">
                {/* Simplified continent shapes */}
                <ellipse cx="200" cy="180" rx="120" ry="80"/>
                <ellipse cx="420" cy="160" rx="80" ry="70"/>
                <ellipse cx="560" cy="180" rx="100" ry="60"/>
                <ellipse cx="660" cy="200" rx="80" ry="60"/>
                <ellipse cx="300" cy="280" rx="60" ry="50"/>
                <ellipse cx="580" cy="300" rx="70" ry="50"/>
              </svg>

              {/* Pulsing dots for active regions */}
              {[
            { cx: '48%', cy: '42%', color: 'bg-primary', size: 'w-4 h-4' },
            { cx: '52%', cy: '38%', color: 'bg-leia', size: 'w-3 h-3' },
            { cx: '26%', cy: '45%', color: 'bg-gold', size: 'w-3 h-3' },
            { cx: '68%', cy: '44%', color: 'bg-accent-dark', size: 'w-2 h-2' },
            { cx: '56%', cy: '55%', color: 'bg-primary/70', size: 'w-2 h-2' },
            { cx: '36%', cy: '62%', color: 'bg-leia/70', size: 'w-2 h-2' }
        ].map((dot, i) => (<div key={i} className="absolute -translate-x-1/2 -translate-y-1/2" style={{ left: dot.cx, top: dot.cy }}>
                  <div className={`${dot.size} ${dot.color} rounded-full animate-ping opacity-75`}/>
                  <div className={`absolute inset-0 ${dot.size} ${dot.color} rounded-full`}/>
                </div>))}
            </div>

            {/* Stats row */}
            <div className="flex flex-wrap justify-center gap-8">
              {[
            { value: '26', label: tr("phase3.metrics.languages"), icon: MapPin, color: 'text-primary' },
            { value: '8', label: tr("phase3.metrics.coreJourneys"), icon: Users, color: 'text-leia' },
            { value: '3', label: tr("phase3.metrics.referenceLocales"), icon: TrendingUp, color: 'text-gold-dark' },
            { value: '1', label: tr("phase3.metrics.ecosystem"), icon: Globe, color: 'text-accent-dark' }
        ].map(({ value, label, icon: Icon, color }) => (<div key={label} className="text-center">
                  <Icon size={18} className={`${color} mx-auto mb-1`}/>
                  <div className={`font-serif text-3xl font-bold ${color}`}>{value}</div>
                  <div className="text-text-secondary text-xs font-medium mt-0.5">{label}</div>
                </div>))}
            </div>
          </div>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 mb-16" data-motion-reveal>
          {globalExperience.map(([title, description], index) => <article key={`${title}-${index}`} className="card-base p-6 flex flex-col"><span className="section-tag mb-4 w-fit">{index < 2 ? tr("phaseX.global.launching") : tr("content.coming.soon.04d2fd852a")}</span><h3 className="font-serif text-xl font-bold text-text-primary mb-3">{title}</h3><p className="text-text-secondary text-sm leading-relaxed mb-5">{description}</p><LocalizedLink to={index === 4 ? '/advertisers' : '/investors'} className="mt-auto text-sm font-semibold text-primary inline-flex items-center gap-2">{index === 4 ? tr("phaseX.cta.becomeFoundingPartner") : tr("phaseX.cta.learnVision")}<ArrowRight size={14}/></LocalizedLink></article>)}
        </div>

        {/* Regions grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-16">
          {regions.map(({ name, focus, status, color, flag }) => (<div key={name} className="card-base p-5 flex items-center gap-4 hover:shadow-float transition-all duration-300">
              <span className="text-3xl">{flag}</span>
              <div className="flex-1 min-w-0">
                <h3 className="font-semibold text-text-primary text-sm">{name}</h3>
                <p className="text-text-muted text-xs">{focus}</p>
              </div>
              <div className={`px-2.5 py-1 rounded-full text-white text-xs font-bold ${color}`}>
                {status}
              </div>
            </div>))}
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-16" data-motion-reveal>
          {[
            [tr("phase3.metrics.languages"), tr("content.localized.for.every.culture.language.and.h.e0c705bcbf")],
            [tr("phase3.principles.local"), tr("content.build.local.and.global.family.support.netw.69e88afa5f")],
            [tr("phase3.principles.context"), tr("content.a.foundation.designed.for.future.market.an.99b0cfea6e")],
            [tr("phase3.principles.trust"), tr("phase11.trust.description")],
          ].map(([title, description]) => (<div key={title} className="card-base p-5"><h3 className="font-semibold text-text-primary mb-2">{title}</h3><p className="text-text-secondary text-sm leading-relaxed">{description}</p></div>))}
        </div>

        <div className="mb-16 p-6 sm:p-10 rounded-4xl bg-white border border-primary/10" data-motion-reveal>
          <div className="text-center max-w-3xl mx-auto mb-8"><h3 className="font-serif text-3xl font-bold text-text-primary mb-3">{tr("phaseX.global.launchTitle")}</h3><p className="text-text-secondary">{tr("content.blossom.baby.is.expanding.at.extraordinary.036e0b24b9")}</p></div>
          <div className="grid md:grid-cols-3 gap-4">{[
            [tr("content.coming.soon.04d2fd852a"), tr("phase3.roadmap.referenceContent")],
            [tr("phaseX.global.launching"), tr("phase3.roadmap.regionalLearning")],
            [tr("phaseX.global.afterLaunch"), tr("phase3.roadmap.responsibleScale")],
          ].map(([title, description]) => (<div key={title} className="card-base p-5 text-center"><h3 className="font-semibold text-primary mb-2">{title}</h3><p className="text-text-secondary text-sm">{description}</p></div>))}</div>
        </div>

        {/* Growth timeline */}
        <div className="p-8 rounded-4xl bg-white border border-text-primary/5 shadow-soft">
          <h3 className="font-serif text-2xl font-bold text-text-primary mb-8 text-center">{tr("content.the.growth.journey.82236447c7")}</h3>
          <div className="flex items-end justify-between gap-2 h-32">
            {milestones.map(({ year, label, note }, i) => {
            const heights = [8, 16, 32, 52, 72, 100];
            return (<div key={year} className="flex-1 flex flex-col items-center gap-2">
                  <div className="w-full rounded-t-xl bg-gradient-to-t from-primary to-primary-light transition-all duration-700" style={{ height: `${heights[i]}%` }}/>
                  <div className="text-center">
                    <p className="text-[10px] font-bold text-text-primary">{label}</p>
                    <p className="text-[9px] text-text-muted">{year}</p>
                    {i >= 4 && (<span className="text-[9px] font-bold text-gold-dark bg-gold/10 px-1.5 py-0.5 rounded-full">
                        {note}
                      </span>)}
                  </div>
                </div>);
        })}
          </div>
        </div>

        <div className="text-center mt-10">
          <LocalizedLink to="/investors" className="btn-secondary inline-flex items-center gap-2">{tr("content.view.investor.deck.69827480eb")}<ArrowRight size={16}/>
          </LocalizedLink>
          <a href="#early-access" className="btn-primary inline-flex items-center gap-2 ml-3">{tr("phase11.cta.requestEarlyAccess")}</a>
        </div>
      </div>
    </section>);
}
