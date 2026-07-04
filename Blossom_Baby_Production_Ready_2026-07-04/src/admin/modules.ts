import type { AdminModule } from './types';

export type AdminModuleDefinition = {
  id: AdminModule;
  dataSources: string[];
  primaryMetrics: string[];
};

export const adminModuleRegistry: AdminModuleDefinition[] = [
  { id: 'crm', dataSources: ['leads', 'lead_activities'], primaryMetrics: ['total leads', 'qualified leads', 'conversion rate'] },
  { id: 'analytics', dataSources: ['analytics_events'], primaryMetrics: ['users', 'sessions', 'engagement', 'conversions'] },
  { id: 'forms', dataSources: ['leads', 'analytics_events'], primaryMetrics: ['starts', 'submissions', 'completion rate'] },
  { id: 'newsletter', dataSources: ['newsletter_profiles', 'email_jobs'], primaryMetrics: ['subscribers', 'deliveries', 'clicks'] },
  { id: 'healthcare', dataSources: ['healthcare_profiles'], primaryMetrics: ['providers', 'clinics', 'partnership stage'] },
  { id: 'advertisers', dataSources: ['advertiser_profiles'], primaryMetrics: ['brands', 'pipeline value', 'meetings'] },
  { id: 'investors', dataSources: ['investor_profiles'], primaryMetrics: ['investors', 'meetings', 'relationship stage'] },
  { id: 'users', dataSources: ['leads'], primaryMetrics: ['profiles', 'countries', 'languages'] },
  { id: 'media', dataSources: ['analytics_events'], primaryMetrics: ['views', 'plays', 'completion'] },
  { id: 'seo', dataSources: ['analytics_events'], primaryMetrics: ['organic sessions', 'landing pages', 'conversions'] },
  { id: 'languages', dataSources: ['leads', 'analytics_events'], primaryMetrics: ['locale usage', 'locale conversion'] },
  { id: 'audit', dataSources: ['audit_logs'], primaryMetrics: ['changes', 'actors', 'security events'] },
  { id: 'leia', dataSources: ['leia_conversations', 'leia_analytics_events', 'leia_recommendations'], primaryMetrics: ['questions', 'conversations', 'satisfaction', 'recommendation use', 'safety interventions'] },
  { id: 'launch', dataSources: ['early_access_registrations', 'waitlist_entries', 'referral_conversions'], primaryMetrics: ['registrations', 'confirmed', 'queue', 'invitations'] },
  { id: 'growth', dataSources: ['growth_events', 'newsletter_subscriptions', 'social_growth'], primaryMetrics: ['acquisition', 'referrals', 'newsletter growth', 'social growth'] },
  { id: 'partnerships', dataSources: ['partnership_requests', 'meeting_requests'], primaryMetrics: ['healthcare', 'advertisers', 'investors', 'qualification'] },
  { id: 'monetization', dataSources: ['products', 'prices', 'advertising_campaigns'], primaryMetrics: ['products', 'campaigns', 'active offers'] },
  { id: 'payments', dataSources: ['payment_customers', 'payment_intents', 'subscriptions', 'invoices'], primaryMetrics: ['payments', 'subscriptions', 'failures', 'refunds'] },
  { id: 'revenue', dataSources: ['revenue_records'], primaryMetrics: ['gross revenue', 'net revenue', 'recurring revenue', 'revenue by country'] },
];
