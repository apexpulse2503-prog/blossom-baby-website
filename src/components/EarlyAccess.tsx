import { tr } from '../localization/runtime';
import { useState } from 'react';
import { Sparkles, CheckCircle, Gift, Clock, Users, Send } from 'lucide-react';
import FollowLeia from './leia/FollowLeia';
import { leadService } from '../leads/LeadService';
import type { LeadType } from '../crm/types';
import { useFormTracking } from '../analytics/useFormTracking';
import { languages } from '../localization/config';
import { getRuntimeLocale } from '../localization/runtime';
import { analyticsService } from '../analytics/service';
import { getVisitorContext } from '../crm/visitorContext';
const benefits = [
    tr("phase11.early.benefit.updates"),
    tr("phase11.early.benefit.previews"),
    tr("phase11.early.benefit.beta"),
    tr("phase11.early.benefit.leia"),
    tr("phase11.early.benefit.circle"),
    tr("phase11.early.benefit.shape")
];
const audienceCards = [
    { title: tr("phase11.early.futureParents.title"), description: tr("phase11.early.futureParents.description") },
    { title: tr("phase11.early.newParents.title"), description: tr("phase11.early.newParents.description") },
    { title: tr("phase11.early.families.title"), description: tr("phase11.early.families.description") },
    { title: tr("phase11.early.partners.title"), description: tr("phase11.early.partners.description") },
];
function Countdown() {
    return (<div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4">
      {[
            { value: '26', label: tr("phase3.metrics.languages") },
            { value: '3', label: tr("phase3.metrics.referenceLocales") },
            { value: '8', label: tr("phase3.metrics.coreJourneys") },
            { value: '1', label: tr("phase3.metrics.ecosystem") }
        ].map(({ value, label }) => (<div key={label} data-motion-card>
          <div className="min-h-20 rounded-2xl bg-white/10 backdrop-blur-sm px-3
                          border border-white/20 flex flex-col items-center justify-center">
            <span className="font-serif text-2xl sm:text-3xl font-bold text-white leading-none" data-count={value} aria-label={value}>
              {value}
            </span>
            <span className="text-white/60 text-[10px] font-medium uppercase tracking-wide mt-0.5">
              {label}
            </span>
          </div>
        </div>))}
    </div>);
}
export default function EarlyAccess() {
    const [accessPath, setAccessPath] = useState<'family' | 'advertiser'>('family');
    const [familyStep, setFamilyStep] = useState(1);
    const [submitted, setSubmitted] = useState<'family' | 'advertiser' | null>(null);
    const [form, setForm] = useState({ name: '', email: '', country: '', language: getRuntimeLocale(), role: '', consent: false });
    const [advertiserForm, setAdvertiserForm] = useState({ company: '', website: '', contactName: '', email: '', country: '', category: '', budget: '', placement: '', message: '', consent: false });
    const [loading, setLoading] = useState(false);
    const [submitError, setSubmitError] = useState(false);
    const familyTracking = useFormTracking('early-access');
    const advertiserTracking = useFormTracking('advertiser-early-access');
    const handleFamilySubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setSubmitError(false);
        const context = getVisitorContext();
        const leadType: LeadType =
            form.role === 'pregnant'
                ? 'pregnant-woman'
                : ['new-parent', 'parent', 'newborn', 'baby', 'growing-family'].includes(form.role)
                    ? 'parent'
                : form.role === 'healthcare'
                    ? 'healthcare-professional'
                    : form.role === 'partner'
                        ? 'partner'
                        : 'early-access';
        try {
            const result = await leadService.submitLead({
                fullName: 'Family Early Access',
                email: form.email,
                country: form.country || undefined,
                leadType,
                sourceForm: 'early-access',
                tags: ['early-access', form.role].filter(Boolean),
                consent: { privacy: form.consent, marketing: false, newsletter: false },
                attributes: {
                    role: form.role,
                    familyStage: form.role,
                    preferredLanguage: form.language,
                    registrationType: 'family-user',
                    formId: 'family-early-access',
                    source: 'home-early-access',
                    locale: getRuntimeLocale(),
                    submittedAt: new Date().toISOString(),
                    page: context.currentPage,
                    utm_source: context.utm.source,
                    utm_medium: context.utm.medium,
                    utm_campaign: context.utm.campaign,
                    crmStatus: 'new',
                    availableStatuses: ['new', 'review', 'contacted', 'qualified'],
                    waitlistStatus: 'registration-pending-confirmation',
                    newsletterStatus: 'not-subscribed',
                    invitationStatus: 'not-invited',
                    priorityLevel: 'founding',
                },
            });
            if (result.status === 'error') throw new Error(result.code);
            familyTracking.submitted(leadType, 'early_access_submit');
            analyticsService.track('registration_completed', { formId: 'family-early-access', type: leadType, source: 'home-early-access', page: context.currentPage, locale: getRuntimeLocale(), country: form.country, familyStage: form.role, utm_source: context.utm.source, utm_medium: context.utm.medium, utm_campaign: context.utm.campaign });
            setSubmitted('family');
        } catch {
            setSubmitError(true);
        } finally {
            setLoading(false);
        }
    };
    const handleAdvertiserSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setSubmitError(false);
        const context = getVisitorContext();
        try {
            const result = await leadService.submitLead({
                fullName: advertiserForm.contactName,
                email: advertiserForm.email,
                country: advertiserForm.country,
                leadType: 'advertiser',
                sourceForm: 'advertiser-early-access',
                tags: ['advertiser-waitlist', advertiserForm.category, advertiserForm.placement].filter(Boolean),
                consent: { privacy: advertiserForm.consent, marketing: false, newsletter: false },
                attributes: {
                    company: advertiserForm.company,
                    website: advertiserForm.website,
                    contactPerson: advertiserForm.contactName,
                    businessCategory: advertiserForm.category,
                    advertisingBudget: advertiserForm.budget,
                    placementInterest: advertiserForm.placement,
                    message: advertiserForm.message,
                    registrationType: 'advertiser-waitlist',
                    formId: 'advertiser-early-access',
                    source: 'home-early-access',
                    locale: getRuntimeLocale(),
                    submittedAt: new Date().toISOString(),
                    page: context.currentPage,
                    utm_source: context.utm.source,
                    utm_medium: context.utm.medium,
                    utm_campaign: context.utm.campaign,
                    crmStatus: 'new',
                    availableStatuses: ['new', 'review', 'contacted', 'qualified'],
                    waitlistStatus: 'application-pending-review',
                },
            });
            if (result.status === 'error') throw new Error(result.code);
            advertiserTracking.submitted('advertiser', 'advertiser_submit');
            analyticsService.track('advertiser_application_completed', { formId: 'advertiser-early-access', type: 'advertiser', source: 'home-early-access', page: context.currentPage, locale: getRuntimeLocale(), country: advertiserForm.country, category: advertiserForm.category, placementInterest: advertiserForm.placement, utm_source: context.utm.source, utm_medium: context.utm.medium, utm_campaign: context.utm.campaign });
            setSubmitted('advertiser');
        } catch {
            setSubmitError(true);
        } finally {
            setLoading(false);
        }
    };
    const nextFamilyStep = () => {
        if (familyStep === 1 && !form.email) return;
        if (familyStep === 2 && !form.country) return;
        if (familyStep === 3 && !form.language) return;
        if (familyStep === 4 && !form.role) return;
        if (familyStep === 1) analyticsService.track('registration_started', { formId: 'family-early-access', type: 'family', source: 'home-early-access', locale: getRuntimeLocale() });
        analyticsService.track('cta_click', { formId: 'family-early-access', action: 'continue', step: familyStep });
        setFamilyStep((step) => Math.min(5, step + 1));
    };
    return (<section id="early-access" className="relative py-24 px-4 overflow-hidden">
      {/* Premium gradient background */}
      <div className="absolute inset-0 bg-gradient-to-br from-text-primary via-[#3D2E65] to-[#2E2347]"/>
      <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(rgba(244,127,176,0.4) 1px, transparent 1px)', backgroundSize: '32px 32px' }}/>
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] orb bg-primary/20 pointer-events-none"/>
      <div className="absolute bottom-0 right-0 w-[400px] h-[400px] orb bg-leia/15 pointer-events-none"/>

      {/* Cherry blossom overlay */}
      <div className="absolute top-10 left-[12%] w-24 h-24 rounded-full bg-primary/10 blur-2xl" />
      <div className="absolute top-20 right-[18%] w-32 h-32 rounded-full bg-leia/10 blur-2xl" />

      <div className="max-w-7xl mx-auto relative">
        <div className="early-access-grid grid lg:grid-cols-2 gap-16 items-center">
          {/* Left content */}
          <div>
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/20 border border-primary/30 
                            text-primary rounded-full text-xs font-semibold uppercase tracking-widest mb-8">
              <Clock size={12}/>{tr("content.limited.early.access.join.now.64b2915662")}</div>

            <h2 className="font-serif text-4xl sm:text-5xl font-bold text-white leading-tight mb-6">{tr("content.be.part.of.the.1dc43a4237")}{' '}
              <span className="text-primary italic">{tr("content.first.generation.6afdd65238")}</span>
            </h2>
            <p className="text-white/70 text-lg leading-relaxed mb-8">{tr("phase11.early.description")}</p>
            <p className="text-white/85 text-sm leading-relaxed mb-8">{tr("phase19.copy.early")}</p>

            <div className="grid sm:grid-cols-2 gap-3 mb-8">
              {audienceCards.map(({ title, description }) => (<div key={title} data-motion-card className="rounded-2xl bg-white/8 border border-white/15 p-4">
                <h3 className="text-white font-semibold text-sm mb-1">{title}</h3>
                <p className="text-white/60 text-xs leading-relaxed">{description}</p>
              </div>))}
            </div>

            {/* Benefits */}
            <ul className="space-y-3 mb-10">
              {benefits.map((benefit) => (<li key={benefit} data-motion-reveal className="flex items-center gap-3">
                  <div className="w-5 h-5 rounded-full bg-primary/20 flex items-center justify-center shrink-0">
                    <CheckCircle size={12} className="text-primary"/>
                  </div>
                  <span className="text-white/80 text-sm">{benefit}</span>
                </li>))}
            </ul>

            {/* Countdown */}
            <div>
              <p className="text-white/50 text-xs uppercase tracking-widest mb-4">{tr("phase4.earlyAccess.readiness")}</p>
              <Countdown />
            </div>

            {/* Social proof */}
            <div className="mt-8 flex items-center gap-4">
              <div className="flex -space-x-2">
                {['L', '26', 'EN', 'AI'].map((label) => (<span key={label} aria-hidden="true" className="w-9 h-9 rounded-full border-2 border-white/20 bg-white/10 text-primary text-[9px] font-bold flex items-center justify-center">{label}</span>))}
              </div>
              <div>
                <p className="text-white/60 text-xs mt-0.5">
                  <strong className="text-white">{tr("phase4.earlyAccess.open")}</strong></p>
              </div>
            </div>
            <FollowLeia variant="dark" className="mt-8 max-w-xl" />
          </div>

          {/* Right: Form */}
          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-leia/20 rounded-4xl blur-xl"/>
            <div className="relative bg-white/10 backdrop-blur-xl border border-white/20 rounded-4xl p-5 sm:p-8 shadow-float" data-motion-card>
              <div className="grid grid-cols-2 gap-2 p-1.5 rounded-2xl bg-white/5 border border-white/10 mb-6" role="tablist" aria-label={tr("phase4.earlyAccess.open")}>
                {(['family', 'advertiser'] as const).map((path) => (<button key={path} type="button" role="tab" aria-selected={accessPath === path} onClick={() => { setAccessPath(path); setSubmitted(null); setSubmitError(false); if (path === 'advertiser') analyticsService.track('advertiser_application_started', { formId: 'advertiser-early-access', type: 'advertiser', source: 'home-early-access', locale: getRuntimeLocale() }); }} className={`min-h-12 rounded-xl px-3 text-xs sm:text-sm font-semibold transition-colors ${accessPath === path ? 'bg-primary text-white' : 'text-white/65 hover:text-white'}`}>{tr(path === 'family' ? "phase19.early.familyTab" : "phase19.early.advertiserTab")}</button>))}
              </div>
              {submitted === accessPath ? (<div className="text-center py-8">
                  <div className="w-20 h-20 rounded-full bg-primary/20 flex items-center justify-center mx-auto mb-6">
                    <Gift size={36} className="text-primary"/>
                  </div>
                  <h3 className="font-serif text-3xl font-bold text-white mb-3">{tr(accessPath === 'family' ? "phase20.family.welcome" : "phase19.early.advertiserSuccessTitle")}</h3>
                  {accessPath === 'family' ? (<><p className="text-white/70 leading-relaxed">{tr("phase20.family.beforeLaunch")}</p><p className="text-white/70 leading-relaxed mb-5">{tr("phase20.family.leiaGuide")}</p><div className="flex flex-wrap justify-center gap-3"><button type="button" onClick={() => { setSubmitted(null); setFamilyStep(1); }} className="btn-primary">{tr("content.join.early.access.ca500d1f8a")}</button><a href="#leia" className="btn-secondary">{tr("phase20.family.followLeia")}</a><a href="#early-access" className="btn-secondary">{tr("phase20.family.stayUpdated")}</a></div></>) : (<><p className="text-white/70 leading-relaxed mb-5">{tr("phase19.early.advertiserSuccessDescription")}</p><div className="grid sm:grid-cols-2 gap-2 text-left">{[tr("phase20.advertiser.applicationReceived"), tr("phase20.advertiser.prelaunchReview"), tr("phase20.advertiser.compatibilityReview"), tr("phase20.advertiser.teamContact")].map((status, index) => (<div key={status} className="rounded-xl bg-white/5 border border-white/10 p-3 text-white/70 text-xs"><span className="text-primary font-bold mr-2">0{index + 1}</span>{status}</div>))}</div><a href="#advertisers" className="btn-secondary inline-flex mt-6">{tr("phase11.cta.requestMediaKit")}</a></>)}
                </div>) : accessPath === 'family' ? (<>
                  <div className="flex items-center gap-3 mb-6">
                    <div className="w-10 h-10 rounded-2xl bg-primary flex items-center justify-center">
                      <Sparkles size={18} className="text-white"/>
                    </div>
                    <div>
                      <h3 className="font-semibold text-white">{tr("phase19.early.familyTitle")}</h3>
                      <p className="text-white/50 text-xs">{tr("phase19.early.familyDescription")}</p>
                    </div>
                  </div>

                  <form id="family-early-access" onSubmit={handleFamilySubmit} onFocusCapture={familyTracking.onFocusCapture} className="space-y-4">
                    <div className="flex items-center justify-between gap-3"><span className="text-primary text-xs font-semibold">{tr("phase20.family.step", { current: familyStep })}</span><div className="flex gap-1" aria-hidden="true">{[1,2,3,4,5].map((step) => (<span key={step} className={`w-7 h-1.5 rounded-full ${step <= familyStep ? 'bg-primary' : 'bg-white/15'}`}/>))}</div></div>
                    {familyStep === 1 && (<div><h4 className="text-white font-semibold mb-3">{tr("phase20.family.emailTitle")}</h4><input autoFocus type="email" placeholder={tr("content.email.address.c94d3175a6")} required maxLength={254} value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className="w-full px-4 py-3.5 rounded-2xl bg-white/10 border border-white/20 text-white placeholder-white/40 text-sm focus:outline-none focus:border-primary"/></div>)}
                    {familyStep === 2 && (<div><h4 className="text-white font-semibold mb-3">{tr("phase20.family.countryTitle")}</h4><select autoFocus aria-label={tr("content.your.country.e5b8dc95f3")} required value={form.country} onChange={(e) => setForm({ ...form, country: e.target.value })} className="w-full px-4 py-3.5 rounded-2xl bg-white/10 border border-white/20 text-white text-sm appearance-none focus:outline-none focus:border-primary"><option value="" className="text-text-primary">{tr("content.your.country.e5b8dc95f3")}</option><option value="PL" className="text-text-primary">{tr("content.poland.5ff03b7273")}</option><option value="UA" className="text-text-primary">{tr("content.ukraine.c951ec00f1")}</option><option value="DE" className="text-text-primary">{tr("content.germany.17d53e0e6a")}</option><option value="US" className="text-text-primary">{tr("content.united.states.768685ca58")}</option><option value="GB" className="text-text-primary">{tr("content.united.kingdom.9769121f10")}</option><option value="other" className="text-text-primary">{tr("content.other.6e6a6f2086")}</option></select></div>)}
                    {familyStep === 3 && (<div><h4 className="text-white font-semibold mb-3">{tr("phase20.family.languageTitle")}</h4><select autoFocus aria-label={tr("content.languages.db07be1844")} required value={form.language} onChange={(e) => setForm({ ...form, language: e.target.value })} className="w-full px-4 py-3.5 rounded-2xl bg-white/10 border border-white/20 text-white text-sm appearance-none focus:outline-none focus:border-primary"><option value="" className="text-text-primary">{tr("content.languages.db07be1844")}</option>{languages.map(({ code, nativeName }) => (<option key={code} value={code} className="text-text-primary">{nativeName}</option>))}</select></div>)}
                    {familyStep === 4 && (<div><h4 className="text-white font-semibold mb-3">{tr("phase20.family.stageTitle")}</h4><select autoFocus aria-label={tr("phase20.family.stageTitle")} required value={form.role} onChange={(e) => setForm({ ...form, role: e.target.value })} className="w-full px-4 py-3.5 rounded-2xl bg-white/10 border border-white/20 text-white text-sm appearance-none focus:outline-none focus:border-primary"><option value="" className="text-text-primary">{tr("phase20.family.stageTitle")}</option><option value="planning" className="text-text-primary">{tr("phase20.family.planning")}</option><option value="pregnant" className="text-text-primary">{tr("phase20.family.pregnant")}</option><option value="newborn" className="text-text-primary">{tr("phase20.family.newborn")}</option><option value="baby" className="text-text-primary">{tr("phase20.family.baby")}</option><option value="growing-family" className="text-text-primary">{tr("phase20.family.growing")}</option></select></div>)}
                    {familyStep === 5 && (<div className="space-y-4"><h4 className="text-white font-semibold">{tr("phase20.family.confirmTitle")}</h4><div className="rounded-2xl bg-white/5 border border-white/10 p-4 space-y-2 text-xs text-white/65"><p>{form.email}</p><p>{form.country} · {form.language}</p><p>{tr(`phase20.family.${form.role === 'growing-family' ? 'growing' : form.role}`)}</p></div><label className="flex items-start gap-3 text-white/60 text-xs leading-relaxed"><input type="checkbox" required checked={form.consent} onChange={(e) => setForm({ ...form, consent: e.target.checked })} className="mt-0.5 accent-[#F47FB0]"/><span>{tr("phase19.form.consent")}</span></label><button type="submit" disabled={loading} aria-busy={loading} className="w-full min-h-13 flex items-center justify-center gap-2 py-4 bg-primary text-white font-semibold rounded-2xl hover:bg-primary-dark transition-all disabled:opacity-70 text-sm">{loading ? (<><div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"/>{tr("forms.submitting")}</>) : (<><Send size={15}/>{tr("phase19.early.familyCta")}</>)}</button></div>)}
                    <div className="flex gap-3">{familyStep > 1 && familyStep < 5 && (<button type="button" onClick={() => setFamilyStep((step) => Math.max(1, step - 1))} className="btn-secondary flex-1">{tr("phase20.family.back")}</button>)}{familyStep < 5 && (<button type="button" onClick={nextFamilyStep} className="btn-primary flex-1">{tr("phase20.family.next")}</button>)}</div>
                    <p className="text-white/40 text-xs text-center">{tr("content.no.credit.card.required.unsubscribe.anytim.b9817094cc")}</p>
                    {submitError && <p role="alert" className="text-primary text-sm text-center">{tr('forms.error')}</p>}
                  </form>
                </>) : (<>
                  <div className="flex items-center gap-3 mb-6"><div className="w-10 h-10 rounded-2xl bg-gold flex items-center justify-center"><Sparkles size={18} className="text-white"/></div><div><h3 className="font-semibold text-white">{tr("phase19.early.advertiserTitle")}</h3><p className="text-white/50 text-xs">{tr("phase19.early.advertiserDescription")}</p></div></div>
                  <form id="advertiser-early-access" onSubmit={handleAdvertiserSubmit} onFocusCapture={advertiserTracking.onFocusCapture} className="space-y-4">
                    <input type="text" required maxLength={160} placeholder={tr("content.company.name.1e5f7dc45c")} value={advertiserForm.company} onChange={(e) => setAdvertiserForm({ ...advertiserForm, company: e.target.value })} className="w-full px-4 py-3.5 rounded-2xl bg-white/10 border border-white/20 text-white placeholder-white/40 text-sm focus:outline-none focus:border-primary"/>
                    <input type="url" required maxLength={240} placeholder={tr("phase19.form.website")} value={advertiserForm.website} onChange={(e) => setAdvertiserForm({ ...advertiserForm, website: e.target.value })} className="w-full px-4 py-3.5 rounded-2xl bg-white/10 border border-white/20 text-white placeholder-white/40 text-sm focus:outline-none focus:border-primary"/>
                    <div className="grid sm:grid-cols-2 gap-3"><input type="text" required maxLength={120} placeholder={tr("phase19.form.contactName")} value={advertiserForm.contactName} onChange={(e) => setAdvertiserForm({ ...advertiserForm, contactName: e.target.value })} className="w-full px-4 py-3.5 rounded-2xl bg-white/10 border border-white/20 text-white placeholder-white/40 text-sm focus:outline-none focus:border-primary"/><input type="email" required maxLength={254} placeholder={tr("content.work.email.43205764a6")} value={advertiserForm.email} onChange={(e) => setAdvertiserForm({ ...advertiserForm, email: e.target.value })} className="w-full px-4 py-3.5 rounded-2xl bg-white/10 border border-white/20 text-white placeholder-white/40 text-sm focus:outline-none focus:border-primary"/></div>
                    <select required aria-label={tr("content.your.country.e5b8dc95f3")} value={advertiserForm.country} onChange={(e) => setAdvertiserForm({ ...advertiserForm, country: e.target.value })} className="w-full px-4 py-3.5 rounded-2xl bg-white/10 border border-white/20 text-white text-sm appearance-none focus:outline-none focus:border-primary"><option value="" className="text-text-primary">{tr("content.your.country.e5b8dc95f3")}</option><option value="PL" className="text-text-primary">{tr("content.poland.5ff03b7273")}</option><option value="UA" className="text-text-primary">{tr("content.ukraine.c951ec00f1")}</option><option value="DE" className="text-text-primary">{tr("content.germany.17d53e0e6a")}</option><option value="US" className="text-text-primary">{tr("content.united.states.768685ca58")}</option><option value="GB" className="text-text-primary">{tr("content.united.kingdom.9769121f10")}</option><option value="other" className="text-text-primary">{tr("content.other.6e6a6f2086")}</option></select>
                    <select required aria-label={tr("phase19.form.category")} value={advertiserForm.category} onChange={(e) => setAdvertiserForm({ ...advertiserForm, category: e.target.value })} className="w-full px-4 py-3.5 rounded-2xl bg-white/10 border border-white/20 text-white text-sm appearance-none focus:outline-none focus:border-primary"><option value="" className="text-text-primary">{tr("phase19.form.category")}</option><option value="baby-products" className="text-text-primary">{tr("content.baby.products.26686782c7")}</option><option value="education" className="text-text-primary">{tr("content.education.aaf87fe57a")}</option><option value="healthcare" className="text-text-primary">{tr("content.healthcare.bb6cad8763")}</option><option value="wellness" className="text-text-primary">{tr("content.wellness.3ac645f1d4")}</option><option value="other" className="text-text-primary">{tr("content.other.6e6a6f2086")}</option></select>
                    <div className="grid sm:grid-cols-2 gap-3"><select required aria-label={tr("phase19.form.budget")} value={advertiserForm.budget} onChange={(e) => setAdvertiserForm({ ...advertiserForm, budget: e.target.value })} className="w-full px-4 py-3.5 rounded-2xl bg-white/10 border border-white/20 text-white text-sm appearance-none focus:outline-none focus:border-primary"><option value="" className="text-text-primary">{tr("phase19.form.budget")}</option><option value="under-10k" className="text-text-primary">&lt; €10k</option><option value="10k-50k" className="text-text-primary">€10k–€50k</option><option value="50k-150k" className="text-text-primary">€50k–€150k</option><option value="150k-plus" className="text-text-primary">€150k+</option></select><select required aria-label={tr("phase19.form.placement")} value={advertiserForm.placement} onChange={(e) => setAdvertiserForm({ ...advertiserForm, placement: e.target.value })} className="w-full px-4 py-3.5 rounded-2xl bg-white/10 border border-white/20 text-white text-sm appearance-none focus:outline-none focus:border-primary"><option value="" className="text-text-primary">{tr("phase19.form.placement")}</option>{['hero','healthcare','family','community','knowledge','education','footer','mobile'].map((id) => (<option key={id} value={id} className="text-text-primary">{tr(`phase19.placement.${id}.name`)}</option>))}</select></div>
                    <textarea required maxLength={1500} rows={4} placeholder={tr("phase19.form.message")} value={advertiserForm.message} onChange={(e) => setAdvertiserForm({ ...advertiserForm, message: e.target.value })} className="w-full px-4 py-3.5 rounded-2xl bg-white/10 border border-white/20 text-white placeholder-white/40 text-sm focus:outline-none focus:border-primary resize-y"/>
                    <label className="flex items-start gap-3 text-white/60 text-xs leading-relaxed"><input type="checkbox" required checked={advertiserForm.consent} onChange={(e) => setAdvertiserForm({ ...advertiserForm, consent: e.target.checked })} className="mt-0.5 accent-[#F47FB0]"/><span>{tr("phase19.form.consent")}</span></label>
                    <button type="submit" disabled={loading} aria-busy={loading} className="w-full min-h-13 flex items-center justify-center gap-2 py-4 bg-primary text-white font-semibold rounded-2xl hover:bg-primary-dark transition-all disabled:opacity-70 text-sm">{loading ? (<><div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"/>{tr("forms.submitting")}</>) : (<><Send size={15}/>{tr("phase19.early.advertiserCta")}</>)}</button>
                    {submitError && <p role="alert" className="text-primary text-sm text-center">{tr('forms.error')}</p>}
                  </form>
                </>)}

              {/* Priority counter */}
              <div className="mt-5 flex items-center gap-2 p-3 bg-white/5 rounded-xl border border-white/10">
                <Users size={14} className="text-primary"/>
                <span className="text-white/60 text-xs">
                  <strong className="text-white">{tr("phase4.earlyAccess.open")}</strong></span>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-16" data-motion-reveal>
          <div className="text-center max-w-3xl mx-auto mb-8"><h3 className="font-serif text-3xl font-bold text-white mb-3">{tr("phaseX.family.whyTitle")}</h3><p className="text-white/65">{tr("content.blossom.baby.is.a.premium.family.ecosystem.4677e8d10a")}</p></div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">{[
            [tr("content.pregnancy.e7511e02e6"), tr("phase11.early.futureParents.description")],
            [tr("content.baby.13c3d98d3a"), tr("phase11.early.newParents.description")],
            [tr("content.mom.0967082f2a"), tr("content.category.structure.for.evidence.based.mate.bdd49f31b1")],
            [tr("content.family.4efb6cb7c0"), tr("phase11.early.families.description")],
            [tr("content.community.bfd58ee3a2"), tr("phase11.community.description")],
            [tr("content.leia.e71b60237e"), tr("phase11.leia.story.description")],
          ].map(([title, description]) => (<div key={title} className="rounded-3xl bg-white/8 border border-white/15 p-5"><h4 className="text-white font-semibold mb-2">{title}</h4><p className="text-white/60 text-sm leading-relaxed">{description}</p></div>))}</div>
        </div>

        <div className="mt-10 grid lg:grid-cols-2 gap-4" data-motion-reveal>
          <div className="rounded-4xl bg-white/8 border border-white/15 p-6 sm:p-8"><h3 className="font-serif text-2xl font-bold text-white mb-4">{tr("phaseX.family.afterTitle")}</h3><ul className="space-y-3">{[tr("phase11.early.benefit.updates"), tr("phase11.early.benefit.previews"), tr("phase11.early.benefit.leia")].map((item) => (<li key={item} className="flex gap-3 text-white/70 text-sm"><CheckCircle size={16} className="text-primary shrink-0 mt-0.5"/>{item}</li>))}</ul></div>
          <div className="rounded-4xl bg-white/8 border border-white/15 p-6 sm:p-8"><h3 className="font-serif text-2xl font-bold text-white mb-4">{tr("phaseX.family.beforeTitle")}</h3><ul className="space-y-3">{[tr("phase11.early.benefit.beta"), tr("phase11.early.benefit.circle"), tr("phase11.early.benefit.shape")].map((item) => (<li key={item} className="flex gap-3 text-white/70 text-sm"><Clock size={16} className="text-primary shrink-0 mt-0.5"/>{item}</li>))}</ul></div>
        </div>

        <div data-conversion="launch-participation" className="mt-16" data-motion-reveal>
          <div className="text-center max-w-3xl mx-auto mb-8"><h3 className="font-serif text-3xl font-bold text-white mb-3">{tr("content.be.part.of.the.1dc43a4237")} {tr("content.first.generation.6afdd65238")}</h3><p className="text-white/65">{tr("phase11.early.description")}</p></div>
        <div className="grid md:grid-cols-3 gap-4">
          {[
            [tr("phase11.early.benefit.previews"), tr("phase11.early.futureParents.description")],
            [tr("phase11.early.benefit.shape"), tr("phase11.early.families.description")],
            [tr("phase11.early.benefit.circle"), tr("phase11.early.partners.description")],
          ].map(([title, description]) => (<div key={title} className="rounded-3xl bg-white/8 border border-white/15 p-6"><h3 className="text-white font-semibold mb-2">{title}</h3><p className="text-white/60 text-sm leading-relaxed">{description}</p></div>))}
        </div>
        </div>
      </div>
    </section>);
}
