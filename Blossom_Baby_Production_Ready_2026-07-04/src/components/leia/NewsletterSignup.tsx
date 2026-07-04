import { useState } from 'react';
import { Send } from 'lucide-react';
import { newsletters, type NewsletterId } from '../../newsletter/config';
import { tr } from '../../localization/runtime';
import { trackMediaEvent } from '../../media/analytics';
import { addLeadActivity, createLead } from '../../crm/service';
import { useFormTracking } from '../../analytics/useFormTracking';

type NewsletterSignupProps = {
  defaultNewsletter?: NewsletterId;
  variant?: 'light' | 'dark';
  compact?: boolean;
};

export default function NewsletterSignup({
  defaultNewsletter = 'general',
  variant = 'light',
  compact = false,
}: NewsletterSignupProps) {
  const [newsletter, setNewsletter] = useState<NewsletterId>(defaultNewsletter);
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [submitError, setSubmitError] = useState(false);
  const dark = variant === 'dark';
  const formTracking = useFormTracking(`newsletter-${defaultNewsletter}`);

  return (
    <form
      onFocusCapture={formTracking.onFocusCapture}
      onSubmit={async (event) => {
        event.preventDefault();
        const data = new FormData(event.currentTarget);
        setLoading(true);
        setSubmitError(false);
        try {
          const lead = await createLead({
            email: String(data.get('email') ?? ''),
            leadType: 'newsletter-subscriber',
            sourceForm: `newsletter-${newsletter}`,
            tags: ['newsletter', newsletter],
            consent: { newsletter: true },
            attributes: {
              subscriptions: [newsletter],
              emailVerification: 'pending',
              unsubscribed: false,
            },
          });
          await addLeadActivity(lead.id, 'newsletter-joined', { newsletter });
          formTracking.submitted('newsletter-subscriber');
          trackMediaEvent({ name: 'newsletter_subscription', newsletter });
          setSubmitted(true);
        } catch {
          setSubmitError(true);
        } finally {
          setLoading(false);
        }
      }}
      className={compact ? 'space-y-2' : 'card-base p-7'}
    >
      {!compact && (
        <>
          <h3 className="font-serif text-2xl font-bold text-text-primary mb-2">
            {tr('newsletter.heading')}
          </h3>
          <p className="text-text-secondary mb-5">{tr('newsletter.description')}</p>
        </>
      )}
      {submitted ? (
        <p className={dark ? 'text-white/70 text-sm' : 'text-text-secondary text-sm'}>
          {tr('newsletter.prepared')}
        </p>
      ) : (
        <>
          <select
            value={newsletter}
            onChange={(event) => setNewsletter(event.target.value as NewsletterId)}
            aria-label={tr('newsletter.select')}
            className={`w-full px-4 py-2.5 rounded-xl text-sm focus:outline-none focus:border-primary ${
              dark
                ? 'bg-white/5 border border-white/10 text-white'
                : 'bg-bg border border-text-primary/10 text-text-primary'
            }`}
          >
            {newsletters.map(({ id, label }) => (
              <option key={id} value={id} className="text-text-primary">
                {label}
              </option>
            ))}
          </select>
          <div className="flex gap-2">
            <input
              type="email"
              name="email"
              required
              aria-label={tr('content.email.84add5b295')}
              placeholder={tr('content.your.email.com.2894efbef0')}
              className={`min-w-0 flex-1 px-4 py-2.5 rounded-xl text-sm focus:outline-none focus:border-primary ${
                dark
                  ? 'bg-white/5 border border-white/10 text-white placeholder-white/30'
                  : 'bg-bg border border-text-primary/10 text-text-primary'
              }`}
            />
            <button
              type="submit"
              disabled={loading}
              className="px-4 py-2.5 bg-primary text-white rounded-xl text-sm font-semibold whitespace-nowrap"
              aria-label={tr('newsletter.subscribe')}
            >
              <Send size={15} />
            </button>
          </div>
          {loading && <p role="status" className={dark ? 'text-white/70 text-sm' : 'text-text-secondary text-sm'}>{tr('forms.submitting')}</p>}
          {submitError && <p role="alert" className="text-primary text-sm">{tr('forms.error')}</p>}
        </>
      )}
    </form>
  );
}
