import { Brain, History, MessageCircle, Mic, Send, Video } from 'lucide-react';
import { useState } from 'react';
import PageHero from '../components/page/PageHero';
import PageSection from '../components/page/PageSection';
import { trackMediaEvent } from '../media/analytics';
import { tr } from '../localization/runtime';
import { createLead } from '../crm/service';
import { useFormTracking } from '../analytics/useFormTracking';
import { createLeiaConversationClient } from '../leia/conversation/client';
import { trackEvent } from '../analytics/queue';
import PageCTA from '../components/page/PageCTA';

type AskMode = 'text' | 'voice' | 'video';
const leiaClient = createLeiaConversationClient();

export default function AskLeiaPage() {
  const [mode, setMode] = useState<AskMode>('text');
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [submitError, setSubmitError] = useState(false);
  const formTracking = useFormTracking('ask-leia');

  return (
    <>
      <PageHero eyebrow={tr('media.ask.eyebrow')} title={tr('media.ask.title')} highlight="" description={tr('media.ask.description')} icon={Brain} primaryAction={{ label: tr('content.join.early.access.ca500d1f8a'), to: '/#early-access' }} secondaryAction={{ label: tr('media.about.title'), to: '/about-leia' }} />
      <PageSection
        id="question-examples"
        eyebrow={tr('phase4.ask.examplesEyebrow')}
        title={tr('phase4.ask.examplesTitle')}
        description={tr('phase4.ask.examplesDescription')}
        items={[
          { title: tr('phase4.ask.examplePregnancy'), description: tr('phase4.ask.examplePregnancyDescription'), icon: MessageCircle },
          { title: tr('phase4.ask.exampleBaby'), description: tr('phase4.ask.exampleBabyDescription'), icon: MessageCircle },
          { title: tr('phase4.ask.exampleFamily'), description: tr('phase4.ask.exampleFamilyDescription'), icon: MessageCircle },
        ]}
      />
      <section className="section-padding bg-white">
        <div className="max-w-4xl mx-auto">
          <div className="card-base p-7 sm:p-10">
            <div className="flex flex-wrap gap-2 mb-6">
              {([
                ['text', MessageCircle, tr('media.ask.text')],
                ['voice', Mic, tr('media.ask.voice')],
                ['video', Video, tr('media.ask.video')],
              ] as const).map(([value, Icon, label]) => (
                <button
                  key={value}
                  type="button"
                  onClick={() => setMode(value)}
                  className={`px-4 py-2 rounded-full text-sm font-semibold flex items-center gap-2 ${
                    mode === value
                      ? 'bg-primary text-white'
                      : 'bg-primary/5 text-text-secondary'
                  }`}
                >
                  <Icon size={15} />
                  {label}
                </button>
              ))}
            </div>
            <form
              onFocusCapture={formTracking.onFocusCapture}
              onSubmit={async (event) => {
                event.preventDefault();
                const data = new FormData(event.currentTarget);
                const question = String(data.get('question') ?? '');
                setLoading(true);
                setSubmitError(false);
                try {
                  let deliveryStatus = leiaClient ? 'failed' : 'not-configured';
                  if (leiaClient) {
                    try {
                      await leiaClient.send({ message: question, mode });
                      deliveryStatus = 'accepted';
                    } catch {
                      deliveryStatus = 'failed';
                    }
                  }
                  await createLead({
                    leadType: 'future-premium-user',
                    sourceForm: 'ask-leia',
                    tags: ['ask-leia', mode],
                    attributes: {
                      mode,
                      questionLength: question.length,
                      deliveryStatus,
                    },
                  });
                  formTracking.submitted('future-premium-user');
                  trackEvent('leia_question_asked', { mode, deliveryStatus });
                  trackMediaEvent({ name: 'ask_leia_submit', mode });
                  setSubmitted(true);
                } catch {
                  setSubmitError(true);
                } finally {
                  setLoading(false);
                }
              }}
            >
              <label className="block text-sm font-semibold text-text-primary mb-2">
                {tr('media.ask.question')}
              </label>
              <textarea
                name="question"
                rows={6}
                required
                placeholder={tr('media.ask.placeholder')}
                className="w-full px-4 py-3 rounded-xl border border-text-primary/10 bg-bg focus:outline-none focus:border-primary resize-y"
              />
              <button type="submit" disabled={loading} className="btn-primary mt-4 disabled:opacity-70">
                <Send size={16} />
                {loading ? tr('forms.submitting') : tr('media.ask.submit')}
              </button>
              {submitted && (
                <p className="text-text-secondary text-sm mt-4">
                  {tr('media.ask.prepared')}
                </p>
              )}
              {submitError && <p role="alert" className="text-primary text-sm mt-4">{tr('forms.error')}</p>}
            </form>
          </div>
        </div>
      </section>
      <PageSection
        id="leia-safety"
        eyebrow={tr('phase4.ask.safetyEyebrow')}
        title={tr('phase4.ask.safetyTitle')}
        description={tr('phase4.ask.safetyDescription')}
        items={[
          { title: tr('phase4.ask.safetyEducation'), description: tr('phase4.ask.safetyEducationDescription'), icon: Brain },
          { title: tr('phase4.ask.safetyProfessional'), description: tr('phase4.ask.safetyProfessionalDescription'), icon: MessageCircle },
          { title: tr('phase4.ask.safetyEmergency'), description: tr('phase4.ask.safetyEmergencyDescription'), icon: History },
        ]}
        tone="soft"
      />
      <PageSection
        id="conversation-history"
        eyebrow={tr('media.ask.history')}
        title={tr('media.ask.history')}
        description={tr('media.ask.historyDescription')}
        items={[
          { title: tr('media.ask.futureChat'), description: tr('media.ask.futureChatDescription'), icon: MessageCircle },
          { title: tr('media.ask.futureVoice'), description: tr('media.ask.futureVoiceDescription'), icon: Mic },
          { title: tr('media.ask.futureVideo'), description: tr('media.ask.futureVideoDescription'), icon: Video },
          { title: tr('media.ask.history'), description: tr('media.ask.historyDescription'), icon: History },
        ]}
        tone="soft"
      />
      <PageCTA id="ask-leia-early-access" title={tr('phase4.ask.ctaTitle')} description={tr('phase4.ask.ctaDescription')} label={tr('content.join.early.access.ca500d1f8a')} to="/#early-access" />
    </>
  );
}
