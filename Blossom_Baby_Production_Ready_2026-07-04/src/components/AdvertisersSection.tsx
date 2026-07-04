import { tr } from '../localization/runtime';
import { useState } from 'react';
import { Target, TrendingUp, Users, BarChart3, CheckCircle, Send } from 'lucide-react';
import { leadService } from '../leads/LeadService';
import { useFormTracking } from '../analytics/useFormTracking';
import { advertiserCases } from '../content/collections/advertiserCases';
import LocalizedLink from '../localization/LocalizedLink';
import { analyticsService } from '../analytics/service';
const advertiserIcons = { target: Target, users: Users, chart: BarChart3, trending: TrendingUp };
const premiumCategories = [
    { icon: CheckCircle, label: tr("content.wellness.3ac645f1d4") },
    { icon: Users, label: tr("content.baby.products.26686782c7") },
    { icon: BarChart3, label: tr("content.education.aaf87fe57a") },
    { icon: CheckCircle, label: tr("content.healthcare.bb6cad8763") },
    { icon: Target, label: tr("content.insurance.e3149c89b0") },
    { icon: TrendingUp, label: tr("content.organic.food.6b7b6fd519") },
];
const audienceStats = [
    { value: tr("phase3.principles.consent"), label: tr("phase3.principles.consent"), detail: tr("legal.advertising-policy.sections.principles.body") },
    { value: tr("phase3.principles.context"), label: tr("phase3.principles.context"), detail: tr("content.a.dedicated.architecture.for.brand.partner.708df551a5") },
    { value: tr("phase3.principles.trust"), label: tr("phase3.principles.trust"), detail: tr("content.market.context.for.trusted.brands.and.part.277ae7532e") },
    { value: tr("phase3.principles.clarity"), label: tr("phase3.principles.clarity"), detail: tr("content.a.dedicated.area.for.verified.audience.eng.a9b90a44dd") }
];
const commercialPlacements = ['hero', 'healthcare', 'family', 'community', 'knowledge', 'education', 'footer', 'mobile'].map((id) => ({
    id,
    name: tr(`phase19.placement.${id}.name`),
    where: tr(`phase19.placement.${id}.where`),
    audience: tr(`phase19.placement.${id}.audience`),
    format: tr(`phase19.placement.${id}.format`),
    benefit: tr(id === 'healthcare' ? "phase11.healthcare.education.description" : id === 'community' ? "phase11.community.description" : id === 'knowledge' || id === 'education' ? "content.editorial.placement.for.selected.guides.ex.c0a7ddb888" : id === 'mobile' ? "content.industry.leading.engagement.0bf66747d7" : "phase19.partnerLevels.foundingDescription"),
}));
const partnerLevels = [
    { title: tr("phase19.partnerLevels.founding"), description: tr("phase19.partnerLevels.foundingDescription") },
    { title: tr("phase19.partnerLevels.growth"), description: tr("phase19.partnerLevels.growthDescription") },
    { title: tr("phase19.partnerLevels.premium"), description: tr("phase19.partnerLevels.premiumDescription") },
];
const mediaKitReasons = [
    { title: tr("phase11.hero.title"), description: tr("phase11.hero.description") },
    { title: tr("content.global.family.infrastructure.660b8c4a58"), description: tr("content.a.foundation.designed.for.future.market.an.99b0cfea6e") },
    { title: tr("phase3.metrics.languages"), description: tr("content.localized.for.every.culture.language.and.h.e0c705bcbf") },
    { title: tr("content.global.expansion.d60cbb2274"), description: tr("content.blossom.baby.is.expanding.at.extraordinary.036e0b24b9") },
    { title: tr("content.purchase.intent.9cfe5d655e"), description: tr("legal.advertising-policy.sections.principles.body") },
    { title: tr("phase11.healthcare.title"), description: tr("phase11.healthcare.description") },
    { title: tr("phase11.advertisers.inventory.category.title"), description: tr("phase11.advertisers.inventory.category.description") },
];
const advertiserSalesStory = [
    [tr("content.audience.51d9934555"), tr("phase11.advertisers.description")],
    [tr("content.community.network.0baeeaba00"), tr("content.structured.audience.pathways.across.pregna.6455268aad")],
    [tr("phase19.advertising.title"), tr("phase19.advertising.description")],
    [tr("phase11.advertisers.safety"), tr("legal.advertising-policy.sections.principles.body")],
    [tr("content.advertising.opportunities.69e9cd3519"), tr("phase11.advertisers.inventory.category.description")],
    [tr("phaseX.advertiser.connectTitle"), tr("phase19.early.advertiserDescription")],
    [tr("content.performance.analytics.a19534e43c"), tr("content.a.dedicated.area.for.verified.audience.eng.a9b90a44dd")],
    [tr("phase11.cta.requestMediaKit"), tr("phase19.partnerLevels.description")],
];
export default function AdvertisersSection() {
    const [submitted, setSubmitted] = useState(false);
    const [form, setForm] = useState({
        company: '', website: '', country: '', name: '', position: '', email: '', phone: '',
        category: '', companySize: '', budget: '', interest: ''
    });
    const [loading, setLoading] = useState(false);
    const [submitError, setSubmitError] = useState(false);
    const formTracking = useFormTracking('advertiser-media-kit');
    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setSubmitError(false);
        try {
            const result = await leadService.submitLead({
                fullName: form.name,
                email: form.email,
                phone: form.phone || undefined,
                country: form.country,
                leadType: 'advertiser',
                sourceForm: 'advertiser-media-kit',
                tags: ['advertiser', form.interest].filter(Boolean),
                attributes: {
                    company: form.company,
                    website: form.website,
                    contactPerson: form.name,
                    position: form.position,
                    businessCategory: form.category,
                    industry: form.category,
                    companySize: form.companySize,
                    advertisingBudget: form.budget,
                    campaignInterest: form.interest,
                    registrationType: 'advertiser',
                    meetingStatus: 'not-scheduled',
                    contractStatus: 'none',
                },
            });
            if (result.status === 'error') throw new Error(result.code);
            formTracking.submitted('advertiser', 'advertiser_submit');
            setSubmitted(true);
        } catch {
            setSubmitError(true);
        } finally {
            setLoading(false);
        }
    };
    return (<section id="advertisers" className="section-padding bg-white relative overflow-hidden">
      <div className="absolute top-0 left-0 w-80 h-80 orb bg-gold/8 pointer-events-none"/>

      <div className="max-w-7xl mx-auto relative">
        <div className="text-center mb-16">
          <div className="section-tag mx-auto mb-6" style={{ background: 'rgba(245,196,93,0.15)', color: '#E0A830' }}>
            <Target size={12}/>
            <span>{tr("content.for.advertisers.5d7b918280")}</span>
          </div>
          <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold text-text-primary leading-tight mb-6">{tr("phase11.advertisers.title")}</h2>
          <p className="text-text-secondary text-xl leading-relaxed max-w-3xl mx-auto font-light">{tr("phase11.advertisers.description")}</p>
          <p className="text-text-primary text-sm leading-relaxed max-w-3xl mx-auto mt-4 font-medium">{tr("phase19.copy.advertisers")}</p>
          <div className="mt-6 flex flex-wrap justify-center gap-2">
            {[tr("phase3.principles.consent"), tr("phase3.principles.context"), tr("phase3.principles.trust"), tr("phase3.principles.clarity")].map((label) => (<span key={label} className="section-tag">{label}</span>))}
          </div>
        </div>

        {/* Audience stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-16">
          {audienceStats.map(({ value, label, detail }) => (<div key={label} data-motion-card className="card-base p-6 text-center hover:shadow-float transition-all duration-300">
              <p className="font-serif text-3xl sm:text-4xl font-bold text-text-primary mb-1">{value}</p>
              <p className="font-semibold text-primary text-sm mb-1">{label}</p>
              <p className="text-text-muted text-xs">{detail}</p>
            </div>))}
        </div>

        <div className="mb-16" data-motion-reveal><div className="text-center max-w-3xl mx-auto mb-9"><h3 className="font-serif text-3xl sm:text-4xl font-bold text-text-primary mb-3">{tr("phase19.early.advertiserTitle")}</h3><p className="text-text-secondary">{tr("phase19.early.advertiserDescription")}</p></div><div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">{advertiserSalesStory.map(([title, description], index) => <article key={`${title}-${index}`} className="card-base p-5 flex flex-col"><span className="text-gold-dark font-serif text-2xl font-bold mb-2">0{index + 1}</span><h3 className="font-semibold text-text-primary mb-2">{title}</h3><p className="text-text-secondary text-sm leading-relaxed mb-5">{description}</p><LocalizedLink to="/contact?topic=advertisers" className="text-primary text-xs font-semibold mt-auto">{index < 5 ? tr("phase19.advertising.apply") : tr("phase11.cta.requestMediaKit")} →</LocalizedLink></article>)}</div></div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-16" data-motion-reveal>
          {[
            [tr("content.contextual.targeting.cd9ae71d18"), tr("content.reach.families.at.the.exact.moment.they.ne.175781e0a5")],
            [tr("content.brand.content.integration.0ffe20cef7"), tr("content.native.content.placements.inside.the.leia..e26e922b19")],
            [tr("content.performance.analytics.a19534e43c"), tr("content.real.time.campaign.performance.audience.in.57ed231c49")],
            [tr("phase11.early.partners.title"), tr("phase11.early.partners.description")],
          ].map(([title, description]) => (<div key={title} className="card-base p-5"><h3 className="font-semibold text-text-primary mb-2">{title}</h3><p className="text-text-secondary text-sm leading-relaxed">{description}</p></div>))}
        </div>

        <div className="mb-16 p-6 sm:p-10 rounded-4xl bg-text-primary text-white" data-motion-reveal>
          <div className="text-center max-w-3xl mx-auto mb-8"><span className="text-primary text-xs font-bold uppercase tracking-widest">{tr("phase11.cta.requestMediaKit")}</span><h3 className="font-serif text-3xl font-bold mt-3 mb-3">{tr("content.partner.with.us.8f31ef6984")}</h3><p className="text-white/65">{tr("phase19.advertising.description")}</p></div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">{mediaKitReasons.map(({ title, description }) => (<div key={title} className="rounded-2xl bg-white/5 border border-white/10 p-4"><h3 className="text-white font-semibold text-sm mb-2">{title}</h3><p className="text-white/55 text-xs leading-relaxed">{description}</p></div>))}</div>
          <div className="text-center mt-8"><a href="#early-access" onClick={() => analyticsService.track('media_kit_requested', { source: 'media-kit-experience', formId: 'advertiser-early-access' })} className="btn-primary inline-flex">{tr("phase11.cta.requestMediaKit")}</a></div>
        </div>

        <div className="mb-16" data-motion-reveal>
          <div className="text-center max-w-3xl mx-auto mb-8"><h3 className="font-serif text-3xl font-bold text-text-primary mb-3">{tr("phaseX.advertiser.connectTitle")}</h3><p className="text-text-secondary">{tr("phase19.early.advertiserDescription")}</p></div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">{[tr("phase20.advertiser.applicationReceived"), tr("phase20.advertiser.prelaunchReview"), tr("phase20.advertiser.compatibilityReview"), tr("phase20.advertiser.teamContact")].map((title, index) => (<div key={title} className="card-base p-5"><span className="text-primary font-serif text-2xl font-bold">0{index + 1}</span><h3 className="font-semibold text-text-primary mt-2">{title}</h3><p className="text-text-secondary text-xs mt-2">{tr(index < 2 ? "phase19.partnerLevels.description" : "phase11.advertisers.safety")}</p></div>))}</div>
        </div>

        <div className="mb-16">
          <div className="text-center max-w-3xl mx-auto mb-10"><span className="section-tag mx-auto mb-4">{tr("phase3.status.planned")}</span><h3 className="font-serif text-3xl sm:text-4xl font-bold text-text-primary mb-3">{tr("phase19.advertising.title")}</h3><p className="text-text-secondary leading-relaxed">{tr("phase19.advertising.description")}</p></div>
          <div className="grid lg:grid-cols-2 gap-5">
            {commercialPlacements.map(({ id, name, where, audience, format, benefit }) => (<article key={id} data-placement-product={id} className="card-base p-6 border-gold/15" data-motion-card>
              <div className="flex items-start justify-between gap-4 mb-5"><div><span className="text-gold-dark text-[10px] font-bold uppercase tracking-widest">{tr("phase19.advertising.status")}</span><h3 className="font-serif text-2xl font-bold text-text-primary mt-1">{name}</h3></div><span className="section-tag">{tr("phase3.status.planned")}</span></div>
              <dl className="space-y-3 mb-6"><div><dt className="text-text-muted text-[10px] font-bold uppercase tracking-wide">{tr("phase19.advertising.where")}</dt><dd className="text-text-secondary text-sm mt-1">{where}</dd></div><div><dt className="text-text-muted text-[10px] font-bold uppercase tracking-wide">{tr("phase19.advertising.audience")}</dt><dd className="text-text-secondary text-sm mt-1">{audience}</dd></div><div><dt className="text-text-muted text-[10px] font-bold uppercase tracking-wide">{tr("phase19.advertising.format")}</dt><dd className="text-text-secondary text-sm mt-1">{format}</dd></div><div><dt className="text-text-muted text-[10px] font-bold uppercase tracking-wide">{tr("phaseX.advertiser.benefit")}</dt><dd className="text-text-secondary text-sm mt-1">{benefit}</dd></div></dl>
              <LocalizedLink to={`/contact?topic=advertisers&placement=${id}`} onClick={() => analyticsService.track('media_kit_requested', { source: 'advertising-placement', placementInterest: id, formId: 'advertiser-early-access' })} data-lead-intent={`advertiser-${id}`} className="btn-secondary inline-flex">{tr("phase19.advertising.apply")}</LocalizedLink>
            </article>))}
          </div>
        </div>

        <div className="mb-16 p-6 sm:p-10 rounded-4xl bg-gradient-to-br from-gold/10 via-white to-primary/8 border border-gold/20" data-motion-reveal>
          <div className="text-center max-w-3xl mx-auto mb-8"><h3 className="font-serif text-3xl font-bold text-text-primary mb-3">{tr("phase19.partnerLevels.title")}</h3><p className="text-text-secondary">{tr("phase19.partnerLevels.description")}</p></div>
          <div className="grid md:grid-cols-3 gap-4">{partnerLevels.map(({ title, description }) => (<div key={title} className="card-base p-5"><h3 className="font-semibold text-text-primary mb-2">{title}</h3><p className="text-text-secondary text-sm leading-relaxed">{description}</p></div>))}</div>
          <div className="text-center mt-8"><a href="#early-access" className="btn-primary inline-flex">{tr("phase19.early.advertiserCta")}</a></div>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Ad formats */}
          <div>
            <h3 className="font-serif text-3xl font-bold text-text-primary mb-8">{tr("content.advertising.opportunities.69e9cd3519")}</h3>
            <div className="space-y-4 mb-8">
              {advertiserCases.map(({ id, visual, titleKey, descriptionKey, color, background, badgeKey }) => { const Icon = advertiserIcons[visual]; const title = tr(titleKey); return (<div key={id} data-motion-card className="planned-state advertising-inventory-card relative flex gap-4 p-5 rounded-2xl border border-text-primary/5 
                             hover:border-primary/20 hover:shadow-soft transition-all duration-300 group">
                  <div className={`w-10 h-10 rounded-2xl ${background} flex items-center justify-center shrink-0 
                                  group-hover:scale-110 transition-transform duration-200`}>
                    <Icon size={20} className={color}/>
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <h3 className="font-semibold text-text-primary text-sm">{title}</h3>
                      {badgeKey && (<span className="px-2 py-0.5 bg-primary text-white text-[10px] font-bold rounded-full">
                          {tr(badgeKey)}
                        </span>)}
                    </div>
                    <p className="text-text-secondary text-xs leading-relaxed">{tr(descriptionKey)}</p>
                  </div>
                </div>); })}
            </div>
            <LocalizedLink to="/contact?topic=advertisers" className="btn-secondary inline-flex items-center gap-2 mb-8">{tr("phase11.cta.joinAdvertiserWaitlist")}</LocalizedLink>

            {/* Target categories */}
            <div className="p-6 rounded-3xl bg-gold/8 border border-gold/20">
              <h3 className="font-semibold text-text-primary mb-4">{tr("content.perfect.for.7b71e415be")}</h3>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {premiumCategories.map(({ icon: Icon, label }, index) => (<div key={label} className="advertising-category-card" style={{ '--category-delay': `${index * -0.7}s` } as React.CSSProperties}>
                  <Icon size={18}/><span>{label}</span><small>{tr("phase3.status.planned")}</small>
                </div>))}
              </div>
            </div>
          </div>

          {/* Lead form */}
          <div className="card-base p-6 sm:p-8 shadow-float" data-motion-card>
            {submitted ? (<div className="text-center py-8">
                <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                  <CheckCircle size={32} className="text-primary"/>
                </div>
                <h3 className="font-serif text-2xl font-bold text-text-primary mb-2">{tr("phaseX.advertiser.successTitle")}</h3>
                <p className="text-text-secondary mb-6">{tr("content.our.advertising.team.will.be.in.touch.with.c24fffd871")}</p>
                <div className="grid sm:grid-cols-2 gap-2 mb-6 text-left">{[tr("phase20.advertiser.applicationReceived"), tr("phase20.advertiser.prelaunchReview"), tr("phase20.advertiser.compatibilityReview"), tr("phase20.advertiser.teamContact")].map((status, index) => (<div key={status} className="rounded-xl bg-bg border border-primary/10 p-3 text-text-secondary text-xs"><span className="text-primary font-bold mr-2">0{index + 1}</span>{status}</div>))}</div>
                <div className="flex flex-wrap justify-center gap-3"><LocalizedLink to="/advertisers" onClick={() => analyticsService.track('media_kit_requested', { source: 'advertiser-success', formId: 'advertiser-media-kit' })} className="btn-primary inline-flex">{tr("phase11.cta.requestMediaKit")}</LocalizedLink><LocalizedLink to="/contact?topic=advertisers" className="btn-secondary inline-flex">{tr("phase11.cta.partnershipInquiry")}</LocalizedLink></div>
              </div>) : (<>
                <h3 className="font-serif text-2xl font-bold text-text-primary mb-2">{tr("content.request.the.media.kit.d1b80952c3")}</h3>
                <p className="text-text-secondary text-sm mb-6">{tr("content.use.the.advertising.contact.path.to.reques.367f69d348")}</p>
                <form onSubmit={handleSubmit} onFocusCapture={formTracking.onFocusCapture} className="space-y-4">
                  <div className="grid grid-cols-2 gap-3">
                    <input type="text" placeholder={tr("content.company.name.1e5f7dc45c")} required maxLength={160} value={form.company} onChange={(e) => setForm({ ...form, company: e.target.value })} className="px-4 py-3 rounded-xl border border-text-primary/10 bg-bg 
                                 text-text-primary text-sm placeholder-text-muted 
                                 focus:outline-none focus:border-primary transition-colors col-span-2"/>
                    <input type="url" name="website" aria-label="Website" placeholder="https://company.com" required maxLength={240} value={form.website} onChange={(e) => setForm({ ...form, website: e.target.value })} className="px-4 py-3 rounded-xl border border-text-primary/10 bg-bg 
                                 text-text-primary text-sm placeholder-text-muted 
                                 focus:outline-none focus:border-primary transition-colors col-span-2"/>
                    <select aria-label={tr("content.your.country.e5b8dc95f3")} required value={form.country} onChange={(e) => setForm({ ...form, country: e.target.value })} className="px-4 py-3 rounded-xl border border-text-primary/10 bg-bg text-text-primary text-sm focus:outline-none focus:border-primary transition-colors appearance-none">
                      <option value="">{tr("content.your.country.e5b8dc95f3")}</option>
                      <option value="PL">{tr("content.poland.5ff03b7273")}</option><option value="UA">{tr("content.ukraine.c951ec00f1")}</option><option value="DE">{tr("content.germany.17d53e0e6a")}</option><option value="US">{tr("content.united.states.768685ca58")}</option><option value="GB">{tr("content.united.kingdom.9769121f10")}</option><option value="other">{tr("content.other.6e6a6f2086")}</option>
                    </select>
                    <input type="text" placeholder={tr("content.your.name.ab42293e29")} required maxLength={120} value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="px-4 py-3 rounded-xl border border-text-primary/10 bg-bg 
                                 text-text-primary text-sm placeholder-text-muted 
                                 focus:outline-none focus:border-primary transition-colors"/>
                    <input type="text" name="position" aria-label="Position" placeholder="Role / position" required maxLength={120} value={form.position} onChange={(e) => setForm({ ...form, position: e.target.value })} className="px-4 py-3 rounded-xl border border-text-primary/10 bg-bg text-text-primary text-sm placeholder-text-muted focus:outline-none focus:border-primary transition-colors"/>
                    <input type="email" placeholder={tr("content.work.email.43205764a6")} required maxLength={254} value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className="px-4 py-3 rounded-xl border border-text-primary/10 bg-bg 
                                 text-text-primary text-sm placeholder-text-muted 
                                 focus:outline-none focus:border-primary transition-colors"/>
                    <input type="tel" name="phone" aria-label="Phone" placeholder="+00 000 000 000" maxLength={40} value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} className="px-4 py-3 rounded-xl border border-text-primary/10 bg-bg text-text-primary text-sm placeholder-text-muted focus:outline-none focus:border-primary transition-colors"/>
                  </div>
                  <select aria-label={tr("content.perfect.for.7b71e415be")} required value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} className="w-full px-4 py-3 rounded-xl border border-text-primary/10 bg-bg text-text-primary text-sm focus:outline-none focus:border-primary transition-colors appearance-none">
                    <option value="">{tr("content.perfect.for.7b71e415be")}</option>
                    <option value="wellness">{tr("content.wellness.3ac645f1d4")}</option><option value="baby-products">{tr("content.baby.products.26686782c7")}</option><option value="education">{tr("content.education.aaf87fe57a")}</option><option value="healthcare">{tr("content.healthcare.bb6cad8763")}</option><option value="insurance">{tr("content.insurance.e3149c89b0")}</option><option value="organic-food">{tr("content.organic.food.6b7b6fd519")}</option>
                  </select>
                  <select aria-label="Company size" value={form.companySize} onChange={(e) => setForm({ ...form, companySize: e.target.value })} className="w-full px-4 py-3 rounded-xl border border-text-primary/10 bg-bg text-text-primary text-sm focus:outline-none focus:border-primary transition-colors appearance-none">
                    <option value="">Company size</option><option value="1-10">1–10</option><option value="11-50">11–50</option><option value="51-200">51–200</option><option value="201-1000">201–1,000</option><option value="1000+">1,000+</option>
                  </select>
                  <select aria-label={tr("content.monthly.ad.budget.63e9e8d56d")} value={form.budget} onChange={(e) => setForm({ ...form, budget: e.target.value })} className="w-full px-4 py-3 rounded-xl border border-text-primary/10 bg-bg 
                               text-text-primary text-sm focus:outline-none focus:border-primary 
                               transition-colors appearance-none">
                    <option value="">{tr("content.monthly.ad.budget.63e9e8d56d")}</option>
                    <option value="now">{tr("phase3.roadmap.now")}</option>
                    <option value="next">{tr("phase3.roadmap.next")}</option>
                    <option value="then">{tr("phase3.roadmap.then")}</option>
                    <option value="later">{tr("phase3.roadmap.later")}</option>
                  </select>
                  <select aria-label={tr("content.primary.interest.eba1ff3ca5")} value={form.interest} onChange={(e) => setForm({ ...form, interest: e.target.value })} className="w-full px-4 py-3 rounded-xl border border-text-primary/10 bg-bg 
                               text-text-primary text-sm focus:outline-none focus:border-primary 
                               transition-colors appearance-none">
                    <option value="">{tr("content.primary.interest.eba1ff3ca5")}</option>
                    <option value="brand-awareness">{tr("content.brand.awareness.b88bca5cb9")}</option>
                    <option value="lead-gen">{tr("content.lead.generation.2d1f624bd4")}</option>
                    <option value="product-launch">{tr("content.product.launch.367008f666")}</option>
                    <option value="content">{tr("content.content.partnership.1db3540674")}</option>
                  </select>
                  <button type="submit" disabled={loading} aria-busy={loading} className="btn-primary w-full justify-center gap-2 py-4 disabled:opacity-70">
                    {loading ? (<><span className="w-4 h-4 rounded-full border-2 border-white/30 border-t-white animate-spin" aria-hidden="true"/>{tr('forms.submitting')}</>) : (<><Send size={15}/>{tr("content.request.media.kit.1950b93ba4")}</>)}</button>
                  {submitError && <p role="alert" className="text-primary text-sm text-center">{tr('forms.error')}</p>}
                </form>
              </>)}
          </div>
        </div>

        <div className="mt-12 text-center">
          <p className="text-text-muted text-sm max-w-3xl mx-auto">{tr("phase11.advertisers.safety")}</p>
          <LocalizedLink to="/advertisers" className="inline-flex mt-5 text-primary font-semibold text-sm hover:underline">{tr("content.advertising.opportunities.69e9cd3519")}</LocalizedLink>
          <a href="#early-access" className="inline-flex mt-5 ml-6 text-primary font-semibold text-sm hover:underline">{tr("phase11.cta.requestEarlyAccess")}</a>
        </div>

        <aside data-placement="mobile-sticky" className="sm:hidden sticky bottom-4 z-20 mt-8 mx-auto max-w-sm rounded-2xl bg-text-primary/95 border border-white/15 p-4 shadow-float flex items-center justify-between gap-3">
          <div><span className="text-primary text-[9px] font-bold uppercase tracking-widest">{tr("phase3.status.planned")}</span><p className="text-white text-xs font-semibold mt-1">{tr("phase11.advertisers.inventory.native.title")}</p></div>
          <LocalizedLink to="/contact?topic=advertisers" onClick={() => analyticsService.track('media_kit_requested', { source: 'mobile-sticky-placement', placementInterest: 'mobile', formId: 'advertiser-media-kit' })} className="btn-primary shrink-0 text-xs px-4 py-2">{tr("phase11.cta.requestMediaKit")}</LocalizedLink>
        </aside>
      </div>
    </section>);
}
