import { tr } from '../localization/runtime';
import ResponsiveImage from './ResponsiveImage';
import { Stethoscope, Building2, Users, CheckCircle, ArrowRight, Shield, Phone, BookOpen } from 'lucide-react';
import LocalizedLink from '../localization/LocalizedLink';
import { healthcarePartners } from '../content/collections/healthcarePartners';
import { mediaRegistry } from '../content/mediaRegistry';
const benefits = [
    { icon: Building2, title: tr("phase11.healthcare.profile.title"), description: tr("phase11.healthcare.profile.description") },
    { icon: BookOpen, title: tr("phase11.healthcare.education.title"), description: tr("phase11.healthcare.education.description") },
    { icon: Phone, title: tr("phase11.healthcare.appointment.title"), description: tr("phase11.healthcare.appointment.description") },
    { icon: Stethoscope, title: tr("phase11.healthcare.review.title"), description: tr("phase11.healthcare.review.description") },
    { icon: Shield, title: tr("phase11.healthcare.escalation.title"), description: tr("phase11.healthcare.escalation.description") },
    { icon: CheckCircle, title: tr("phase11.healthcare.onboarding.title"), description: tr("phase11.healthcare.onboarding.description") }
];
const partnerIcons = { stethoscope: Stethoscope, building: Building2, users: Users, shield: Shield };
const safetyPrinciples = [
    {
        quote: tr("content.every.health.response.is.filtered.through..be3090a6a6"),
        name: tr("content.medical.safety.layer.b9d3c6740a"),
        role: tr("phase3.status.foundation"),
    },
    {
        quote: tr("content.a.scalable.program.area.for.credentialing..0115b64c2c"),
        name: tr("content.partner.standards.8cd79dc1fd"),
        role: tr("phase3.status.planned"),
    }
];
export default function HealthcareNetwork() {
    return (<section id="healthcare" className="section-padding bg-white relative overflow-hidden">
      <div className="absolute top-0 right-0 w-80 h-80 orb bg-accent/8 pointer-events-none"/>

      <div className="max-w-7xl mx-auto relative">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="section-tag mx-auto mb-6" style={{ background: 'rgba(167,229,213,0.2)', color: '#7DCFBD' }}>
            <Stethoscope size={12}/>
            <span>{tr("content.healthcare.network.4447ac4a5a")}</span>
          </div>
          <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold text-text-primary leading-tight mb-6">{tr("phase11.healthcare.title")}</h2>
          <p className="text-text-secondary text-xl leading-relaxed max-w-3xl mx-auto font-light">{tr("phase11.healthcare.description")}</p>
          <p className="text-text-primary text-sm leading-relaxed max-w-3xl mx-auto mt-4 font-medium">{tr("phase19.copy.healthcare")}</p>
          <div className="mt-6 flex flex-wrap justify-center gap-2">
            {[tr("phase11.healthcare.education.title"), tr("phase11.healthcare.appointment.title"), tr("phase11.healthcare.escalation.title")].map((label) => (<span key={label} className="section-tag">{label}</span>))}
          </div>
        </div>

        <div className="safe-pathway mb-16" data-motion-reveal>
          {[
            { icon: Users, label: tr("content.family.4efb6cb7c0") },
            { icon: BookOpen, label: tr("content.health.guidance.be3fbe7c15") },
            { icon: Phone, label: tr("phase11.healthcare.appointment.title") },
            { icon: Stethoscope, label: tr("content.healthcare.professional.4447d9c1ef") },
          ].map(({ icon: Icon, label }, index, items) => (<div key={label} className="safe-pathway-step">
            <div className="safe-pathway-icon"><Icon size={20}/></div>
            <span>{label}</span>
            {index < items.length - 1 && <ArrowRight className="safe-pathway-arrow" size={18} aria-hidden="true"/>}
          </div>))}
          <p className="safe-pathway-boundary">{tr("phase11.healthcare.boundary")}</p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-16" data-motion-reveal>
          {[
            [tr("phase11.healthcare.education.title"), tr("phase11.healthcare.education.description")],
            [tr("phase11.healthcare.appointment.title"), tr("phase11.healthcare.appointment.description")],
            [tr("phase11.healthcare.review.title"), tr("phase11.healthcare.review.description")],
            [tr("phase11.healthcare.escalation.title"), tr("phase11.healthcare.escalation.description")],
          ].map(([title, description]) => (<div key={title} className="card-base p-5"><h3 className="font-semibold text-text-primary mb-2">{title}</h3><p className="text-text-secondary text-sm leading-relaxed">{description}</p></div>))}
        </div>

        {/* Hero image */}
        <div className="healthcare-visual relative h-[26rem] sm:h-[32rem] rounded-4xl overflow-hidden mb-16 shadow-float bg-text-primary">
          <ResponsiveImage src={mediaRegistry.healthcare.image!} alt="" aria-hidden="true" width="935" height="1683" loading="lazy" decoding="async" className="absolute inset-0 w-full h-full object-cover object-center scale-105 blur-2xl opacity-45"/>
          <ResponsiveImage src={mediaRegistry.healthcare.image!} alt={tr("content.leia.bridging.families.and.trusted.healthc.7de341bbb5")} width="935" height="1683" loading="lazy" decoding="async" className="relative w-full h-full object-contain object-center sm:object-right"/>
          <div className="absolute inset-0 bg-gradient-to-r from-text-primary/70 to-transparent"/>
          <div className="absolute inset-0 flex items-center">
            <div className="px-8 sm:px-12 max-w-lg">
              <h3 className="font-serif text-3xl font-bold text-white mb-4">{tr("content.family.context.6b3221e9af")}</h3>
              <p className="text-white/80 leading-relaxed">{tr("content.a.clear.path.for.families.and.care.teams.t.ceba90db9f")}</p>
            </div>
          </div>
          {/* Stats overlay */}
          <div className="absolute right-6 top-1/2 -translate-y-1/2 hidden sm:flex flex-col gap-3">
            {[
            { value: tr("phase3.principles.trust"), label: tr("phase3.principles.trust") },
            { value: tr("phase3.principles.context"), label: tr("phase3.principles.context") },
            { value: tr("phase3.principles.clarity"), label: tr("phase3.principles.clarity") }
        ].map(({ value, label }) => (<div key={label} className="glass rounded-2xl p-3 text-center min-w-[90px]">
                <p className="font-serif text-xl font-bold text-text-primary">{value}</p>
                <p className="text-text-secondary text-xs">{label}</p>
              </div>))}
          </div>
        </div>

        {/* Partner types */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {healthcarePartners.map(({ id, visual, titleKey, descriptionKey, statusKey, color }) => { const Icon = partnerIcons[visual]; const title = tr(titleKey); return (<div key={id} data-motion-card className="planned-state relative p-6 rounded-3xl bg-bg border border-text-primary/5 hover:border-primary/20 
                         hover:shadow-card transition-all duration-300 group text-center">
              <div className={`w-12 h-12 rounded-2xl ${color} flex items-center justify-center mx-auto mb-4 
                              group-hover:scale-110 transition-transform duration-200`}>
                <Icon size={22}/>
              </div>
              <p className="font-serif text-2xl font-bold text-text-primary mb-1">{tr(statusKey)}</p>
              <h3 className="font-semibold text-text-primary text-sm mb-2">{title}</h3>
              <p className="text-text-secondary text-xs leading-relaxed">{tr(descriptionKey)}</p>
            </div>); })}
        </div>

        {/* Benefits */}
        <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
          <div>
            <h3 className="font-serif text-3xl font-bold text-text-primary mb-8">{tr("content.connected.healthcare.benefits.de5d0ce5f4")}</h3>
            <div className="space-y-5">
              {benefits.map(({ icon: Icon, title, description }) => (<div key={title} data-motion-reveal className="flex gap-4">
                  <div className="w-10 h-10 rounded-2xl bg-accent/15 text-accent-dark flex items-center justify-center shrink-0">
                    <Icon size={18}/>
                  </div>
                  <div>
                    <h3 className="font-semibold text-text-primary mb-1">{title}</h3>
                    <p className="text-text-secondary text-sm leading-relaxed">{description}</p>
                  </div>
                </div>))}
            </div>
          </div>

          {/* Testimonials */}
          <div className="space-y-5">
            {safetyPrinciples.map(({ quote, name, role }) => (<div key={name} className="card-base p-6">
                <span className="section-tag mb-4">{tr("phase3.principles.safety")}</span>
                <p className="text-text-secondary leading-relaxed mb-4 italic">"{quote}"</p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-accent/30 to-primary/20 text-accent-dark flex items-center justify-center font-bold" aria-hidden="true">{name.slice(0, 1)}</div>
                  <div>
                    <p className="font-semibold text-text-primary text-sm">{name}</p>
                    <p className="text-text-muted text-xs">{role}</p>
                  </div>
                  <div className="ml-auto">
                    <CheckCircle size={16} className="text-accent-dark"/>
                  </div>
                </div>
              </div>))}
          </div>
        </div>

        <aside data-placement="healthcare-sponsor" className="mb-16 p-6 sm:p-8 rounded-4xl bg-gradient-to-r from-accent/10 via-white to-primary/8 border border-accent/20 flex flex-col lg:flex-row lg:items-center justify-between gap-6" data-motion-reveal>
          <div className="max-w-3xl"><span className="section-tag mb-3">{tr("phase3.status.planned")}</span><h3 className="font-serif text-2xl font-bold text-text-primary mb-2">{tr("phase11.advertisers.inventory.education.title")}</h3><p className="text-text-secondary leading-relaxed">{tr("phase11.advertisers.inventory.education.description")}</p><p className="text-text-muted text-xs mt-3">{tr("phase11.healthcare.boundary")}</p></div>
          <LocalizedLink to="/contact?topic=healthcare" className="btn-secondary shrink-0">{tr("phase11.cta.partnershipPathway")}</LocalizedLink>
        </aside>

        {/* CTA */}
        <div className="text-center p-10 rounded-4xl bg-gradient-to-br from-accent/10 to-primary/5 border border-accent/20">
          <h3 className="font-serif text-3xl font-bold text-text-primary mb-4">{tr("content.provider.program.391e423a3d")}</h3>
          <p className="text-text-secondary mb-6 max-w-xl mx-auto">{tr("content.connect.with.the.blossom.baby.team.about.c.16b776f5c6")}</p>
          <div className="flex flex-wrap justify-center gap-4">
            <LocalizedLink to="/contact?topic=healthcare" className="btn-primary inline-flex items-center gap-2">{tr("phase11.cta.contactHealthcareTeam")}<ArrowRight size={16}/>
            </LocalizedLink>
            <LocalizedLink to="/contact?topic=healthcare" className="btn-secondary inline-flex items-center gap-2">{tr("phase11.cta.partnershipPathway")}</LocalizedLink>
            <LocalizedLink to="/knowledge" className="btn-secondary inline-flex items-center gap-2">{tr("content.evidence.based.knowledge.69ffde0f71")}</LocalizedLink>
          </div>
          <p className="text-text-muted text-xs leading-relaxed max-w-2xl mx-auto mt-6">{tr("phase11.healthcare.boundary")}</p>
        </div>
      </div>
    </section>);
}
