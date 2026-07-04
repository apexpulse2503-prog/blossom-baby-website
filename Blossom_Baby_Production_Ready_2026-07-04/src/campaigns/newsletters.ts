export const newsletterTypes = [
  'general',
  'leia',
  'pregnancy',
  'baby',
  'healthcare',
  'investor',
  'advertiser',
] as const;

export type NewsletterType = (typeof newsletterTypes)[number];

export type NewsletterSegment = {
  id: string;
  name: string;
  newsletter: NewsletterType;
  rules: Array<{
    field: 'country' | 'language' | 'lead-type' | 'journey-stage' | 'engagement' | 'consent';
    operator: 'equals' | 'contains' | 'in' | 'greater-than' | 'less-than';
    value: unknown;
  }>;
};

export type NewsletterCampaign = {
  id: string;
  newsletter: NewsletterType;
  segmentId: string;
  locale: string;
  subject: string;
  templateKey: string;
  status: 'draft' | 'review' | 'scheduled' | 'sending' | 'sent' | 'paused' | 'cancelled';
  scheduledAt?: string;
  createdBy: string;
  createdAt: string;
};

export interface NewsletterPlatform {
  subscribe(input: { email: string; newsletter: NewsletterType; locale: string; consentVersion: string }): Promise<void>;
  unsubscribe(subscriptionId: string): Promise<void>;
  createSegment(segment: NewsletterSegment): Promise<void>;
  schedule(campaign: NewsletterCampaign): Promise<void>;
}
