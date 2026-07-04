import { tr } from '../localization/runtime';
import { Sparkles, ArrowRight, Heart, Target, Stethoscope, TrendingUp } from 'lucide-react';
import LocalizedLink from '../localization/LocalizedLink';
import AbstractVisual from './AbstractVisual';
import { analyticsService } from '../analytics/service';
const petals = Array.from({ length: 12 }, (_, index) => ({
    duration: 10 + ((index * 7) % 8),
    delay: (index * 1.7) % 6,
    drift: ((index * 37) % 100) - 50,
    left: (index * 29) % 100,
}));
const finalPaths = [
    { icon: Sparkles, audience: tr("phase11.final.family"), label: tr("phaseX.cta.startFamilyJourney"), description: tr("phase19.early.familyDescription"), intent: 'family-early-access', formId: 'family-early-access', href: '#early-access' },
    { icon: Target, audience: tr("phase11.final.advertiser"), label: tr("phaseX.cta.becomeFoundingPartner"), description: tr("phase19.early.advertiserDescription"), intent: 'advertiser-waitlist', formId: 'advertiser-early-access', href: '#early-access' },
    { icon: Stethoscope, audience: tr("phase11.final.healthcare"), label: tr("phase11.cta.contactHealthcareTeam"), description: tr("phase11.healthcare.onboarding.description"), intent: 'healthcare-partnership', formId: 'healthcare-inquiry', to: '/contact?topic=healthcare' },
    { icon: TrendingUp, audience: tr("phase11.final.investor"), label: tr("phase11.cta.contactInvestorRelations"), description: tr("phase11.investors.next.description"), intent: 'investor-inquiry', formId: 'investor-inquiry', to: '/contact?topic=investors' },
];
export default function FinalCTA() {
    return (<section id="contact" className="final-cta-section relative py-32 lg:py-40 px-4 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <AbstractVisual variant="family-garden" title={tr("content.happy.family.c99fbb487d")} className="absolute inset-0 w-full h-full" />
        <div className="absolute inset-0 bg-gradient-to-br from-text-primary/85 via-text-primary/70 to-[#3D2E65]/85"/>
      </div>

      {/* Floating petals */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {petals.map((petal, i) => (<div key={i} className="blossom-petal" style={{
                '--duration': `${petal.duration}s`,
                '--delay': `${petal.delay}s`,
                '--drift': `${petal.drift}px`,
                left: `${petal.left}%`,
            } as React.CSSProperties}/>))}
      </div>

      <div className="max-w-5xl mx-auto relative text-center">
        {/* Icon */}
        <div className="inline-flex w-20 h-20 rounded-3xl bg-primary/20 border border-primary/30 
                        items-center justify-center mx-auto mb-8 animate-float">
          <Heart size={36} className="text-primary" fill="currentColor"/>
        </div>

        <div className="inline-flex items-center gap-2 px-5 py-2 bg-white/10 border border-white/20 
                        text-white/80 rounded-full text-xs font-semibold uppercase tracking-widest mb-8">
          <Sparkles size={12} className="text-primary"/>{tr("content.join.the.first.generation.c96da5f36b")}</div>

        <h2 className="font-serif text-5xl sm:text-6xl lg:text-7xl font-bold text-white leading-tight mb-8">{tr("phase11.final.title")}</h2>

        <p className="text-white/70 text-xl sm:text-2xl leading-relaxed max-w-3xl mx-auto mb-12 font-light">{tr("phase11.final.description")}</p>
        <div className="flex flex-wrap justify-center gap-2 mb-8">
          {[tr("phase3.principles.safety"), tr("phase3.principles.consent"), tr("phase3.principles.trust")].map((label) => (<span key={label} className="px-3 py-1.5 rounded-full bg-white/10 border border-white/15 text-white/70 text-xs font-semibold">{label}</span>))}
        </div>

        <div className="grid sm:grid-cols-2 gap-4 max-w-4xl mx-auto">
          {finalPaths.map(({ icon: Icon, audience, label, description, intent, formId, href, to }) => {
            const content = <><span className="final-path-icon"><Icon size={20}/></span><span className="min-w-0 text-left"><small>{audience}</small><strong>{label}</strong><span>{description}</span></span><ArrowRight className="final-path-arrow" size={18}/></>;
            return href
              ? <a key={audience} href={href} onClick={() => analyticsService.track('cta_click', { source: 'final-cta', intent, formId })} data-lead-intent={intent} data-form-id={formId} data-source="final-cta" className="final-path-card">{content}</a>
              : <LocalizedLink key={audience} to={to!} onClick={() => analyticsService.track(intent === 'investor-inquiry' ? 'investor_contact_requested' : 'cta_click', { source: 'final-cta', intent, formId })} data-lead-intent={intent} data-form-id={formId} data-source="final-cta" className="final-path-card">{content}</LocalizedLink>;
          })}
        </div>

        <div className="mt-6 flex flex-wrap justify-center gap-3"><a href="#leia" className="btn-secondary">{tr("phase11.cta.meetLeia")}</a><LocalizedLink to="/advertisers" className="btn-secondary">{tr("phase11.cta.requestMediaKit")}</LocalizedLink><LocalizedLink to="/investors" className="btn-secondary">{tr("phaseX.cta.learnVision")}</LocalizedLink></div>

        <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-4 gap-3 max-w-4xl mx-auto" data-motion-reveal>
          {[
            [tr("phase3.principles.support"), tr("phase11.early.families.description")],
            [tr("phase3.principles.safety"), tr("phase11.healthcare.boundary")],
            [tr("phase3.principles.context"), tr("phase11.advertisers.safety")],
            [tr("phase3.principles.trust"), tr("phase11.trust.description")],
          ].map(([title, description]) => (<div key={title} className="rounded-2xl bg-white/8 border border-white/15 p-4 text-left"><p className="text-white font-semibold text-sm">{title}</p><p className="text-white/55 text-xs leading-relaxed mt-2">{description}</p></div>))}
        </div>

        {/* Tagline */}
        <p className="mt-16 text-white/40 text-sm font-medium italic font-serif text-lg">{tr("content.the.future.operating.system.for.modern.fam.2aca529f0f")}</p>
      </div>
    </section>);
}
