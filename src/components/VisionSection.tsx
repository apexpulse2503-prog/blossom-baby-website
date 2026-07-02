import { tr } from '../localization/runtime';
import { Globe, Zap, TrendingUp, Users, Sparkles, ArrowRight } from 'lucide-react';
import AbstractVisual from './AbstractVisual';
const stats = [
    { value: '26', label: tr("phase3.metrics.languages"), color: 'text-primary' },
    { value: '8', label: tr("phase3.metrics.coreJourneys"), color: 'text-accent-dark' },
    { value: '3', label: tr("phase3.metrics.referenceLocales"), color: 'text-gold-dark' },
    { value: '1', label: tr("phase3.metrics.ecosystem"), color: 'text-leia' }
];
const ecosystemDiagrams = [
    {
        title: tr("content.one.ecosystem.ef2fc5b82f"),
        nodes: [tr("content.family.4efb6cb7c0"), tr("content.pregnancy.e7511e02e6"), tr("content.baby.13c3d98d3a"), tr("content.mom.0967082f2a"), tr("content.community.bfd58ee3a2"), tr("content.healthcare.bb6cad8763"), tr("content.leia.e71b60237e")],
    },
    {
        title: tr("phaseX.cta.startFamilyJourney"),
        nodes: [tr("phase20.family.planning"), tr("phase20.family.pregnant"), tr("content.birth.planning.d1781c09b5"), tr("phase20.family.newborn"), tr("phase20.family.growing"), tr("content.community.bfd58ee3a2"), tr("phase3.metrics.ecosystem")],
    },
    {
        title: tr("content.business.ecosystem.9d2208aa77"),
        nodes: [tr("phase11.final.family"), tr("content.brand.content.62597bea70"), tr("content.clinics.hospitals.10ab8d3373"), tr("phase11.early.partners.title"), tr("content.advertisers.76004515c2"), tr("content.leia.e71b60237e")],
    },
];
export default function VisionSection() {
    return (<section id="vision" className="section-padding relative overflow-hidden bg-bg">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-leia/5 pointer-events-none"/>

      <div className="max-w-7xl mx-auto relative">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="section-tag mx-auto mb-6">
            <Zap size={12}/>
            <span>{tr("content.the.vision.8574373e98")}</span>
          </div>
          <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold text-text-primary leading-tight mb-6">{tr("content.something.big.a38f00d97e")}{' '}
            <span className="gradient-text italic">{tr("content.is.coming.18324d7d4c")}</span>
          </h2>
          <p className="text-text-secondary text-xl leading-relaxed max-w-3xl mx-auto font-light">{tr("content.one.ecosystem.supporting.67582d7315")}{' '}
            <strong className="text-text-primary">{tr("content.pregnancy.e7511e02e6")}, {tr("content.baby.development.57b4efeaa0")}, {tr("content.mother.wellbeing.78a762d4d2")}</strong>{' '}{tr("content.and.healthcare.guidance.c1a98b9596")}</p>
        </div>

        <div className="grid lg:grid-cols-3 gap-5 mb-16" data-motion-reveal>
          {ecosystemDiagrams.map(({ title, nodes }, diagramIndex) => <article key={title} className="card-base p-6 overflow-hidden"><div className="h-28 rounded-2xl overflow-hidden mb-5"><AbstractVisual variant={diagramIndex === 0 ? 'ecosystem-map' : diagramIndex === 1 ? 'family-garden' : 'audience'} title={title} className="w-full h-full"/></div><h3 className="font-serif text-xl font-bold text-text-primary mb-5">{title}</h3><div className="flex flex-wrap items-center gap-2">{nodes.map((node, index) => <span key={`${node}-${index}`} className="contents"><span className="px-3 py-2 rounded-xl bg-primary/8 border border-primary/10 text-text-primary text-xs font-semibold">{node}</span>{index < nodes.length - 1 && <span className="text-primary/50 text-xs">→</span>}</span>)}</div><a href={diagramIndex === 2 ? '#advertisers' : '#early-access'} className="mt-6 inline-flex text-primary text-sm font-semibold hover:underline">{diagramIndex === 2 ? tr("phaseX.cta.becomeFoundingPartner") : tr("phaseX.cta.startFamilyJourney")}</a></article>)}
        </div>

        {/* Main vision card */}
        <div className="relative h-[32rem] sm:h-[34rem] rounded-4xl overflow-hidden mb-12 bg-text-primary">
          <AbstractVisual variant="ecosystem-map" title={tr("content.families.around.the.world.connected.by.blo.a08bf7165a")} className="absolute inset-0 w-full h-full opacity-80" />
          <div className="absolute inset-0 bg-gradient-to-r from-text-primary/80 via-text-primary/50 to-transparent"/>
          <div className="absolute inset-0 flex items-center">
            <div className="px-10 max-w-lg">
              <p className="text-white/60 text-sm font-semibold uppercase tracking-widest mb-4">{tr("content.the.future.platform.76927c4587")}</p>
              <h3 className="font-serif text-3xl sm:text-4xl font-bold text-white leading-tight mb-4">{tr("content.global.family.infrastructure.660b8c4a58")}</h3>
              <p className="text-white/80 leading-relaxed">{tr("content.blossom.baby.s.investor.narrative.remains..ed2b586873")}</p>
            </div>
          </div>
        </div>

        {/* Stats grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {stats.map(({ value, label, color }) => (<div key={label} className="card-base p-6 text-center group hover:shadow-float transition-all duration-300">
              <span className={`font-serif text-4xl sm:text-5xl font-bold ${color}`}>{value}</span>
              <p className="text-text-secondary text-sm font-medium mt-2 leading-tight">{label}</p>
            </div>))}
        </div>

        {/* Three pillars */}
        <div className="grid md:grid-cols-3 gap-6">
          {[
            {
                icon: Globe,
                title: tr("content.global.scale.ed8a72ade1"),
                description: tr("content.a.foundation.designed.for.future.market.an.99b0cfea6e"),
                color: 'bg-primary/10 text-primary',
                border: 'hover:border-primary/30',
            },
            {
                icon: TrendingUp,
                title: tr("content.business.ecosystem.9d2208aa77"),
                description: tr("content.blossom.baby.s.multi.layered.business.mode.7a58274cab"),
                color: 'bg-gold/15 text-gold-dark',
                border: 'hover:border-gold/30',
            },
            {
                icon: Users,
                title: tr("content.community.network.0baeeaba00"),
                description: tr("content.millions.of.families.supporting.each.other.077e3f8896"),
                color: 'bg-leia/10 text-leia',
                border: 'hover:border-leia/30',
            }
        ].map(({ icon: Icon, title, description, color, border }) => (<div key={title} className={`p-8 rounded-3xl bg-white border border-text-primary/5 ${border} 
                          shadow-soft hover:shadow-card transition-all duration-300 group`}>
              <div className={`w-12 h-12 rounded-2xl ${color} flex items-center justify-center mb-5 
                              group-hover:scale-110 transition-transform duration-200`}>
                <Icon size={24}/>
              </div>
              <h3 className="font-serif text-xl font-bold text-text-primary mb-3">{title}</h3>
              <p className="text-text-secondary leading-relaxed">{description}</p>
            </div>))}
        </div>

        <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-4 gap-4" data-motion-reveal>
          {[
            [tr("phase11.early.futureParents.title"), tr("phase11.early.futureParents.description")],
            [tr("phase11.early.newParents.title"), tr("phase11.early.newParents.description")],
            [tr("phase11.early.families.title"), tr("phase11.early.families.description")],
            [tr("phase11.early.partners.title"), tr("phase11.early.partners.description")],
          ].map(([title, description]) => (<div key={title} className="card-base p-5"><h3 className="font-semibold text-text-primary mb-2">{title}</h3><p className="text-text-secondary text-sm leading-relaxed">{description}</p></div>))}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-12">
          <p className="text-text-secondary max-w-2xl mx-auto mb-6">{tr("phase11.early.description")}</p>
          <div className="flex flex-wrap justify-center gap-3">
          <a href="#early-access" className="btn-primary text-base px-8 py-4 inline-flex items-center gap-2">
            <Sparkles size={16}/>{tr("content.be.part.of.this.vision.dd1a1f2ad9")}<ArrowRight size={16}/>
          </a>
          <a href="#growth" className="btn-secondary">{tr("content.global.scale.ed8a72ade1")}</a>
          <a href="#trust" className="btn-secondary">{tr("phase11.cta.partnershipPathway")}</a>
          </div>
        </div>
      </div>
    </section>);
}
