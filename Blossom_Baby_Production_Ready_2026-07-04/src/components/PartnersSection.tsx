import { tr } from '../localization/runtime';
import { Shield, Lock, CheckCircle, Award, Globe, Heart } from 'lucide-react';
import LocalizedLink from '../localization/LocalizedLink';
const trustPrinciples = [
    { icon: Shield, title: tr("content.labels.gdprCompliant"), description: tr("legal.privacy.description"), color: 'text-accent-dark', bg: 'bg-accent/15' },
    { icon: Lock, title: tr("content.medical.safety.layer.b9d3c6740a"), description: tr("content.every.health.response.is.filtered.through..be3090a6a6"), color: 'text-leia', bg: 'bg-leia/10' },
    { icon: CheckCircle, title: tr("content.medical.advisory.board.ca631ddb90"), description: tr("content.a.future.ready.destination.for.moderated.e.6e4197a53c"), color: 'text-primary', bg: 'bg-primary/10' },
    { icon: Award, title: tr("phase3.principles.safety"), description: tr("content.a.foundation.designed.for.future.market.an.99b0cfea6e"), color: 'text-gold-dark', bg: 'bg-gold/15' },
    { icon: Globe, title: tr("phase3.principles.context"), description: tr("content.a.scalable.program.area.for.credentialing..0115b64c2c"), color: 'text-accent-dark', bg: 'bg-accent/15' },
    { icon: Heart, title: tr("phase3.principles.trust"), description: tr("legal.advertising-policy.sections.principles.body"), color: 'text-primary', bg: 'bg-primary/10' },
    { icon: Shield, title: tr("phase3.principles.safety"), description: tr("content.a.structured.space.for.questions.encourage.143448f788"), color: 'text-accent-dark', bg: 'bg-accent/15' },
    { icon: CheckCircle, title: tr("content.partner.standards.8cd79dc1fd"), description: tr("content.a.scalable.program.area.for.credentialing..0115b64c2c"), color: 'text-leia', bg: 'bg-leia/10' }
];
const partnershipPaths = [
    { title: tr("phase11.final.family"), description: tr("phase11.early.families.description"), cta: tr("phase19.early.familyCta"), to: '/#early-access' },
    { title: tr("phase11.final.advertiser"), description: tr("phase11.advertisers.description"), cta: tr("phase19.early.advertiserCta"), to: '/#early-access' },
    { title: tr("phase11.final.healthcare"), description: tr("phase11.healthcare.onboarding.description"), cta: tr("phase11.cta.contactHealthcareTeam"), to: '/contact?topic=healthcare' },
    { title: tr("phase19.placement.education.name"), description: tr("phase19.placement.education.audience"), cta: tr("phase11.cta.partnershipInquiry"), to: '/contact?topic=education' },
    { title: tr("phase19.placement.community.name"), description: tr("phase19.placement.community.audience"), cta: tr("phase11.cta.partnershipInquiry"), to: '/contact?topic=community' },
    { title: tr("phase11.final.investor"), description: tr("phase11.investors.next.description"), cta: tr("phase11.cta.contactInvestorRelations"), to: '/contact?topic=investors' },
];
export default function PartnersSection() {
    return (<section id="trust" className="section-padding bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <div className="section-tag mx-auto mb-6">
            <Shield size={12}/>
            <span>{tr("content.trust.security.3426f9e6da")}</span>
          </div>
          <h2 className="font-serif text-4xl sm:text-5xl font-bold text-text-primary leading-tight mb-6">{tr("phase11.trust.title")}</h2>
          <p className="text-text-secondary text-xl leading-relaxed max-w-3xl mx-auto font-light">{tr("phase11.trust.description")}</p>
          <div className="mt-6 flex flex-wrap justify-center gap-2">
            {[tr("phase3.principles.safety"), tr("phase3.principles.consent"), tr("phase3.principles.clarity"), tr("phase3.principles.trust")].map((label) => (<span key={label} className="section-tag">{label}</span>))}
          </div>
        </div>

        <div className="text-center max-w-3xl mx-auto mb-8"><h3 className="font-serif text-3xl font-bold text-text-primary mb-3">{tr("phase20.partnerships.title")}</h3><p className="text-text-secondary">{tr("phase20.partnerships.description")}</p></div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-16" data-motion-reveal>
          {partnershipPaths.map(({ title, description, cta, to }) => (<div key={title} className="card-base p-5 flex flex-col"><h3 className="font-semibold text-text-primary mb-2">{title}</h3><p className="text-text-secondary text-sm leading-relaxed mb-3">{description}</p><p className="text-text-muted text-xs mb-5">{tr("phase20.partnerships.description")}</p><LocalizedLink to={to} data-lead-intent={title} data-source="partnership-pathways" className="btn-secondary mt-auto justify-center">{cta}</LocalizedLink></div>))}
        </div>

        <div className="mb-16" data-motion-reveal>
          <div className="text-center max-w-3xl mx-auto mb-8"><h3 className="font-serif text-3xl font-bold text-text-primary mb-3">{tr("phaseX.social.title")}</h3><p className="text-text-secondary">{tr("phaseX.social.description")}</p></div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-4">{[
            [tr("phase11.final.family"), tr("content.join.the.first.generation.c96da5f36b"), '/#early-access'],
            [tr("content.healthcare.professional.4447d9c1ef"), tr("content.provider.program.391e423a3d"), '/contact?topic=healthcare'],
            [tr("phase11.final.healthcare"), tr("phase11.cta.partnershipPathway"), '/contact?topic=healthcare'],
            [tr("phase11.final.advertiser"), tr("phaseX.cta.becomeFoundingPartner"), '/#early-access'],
            [tr("phase11.early.partners.title"), tr("phase11.cta.partnershipInquiry"), '/contact?topic=partners'],
          ].map(([title, cta, to]) => (<LocalizedLink key={`${title}-${cta}`} to={to} className="card-base p-5 flex flex-col"><h3 className="font-semibold text-text-primary mb-2">{title}</h3><p className="text-text-secondary text-xs leading-relaxed mb-5">{tr("phase20.partnerships.description")}</p><span className="text-primary text-xs font-semibold mt-auto">{cta} →</span></LocalizedLink>))}</div>
        </div>

        {/* Trust indicators */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {trustPrinciples.map(({ icon: Icon, title, description, color, bg }) => (<div key={title} data-motion-card className="relative flex gap-4 p-6 rounded-3xl border border-text-primary/5 
                         hover:border-primary/20 hover:shadow-soft transition-all duration-300 group">
              <div className={`w-11 h-11 rounded-2xl ${bg} flex items-center justify-center shrink-0 
                              group-hover:scale-110 transition-transform duration-200`}>
                <Icon size={22} className={color}/>
              </div>
              <div>
                <h3 className="font-semibold text-text-primary mb-1">{title}</h3>
                <p className="text-text-secondary text-sm leading-relaxed">{description}</p>
              </div>
            </div>))}
        </div>

        <div className="mb-12 p-6 sm:p-8 rounded-4xl bg-gradient-to-r from-accent/10 via-white to-primary/10 border border-primary/10 text-center">
          <p className="section-tag mx-auto mb-4">{tr("content.partner.standards.8cd79dc1fd")}</p>
          <h3 className="font-serif text-2xl font-bold text-text-primary mb-3">{tr("content.partnership.paths.ad024a8d1a")}</h3>
          <p className="text-text-secondary max-w-3xl mx-auto">{tr("content.a.scalable.program.area.for.credentialing..0115b64c2c")}</p>
          <div className="flex flex-wrap justify-center gap-3 mt-6">
            <LocalizedLink to="/contact?topic=partners#contact-form" className="btn-primary">{tr("phase11.cta.partnershipInquiry")}</LocalizedLink>
            <LocalizedLink to="/privacy" className="btn-secondary">{tr("phase11.cta.reviewTrustPrinciples")}</LocalizedLink>
            <LocalizedLink to="/advertisers" className="btn-secondary">{tr("phase11.cta.requestMediaKit")}</LocalizedLink>
          </div>
        </div>

        {/* Privacy statement */}
        <div className="p-8 sm:p-10 rounded-4xl bg-gradient-to-br from-bg to-white border border-primary/10 text-center">
          <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
            <Lock size={24} className="text-primary"/>
          </div>
          <h3 className="font-serif text-2xl font-bold text-text-primary mb-3">{tr("content.your.data.belongs.to.your.family.955325ddc6")}</h3>
          <p className="text-text-secondary max-w-2xl mx-auto leading-relaxed mb-4">{tr("legal.privacy.description")}</p>
          <div className="flex flex-wrap justify-center gap-4">
            <LocalizedLink to="/contact?topic=partners#contact-form" className="btn-secondary">{tr("phase11.cta.partnershipInquiry")}</LocalizedLink>
            <LocalizedLink to="/privacy" className="inline-flex min-h-11 items-center text-primary font-semibold text-sm hover:underline">{tr("content.read.our.privacy.policy.ec70c234e3")}</LocalizedLink>
          </div>
        </div>
      </div>
    </section>);
}
