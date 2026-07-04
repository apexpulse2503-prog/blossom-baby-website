export type GrowthEventName =
  | 'early_access_registered'
  | 'early_access_confirmed'
  | 'referral_link_created'
  | 'referral_clicked'
  | 'referral_converted'
  | 'newsletter_subscribed'
  | 'community_invitation_sent'
  | 'content_saved'
  | 'content_bookmarked'
  | 'partner_registered'
  | 'media_kit_requested'
  | 'meeting_requested'
  | 'checkout_started'
  | 'subscription_started'
  | 'revenue_recorded'
  | 'social_visit';

export type GrowthEvent = {
  id: string;
  name: GrowthEventName;
  anonymousId?: string;
  userId?: string;
  leadId?: string;
  country?: string;
  language?: string;
  source?: string;
  campaign?: string;
  properties: Record<string, unknown>;
  occurredAt: string;
};
