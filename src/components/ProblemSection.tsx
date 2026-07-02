import { tr } from '../localization/runtime';
import { AlertCircle, Search, Clock, HeartCrack, Frown, ArrowRight } from 'lucide-react';
const problems = [
    {
        icon: Search,
        title: tr("content.information.overload.261cac2d91"),
        description: tr("content.new.parents.face.10.000.parenting.articles.012289e85d"),
        stat: tr("phase3.problem.overload"),
        statLabel: tr("content.of.parents.feel.overwhelmed.by.online.heal.c79dd2eb83"),
        color: 'text-primary',
        bg: 'bg-primary/8',
        border: 'border-primary/20',
    },
    {
        icon: Clock,
        title: tr("content.fragmented.healthcare.b44f375586"),
        description: tr("content.a.clear.path.for.families.and.care.teams.t.ceba90db9f"),
        stat: tr("phase3.problem.access"),
        statLabel: tr("content.wait.more.than.2.weeks.for.pediatric.appoi.d3238ee5d2"),
        color: 'text-gold-dark',
        bg: 'bg-gold/8',
        border: 'border-gold/20',
    },
    {
        icon: HeartCrack,
        title: tr("content.postpartum.isolation.dc5b5556bb"),
        description: tr("content.mothers.experience.postpartum.depression.0951317bc4"),
        stat: tr("phase3.problem.isolation"),
        statLabel: tr("content.mothers.experience.postpartum.depression.0951317bc4"),
        color: 'text-leia',
        bg: 'bg-leia/8',
        border: 'border-leia/20',
    },
    {
        icon: Frown,
        title: tr("content.family.stress.d07b9f8daf"),
        description: tr("content.of.couples.report.relationship.strain.in.y.c1de9d15c6"),
        stat: tr("phase3.problem.stress"),
        statLabel: tr("content.of.couples.report.relationship.strain.in.y.c1de9d15c6"),
        color: 'text-accent-dark',
        bg: 'bg-accent/15',
        border: 'border-accent/30',
    }
];
export default function ProblemSection() {
    return (<section id="problem" className="section-padding bg-white relative overflow-hidden">
      {/* Subtle background pattern */}
      <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: 'radial-gradient(#F47FB0 1px, transparent 1px)', backgroundSize: '32px 32px' }}/>

      <div className="max-w-7xl mx-auto relative">
        <div className="text-center mb-16">
          <div className="section-tag mx-auto mb-6">
            <AlertCircle size={12}/>
            <span>{tr("content.the.reality.63e9d79242")}</span>
          </div>
          <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold text-text-primary leading-tight mb-6">{tr("content.the.challenges.d410eaf1c6")}{' '}
            <span className="gradient-text italic">{tr("content.modern.families.fca0472b62")}</span>{' '}{tr("content.face.203bc66d70")}</h2>
          <p className="text-text-secondary text-xl leading-relaxed max-w-2xl mx-auto font-light">{tr("content.pregnancy.birth.and.early.parenthood.shoul.bf8dd02493")}</p>
          <p className="text-text-primary text-sm leading-relaxed max-w-2xl mx-auto mt-4 font-medium">{tr("phase19.copy.problem")}</p>
        </div>

        {/* Problem cards */}
        <div className="grid md:grid-cols-2 gap-6 mb-16">
          {problems.map(({ icon: Icon, title, description, stat, statLabel, color, bg, border }) => (<div key={title} className={`group p-8 rounded-3xl border ${border} ${bg} 
                          hover:shadow-card transition-all duration-300 relative overflow-hidden`}>
              {/* Large background number */}
              <div className={`absolute top-4 right-6 font-serif text-7xl font-bold ${color} opacity-10 
                              select-none pointer-events-none`}>
                {stat}
              </div>

              <div className={`w-12 h-12 rounded-2xl ${bg} border ${border} flex items-center justify-center mb-5`}>
                <Icon size={24} className={color}/>
              </div>

              <h3 className="font-serif text-2xl font-bold text-text-primary mb-3">{title}</h3>
              <p className="text-text-secondary leading-relaxed mb-6">{description}</p>

              {/* Stat callout */}
              <div className={`inline-flex items-start gap-3 p-4 rounded-2xl bg-white/60 border ${border}`}>
                <span className={`font-serif text-2xl font-bold ${color} leading-tight`}>{stat}</span>
                <span className="text-text-secondary text-sm leading-tight pt-0.5">{statLabel}</span>
              </div>
            </div>))}
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-16" data-motion-reveal>
          {[
            [tr("content.information.overload.261cac2d91"), tr("phase3.principles.clarity")],
            [tr("content.fragmented.healthcare.b44f375586"), tr("phase3.principles.context")],
            [tr("content.postpartum.isolation.dc5b5556bb"), tr("phase3.principles.support")],
            [tr("content.family.stress.d07b9f8daf"), tr("phase3.principles.trust")],
          ].map(([from, to]) => (<div key={from} className="card-base p-5"><p className="text-text-muted text-xs mb-2">{from}</p><p className="font-semibold text-primary">→ {to}</p></div>))}
        </div>

        <div data-conversion="one-family-ecosystem" className="mb-16 p-6 sm:p-8 rounded-4xl bg-gradient-to-r from-primary/8 via-white to-leia/8 border border-primary/15 text-center" data-motion-reveal>
          <h3 className="font-serif text-3xl font-bold text-text-primary mb-3">{tr("content.one.ecosystem.ef2fc5b82f")} {tr("content.your.family.needs.9fe1d7e810")}</h3>
          <p className="text-text-secondary max-w-3xl mx-auto mb-6">{tr("content.blossom.baby.is.a.premium.family.ecosystem.4677e8d10a")}</p>
          <div className="flex flex-wrap justify-center gap-2 mb-6">{[tr("content.pregnancy.e7511e02e6"), tr("content.baby.13c3d98d3a"), tr("content.mom.0967082f2a"), tr("content.family.4efb6cb7c0"), tr("content.leia.e71b60237e")].map((label) => (<span key={label} className="section-tag">{label}</span>))}</div>
          <a href="#early-access" className="btn-primary">{tr("phase11.cta.requestEarlyAccess")}</a>
        </div>

        {/* Transition to solution */}
        <div className="text-center p-10 rounded-4xl bg-gradient-to-br from-primary/8 via-transparent to-leia/8 
                        border border-primary/15">
          <h3 className="font-serif text-3xl sm:text-4xl font-bold text-text-primary mb-4">{tr("content.we.built.786764a9cb")}{' '}
            <span className="gradient-text italic">{tr("content.blossom.baby.17ba9a214f")}</span>{' '}{tr("content.to.fix.this.e69428e119")}</h3>
          <p className="text-text-secondary text-lg leading-relaxed max-w-2xl mx-auto mb-6">{tr("content.one.intelligent.ecosystem.that.replaces.ch.ca3962b1e0")}</p>
          <p className="text-text-muted text-sm max-w-2xl mx-auto mb-6">{tr("phase11.trust.description")}</p>
          <a href="#ecosystem" className="btn-primary inline-flex items-center gap-2">{tr("content.see.the.ecosystem.2d79458a79")}<ArrowRight size={16}/>
          </a>
          <a href="#early-access" className="btn-secondary inline-flex ml-3">{tr("phase11.cta.requestEarlyAccess")}</a>
        </div>
      </div>
    </section>);
}
