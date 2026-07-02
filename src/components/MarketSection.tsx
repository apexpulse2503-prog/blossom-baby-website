import { tr } from '../localization/runtime';
import { TrendingUp, DollarSign, Globe, BarChart3, Zap, ArrowRight } from 'lucide-react';
import LocalizedLink from '../localization/LocalizedLink';
import { analyticsService } from '../analytics/service';
const marketData = [
    {
        category: tr("content.global.parenting.app.market.6f1cfe20c2"),
        value: tr("phase3.status.roadmap"),
        cagr: tr("phase3.market.sourceReview"),
        year: tr("phase3.status.foundation"),
        color: 'bg-primary',
        description: tr("content.market.context.for.digital.family.products.f9160fec0a"),
    },
    {
        category: tr("content.family.healthcare.technology.d9414069c3"),
        value: tr("phase3.status.roadmap"),
        cagr: tr("phase3.market.sourceReview"),
        year: tr("phase3.status.foundation"),
        color: 'bg-leia',
        description: tr("content.market.context.for.connected.maternity.and.de580b101b"),
    },
    {
        category: tr("content.family.targeted.advertising.9cb4f39041"),
        value: tr("phase3.status.roadmap"),
        cagr: tr("phase3.market.sourceReview"),
        year: tr("phase3.status.foundation"),
        color: 'bg-gold',
        description: tr("content.market.context.for.trusted.brands.and.part.277ae7532e"),
    },
    {
        category: tr("content.family.data.analytics.a972cd3f98"),
        value: tr("phase3.status.roadmap"),
        cagr: tr("phase3.market.sourceReview"),
        year: tr("phase3.status.foundation"),
        color: 'bg-accent-dark',
        description: tr("content.a.structured.destination.for.validated.mar.2a2e88ac8f"),
    }
];
const validationRoadmap = [
    { stream: tr("content.family.technology.009ba4238e"), stage: tr("phase3.status.foundation"), color: 'bg-primary' },
    { stream: tr("content.healthcare.technology.e2e32b3ae1"), stage: tr("phase3.market.sourceReview"), color: 'bg-accent-dark' },
    { stream: tr("content.family.economy.bc3daf6d84"), stage: tr("phase3.status.roadmap"), color: 'bg-gold' },
    { stream: tr("content.reach.measurement.40f79eec51"), stage: tr("phase3.status.planned"), color: 'bg-leia' }
];
const investorNarrative = [
    { title: tr("phase11.investors.problem.title"), description: tr("phase11.investors.problem.description") },
    { title: tr("phase11.investors.solution.title"), description: tr("phase11.investors.solution.description") },
    { title: tr("phase11.investors.stage.title"), description: tr("phase11.investors.stage.description") },
    { title: tr("phase11.investors.next.title"), description: tr("phase11.investors.next.description") },
];
const businessDirections = [
    tr("phase11.investors.model.subscriptions"),
    tr("phase11.investors.model.advertising"),
    tr("phase11.investors.model.partnerships"),
    tr("phase11.investors.model.media"),
    tr("phase11.investors.model.healthcare"),
];
const investorFlow = [
    tr("phase11.investors.problem.title"),
    tr("content.fragmented.healthcare.b44f375586"),
    tr("phase11.investors.solution.title"),
    tr("content.leia.ai.companion.ee9a34cddc"),
    tr("content.network.growth.c20d4e0804"),
    tr("content.global.expansion.d60cbb2274"),
];
const investmentStory = [
    { title: tr("phase11.investors.next.title"), description: tr("phase11.investors.next.description") },
    { title: tr("phase11.investors.problem.title"), description: tr("phase11.investors.problem.description") },
    { title: tr("content.global.parenting.app.market.6f1cfe20c2"), description: tr("content.market.context.for.digital.family.products.f9160fec0a") },
    { title: tr("phase11.healthcare.title"), description: tr("phase11.healthcare.description") },
    { title: tr("content.leia.ai.companion.ee9a34cddc"), description: tr("phase11.leia.story.description") },
    { title: tr("content.global.expansion.d60cbb2274"), description: tr("content.blossom.baby.is.expanding.at.extraordinary.036e0b24b9") },
    { title: tr("phase11.investors.stage.title"), description: tr("phase11.investors.stage.description") },
];
export default function MarketSection() {
    return (<section id="investors" className="section-padding bg-bg relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-gold/5 via-transparent to-leia/5 pointer-events-none"/>
      <div className="absolute top-20 left-0 w-96 h-96 orb bg-gold/8 pointer-events-none"/>

      <div className="max-w-7xl mx-auto relative">
        <div className="text-center mb-16">
          <div className="section-tag mx-auto mb-6" style={{ background: 'rgba(245,196,93,0.15)', color: '#E0A830' }}>
            <TrendingUp size={12}/>
            <span>{tr("content.for.investors.ef3c7b2ffe")}</span>
          </div>
          <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold text-text-primary leading-tight mb-6">{tr("phase11.investors.title")}</h2>
          <p className="text-text-secondary text-xl leading-relaxed max-w-3xl mx-auto font-light">{tr("phase11.investors.description")}</p>
          <p className="text-text-primary text-sm leading-relaxed max-w-3xl mx-auto mt-4 font-medium">{tr("phase19.copy.market")}</p>
        </div>

        <div className="investor-narrative-rail mb-14" data-motion-reveal>
          {investorFlow.map((label, index) => (<div key={label} className="investor-narrative-step">
            <span>{String(index + 1).padStart(2, '0')}</span><strong>{label}</strong>
            {index < investorFlow.length - 1 && <i aria-hidden="true"/>}
          </div>))}
        </div>

        <div className="mb-16" data-motion-reveal>
          <div className="text-center max-w-3xl mx-auto mb-8"><h3 className="font-serif text-3xl sm:text-4xl font-bold text-text-primary mb-3">{tr("phaseX.investor.storyTitle")}</h3><p className="text-text-secondary">{tr("phase19.copy.market")}</p></div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">{investmentStory.map(({ title, description }, index) => (<div key={`${title}-${index}`} className="card-base p-5"><span className="text-gold-dark font-serif text-2xl font-bold">0{index + 1}</span><h3 className="font-semibold text-text-primary mt-2 mb-2">{title}</h3><p className="text-text-secondary text-sm leading-relaxed">{description}</p></div>))}<LocalizedLink to="/contact?topic=investors" onClick={() => analyticsService.track('investor_contact_requested', { source: 'investor-story', formId: 'investor-inquiry' })} className="card-base p-5 flex flex-col justify-center items-start border-gold/20"><span className="text-gold-dark font-serif text-2xl font-bold">08</span><strong className="text-text-primary mt-2 mb-4">{tr("phase11.cta.contactInvestorRelations")}</strong><span className="btn-secondary">{tr("phaseX.cta.learnVision")}</span></LocalizedLink></div>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-12">
          {investorNarrative.map(({ title, description }) => (<div key={title} data-motion-card className="card-base p-6">
            <h3 className="font-serif text-xl font-bold text-text-primary mb-2">{title}</h3>
            <p className="text-text-secondary text-sm leading-relaxed">{description}</p>
          </div>))}
        </div>
        <div className="flex flex-wrap justify-center gap-2 mb-16">
          {businessDirections.map((direction) => (<span key={direction} className="px-4 py-2 rounded-full bg-white border border-gold/20 text-text-secondary text-xs font-semibold">{direction}</span>))}
        </div>
        <div className="mb-16 p-6 rounded-3xl bg-white border border-gold/15 text-center" data-motion-reveal>
          <p className="font-semibold text-text-primary mb-2">{tr("phase11.investors.stage.title")}</p>
          <p className="text-text-secondary text-sm max-w-3xl mx-auto">{tr("phase11.investors.stage.description")}</p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-16" data-motion-reveal>
          {[
            [tr("phase11.investors.model.subscriptions"), tr("phase11.investors.solution.description")],
            [tr("phase11.investors.model.advertising"), tr("phase11.advertisers.safety")],
            [tr("phase11.investors.model.partnerships"), tr("phase11.early.partners.description")],
            [tr("phase11.investors.model.healthcare"), tr("phase11.healthcare.onboarding.description")],
          ].map(([title, description]) => (<div key={title} className="card-base p-5"><h3 className="font-semibold text-text-primary mb-2">{title}</h3><p className="text-text-secondary text-sm leading-relaxed">{description}</p></div>))}
        </div>

        <aside data-conversion="investor-participation" className="mb-16 p-6 sm:p-8 rounded-4xl bg-white border border-gold/20 flex flex-col lg:flex-row lg:items-center justify-between gap-6" data-motion-reveal>
          <div className="max-w-3xl"><span className="section-tag mb-3">{tr("phase11.investors.stage.title")}</span><h3 className="font-serif text-2xl font-bold text-text-primary mb-2">{tr("phase11.investors.next.title")}</h3><p className="text-text-secondary leading-relaxed">{tr("phase11.investors.next.description")}</p></div>
          <LocalizedLink to="/contact?topic=investors" onClick={() => analyticsService.track('investor_contact_requested', { source: 'investor-participation', formId: 'investor-inquiry' })} className="btn-secondary shrink-0">{tr("phase11.cta.contactInvestorRelations")}</LocalizedLink>
        </aside>

        {/* Market cards */}
        <div className="grid sm:grid-cols-2 gap-6 mb-16">
          {marketData.map(({ category, value, cagr, year, color, description }) => (<div key={category} data-motion-card className="card-base p-8 hover:shadow-float transition-all duration-300 group">
              <div className={`w-1.5 h-16 ${color} rounded-full mb-6`}/>
              <p className="font-serif text-5xl font-bold text-text-primary mb-2">{value}</p>
              <h3 className="font-semibold text-text-primary mb-1">{category}</h3>
              <p className="text-text-secondary text-sm mb-4">{description}</p>
              <div className="flex items-center gap-3">
                <span className="px-3 py-1 bg-primary/10 text-primary text-xs font-bold rounded-full">
                  {cagr}
                </span>
                <span className="text-text-muted text-xs">{year}</span>
              </div>
            </div>))}
        </div>

        {/* Validation roadmap */}
        <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
          <div>
            <h3 className="font-serif text-3xl font-bold text-text-primary mb-4">{tr("content.development.roadmap.0b8628f363")}</h3>
            <p className="text-text-secondary leading-relaxed mb-8">{tr("content.a.structured.destination.for.validated.mar.2a2e88ac8f")}</p>
            <div className="space-y-4">
              {validationRoadmap.map(({ stream, stage, color }) => (<div key={stream} data-motion-reveal className="flex items-center justify-between gap-4 p-4 rounded-2xl bg-white border border-text-primary/5">
                  <div className="flex items-center gap-3">
                    <span className={`w-2.5 h-2.5 rounded-full ${color}`}/>
                    <span className="text-sm font-medium text-text-primary">{stream}</span>
                  </div>
                  <span className="text-xs font-semibold text-text-secondary bg-bg px-3 py-1.5 rounded-full">{stage}</span>
                </div>))}
            </div>
          </div>

          {/* Key metrics */}
          <div className="grid grid-cols-2 gap-4">
            {[
            { icon: Globe, value: '26', label: tr("phase3.metrics.languages"), color: 'text-primary', bg: 'bg-primary/10' },
            { icon: DollarSign, value: '8', label: tr("phase3.metrics.coreJourneys"), color: 'text-gold-dark', bg: 'bg-gold/15' },
            { icon: BarChart3, value: '3', label: tr("phase3.metrics.referenceLocales"), color: 'text-leia', bg: 'bg-leia/10' },
            { icon: Zap, value: '1', label: tr("phase3.metrics.ecosystem"), color: 'text-accent-dark', bg: 'bg-accent/15' }
        ].map(({ icon: Icon, value, label, color, bg }) => (<div key={label} className="card-base p-6 text-center hover:shadow-float transition-all duration-300">
                <div className={`w-10 h-10 rounded-2xl ${bg} flex items-center justify-center mx-auto mb-3`}>
                  <Icon size={20} className={color}/>
                </div>
                <p className={`font-serif text-2xl font-bold ${color}`}>{value}</p>
                <p className="text-text-secondary text-xs mt-1 leading-tight">{label}</p>
              </div>))}
          </div>
        </div>

        {/* Investor CTA */}
        <div className="p-10 sm:p-16 rounded-4xl bg-gradient-to-br from-gold/10 via-bg to-primary/8 
                        border border-gold/20 text-center">
          <h3 className="font-serif text-3xl sm:text-4xl font-bold text-text-primary mb-4">{tr("content.invest.in.the.future.of.a0b19f16ee")}{' '}
            <span className="gradient-text">{tr("content.family.intelligence.4f23acf533")}</span>
          </h3>
          <p className="text-text-secondary text-lg max-w-2xl mx-auto mb-8">{tr("content.qualified.investors.can.use.the.dedicated..607c95dcf8")}</p>
          <div className="flex flex-wrap justify-center gap-4">
            <LocalizedLink to="/contact?topic=investors" onClick={() => analyticsService.track('investor_contact_requested', { source: 'investor-final', formId: 'investor-inquiry' })} className="inline-flex items-center gap-2 px-8 py-4 
                                          bg-gradient-to-r from-gold to-gold-dark text-white 
                                          font-semibold rounded-full shadow-card hover:shadow-float 
                                          hover:-translate-y-0.5 transition-all duration-300 text-sm">
              <TrendingUp size={16}/>{tr("phase11.cta.contactInvestorRelations")}</LocalizedLink>
            <LocalizedLink to="/contact?topic=investors" className="btn-secondary inline-flex items-center gap-2">{tr("phase11.cta.requestInvestorMaterials")}<ArrowRight size={16}/>
            </LocalizedLink>
            <a href="#early-access" className="btn-secondary inline-flex items-center gap-2">{tr("phase11.cta.requestEarlyAccess")}</a>
          </div>
        </div>
      </div>
    </section>);
}
