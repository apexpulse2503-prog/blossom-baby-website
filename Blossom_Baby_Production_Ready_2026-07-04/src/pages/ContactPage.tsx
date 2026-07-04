import { tr } from '../localization/runtime';
import { Building2, Megaphone, MessageCircle, Newspaper, TrendingUp } from 'lucide-react';
import { useSearchParams } from 'react-router-dom';
import PageHero from '../components/page/PageHero';
import PageSection from '../components/page/PageSection';
import FollowLeiaBar from '../components/leia/FollowLeiaBar';
import { leadService } from '../leads/LeadService';
import type { LeadType } from '../crm/types';
import type { AnalyticsEventName } from '../analytics/types';
import { useFormTracking } from '../analytics/useFormTracking';
import { useState } from 'react';
import { getVisitorContext } from '../crm/visitorContext';
import { getRuntimeLocale } from '../localization/runtime';
const contactTopics = [
    { value: 'general', label: tr("content.general.support.eb21ce00a5") },
    { value: 'privacy', label: tr("forms.topics.privacy") },
    { value: 'healthcare', label: tr("content.healthcare.partnerships.b27b70e779") },
    { value: 'advertising', label: tr("content.advertising.38b5b5f67e") },
    { value: 'investors', label: tr("content.investors.266fbfab38") },
    { value: 'partners', label: tr("content.partnership.de47636075") },
    { value: 'press', label: tr("content.press.media.613ea387f4") }
];
export default function ContactPage() {
    const [searchParams] = useSearchParams();
    const requestedTopic = searchParams.get('topic') ?? 'general';
    const selectedTopic = contactTopics.some(({ value }) => value === requestedTopic) ? requestedTopic : 'general';
    const [submitted, setSubmitted] = useState(false);
    const [submittedTopic, setSubmittedTopic] = useState('general');
    const [loading, setLoading] = useState(false);
    const [submitError, setSubmitError] = useState(false);
    const formTracking = useFormTracking('contact');
    const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
      event.preventDefault();
      const formElement = event.currentTarget;
      setLoading(true);
      setSubmitError(false);
      const data = new FormData(event.currentTarget);
      const topic = String(data.get('topic') ?? 'general');
      const leadTypes: Record<string, LeadType> = {
        healthcare: 'healthcare-professional',
        advertising: 'advertiser',
        investors: 'investor',
        partners: 'partner',
        press: 'media',
      };
      const leadType = leadTypes[topic] ?? 'parent';
      const submitEvents: Record<string, AnalyticsEventName> = {
        healthcare: 'healthcare_submit',
        advertising: 'advertiser_submit',
        investors: 'investor_submit',
        partners: 'partner_submit',
      };
      const context = getVisitorContext();
      try {
        const result = await leadService.submitLead({
          fullName: String(data.get('name') ?? ''),
          email: String(data.get('email') ?? ''),
          leadType,
          sourceForm: 'contact',
          tags: ['contact', topic],
          country: String(data.get('country') ?? '') || undefined,
          consent: { privacy: data.get('consent') === 'on', marketing: false, newsletter: false },
          attributes: {
            topic,
            message: String(data.get('message') ?? ''),
            formId: 'contact',
            source: 'contact-page',
            locale: getRuntimeLocale(),
            submittedAt: new Date().toISOString(),
            page: context.currentPage,
            utm_source: context.utm.source,
            utm_medium: context.utm.medium,
            utm_campaign: context.utm.campaign,
            crmStatus: 'new',
          },
        });
        if (result.status === 'error') throw new Error(result.code);
        formTracking.submitted(leadType, submitEvents[topic]);
        setSubmittedTopic(topic);
        setSubmitted(true);
        formElement.reset();
      } catch {
        setSubmitError(true);
      } finally {
        setLoading(false);
      }
    };
    return (<>
      <PageHero eyebrow={tr("content.contact.b37456c453")} title={tr("content.connect.with.the.a2b0ca30e8")} highlight={tr("content.right.team.cbacd98d4a")} description={tr("content.dedicated.contact.paths.for.families.healt.763b5664ed")} icon={MessageCircle} primaryAction={{ label: tr("content.send.an.inquiry.6378e9dc42"), to: "/contact#contact-form" }} secondaryAction={{ label: tr("content.join.early.access.ca500d1f8a"), to: "/#early-access" }}/>
      <FollowLeiaBar />
      <PageSection id="general" eyebrow={tr("content.general.contact.51d88fed9a")} title={tr("content.general.support.eb21ce00a5")} description={tr("content.a.destination.for.general.blossom.baby.que.ed1fdfc507")} items={[{ title: tr("content.general.support.eb21ce00a5"), description: tr("phase20.family.beforeLaunch"), icon: MessageCircle }]}/>
      <PageSection id="healthcare" eyebrow={tr("content.healthcare.contact.f3b0b68651")} title={tr("content.healthcare.partnerships.b27b70e779")} description={tr("content.a.dedicated.destination.for.clinics.provid.763d9ee04b")} items={[{ title: tr("content.healthcare.team.5ad01ea311"), description: tr("phase11.healthcare.onboarding.description"), icon: Building2 }]} tone="soft"/>
      <PageSection id="advertising" eyebrow={tr("content.advertising.contact.2db19c3501")} title={tr("content.advertising.38b5b5f67e")} description={tr("content.a.dedicated.destination.for.campaigns.medi.ce43626702")} items={[{ title: tr("content.advertising.team.a4bbffc06e"), description: tr("phase19.early.advertiserDescription"), icon: Megaphone }]}/>
      <PageSection id="investors" eyebrow={tr("content.investor.contact.b44f7398f9")} title={tr("content.investors.266fbfab38")} description={tr("content.a.dedicated.destination.for.qualified.inve.2059ccf4e9")} items={[{ title: tr("content.investor.relations.3a49ad474d"), description: tr("content.qualified.investors.can.use.the.dedicated..607c95dcf8"), icon: TrendingUp }]} tone="soft"/>
      <PageSection id="partners" eyebrow={tr("content.partnership.de47636075")} title={tr("content.partner.with.us.8f31ef6984")} description={tr("content.clear.campaign.content.and.strategic.partn.abc9fefde7")} items={[{ title: tr("content.partnership.paths.ad024a8d1a"), description: tr("phase20.partnerships.description"), icon: Building2 }]}/>
      <PageSection id="press" eyebrow={tr("content.press.contact.c7f1fb0dfa")} title={tr("content.press.media.613ea387f4")} description={tr("content.a.dedicated.destination.for.media.speaking.dce573d58e")} items={[{ title: tr("content.press.team.287b08da35"), description: tr("content.a.dedicated.destination.for.media.speaking.dce573d58e"), icon: Newspaper }]}/>

      <section id="contact-form" className="section-padding bg-bg">
        <div className="max-w-3xl mx-auto">
          <div className="card-base p-8 sm:p-10 shadow-float">
            <div className="text-center mb-8">
              <div className="section-tag mx-auto mb-5">{tr("content.contact.form.62ef49520c")}</div>
              <h2 className="font-serif text-3xl sm:text-4xl font-bold text-text-primary mb-3">{tr("content.send.an.inquiry.6378e9dc42")}</h2>
              <p className="text-text-secondary">{tr("content.dedicated.contact.paths.for.families.healt.763b5664ed")}</p>
            </div>
            <form onSubmit={handleSubmit} onFocusCapture={formTracking.onFocusCapture} className="space-y-4">
              <div className="grid sm:grid-cols-2 gap-4">
                <label className="text-sm font-semibold text-text-primary">{tr("content.name.709a23220f")}<input name="name" type="text" required maxLength={120} autoComplete="name" className="mt-2 w-full px-4 py-3 rounded-xl border border-text-primary/10 bg-bg focus:outline-none focus:border-primary"/>
                </label>
                <label className="text-sm font-semibold text-text-primary">{tr("content.email.84add5b295")}<input name="email" type="email" required maxLength={254} autoComplete="email" className="mt-2 w-full px-4 py-3 rounded-xl border border-text-primary/10 bg-bg focus:outline-none focus:border-primary"/>
                </label>
              </div>
              <label className="block text-sm font-semibold text-text-primary">{tr("content.contact.area.319561869e")}<select name="topic" defaultValue={selectedTopic} className="mt-2 w-full px-4 py-3 rounded-xl border border-text-primary/10 bg-bg focus:outline-none focus:border-primary">
                  {contactTopics.map(({ value, label }) => <option key={value} value={value}>{label}</option>)}
                </select>
              </label>
              <label className="block text-sm font-semibold text-text-primary">{tr("content.your.country.e5b8dc95f3")}<input name="country" type="text" maxLength={80} autoComplete="country-name" className="mt-2 w-full px-4 py-3 rounded-xl border border-text-primary/10 bg-bg focus:outline-none focus:border-primary"/></label>
              <label className="block text-sm font-semibold text-text-primary">{tr("content.message.68f4145fee")}<textarea name="message" rows={6} required maxLength={5000} className="mt-2 w-full px-4 py-3 rounded-xl border border-text-primary/10 bg-bg focus:outline-none focus:border-primary resize-y"/>
              </label>
              <label className="flex items-start gap-3 text-xs text-text-secondary"><input name="consent" type="checkbox" required className="mt-0.5 accent-primary"/><span>{tr("legal.privacy.description")}</span></label>
              <button type="submit" disabled={loading} aria-busy={loading} className="btn-primary w-full justify-center disabled:opacity-70">{loading ? tr('forms.submitting') : tr("content.submit.inquiry.c0f30ed6d5")}</button>
              <p className="text-text-muted text-xs text-center">{tr("content.submission.delivery.will.be.connected.in.a.89ab542e7d")}</p>
              {submitted && <div role="status" className="rounded-2xl bg-primary/8 border border-primary/15 p-5 text-center"><h3 className="font-serif text-xl font-bold text-text-primary mb-2">{tr(submittedTopic === 'advertising' ? "phaseX.email.advertiser" : submittedTopic === 'investors' ? "phaseX.email.investor" : submittedTopic === 'partners' || submittedTopic === 'healthcare' ? "phaseX.email.partner" : "phaseX.email.family")}</h3><p className="text-primary text-sm mb-2">{tr('forms.success')}</p><p className="text-text-secondary text-xs">{tr("phaseX.email.next")}</p></div>}
              {submitError && <p role="alert" className="text-primary text-sm text-center">{tr('forms.error')}</p>}
            </form>
          </div>
        </div>
      </section>
    </>);
}
