export type IntegrationProvider =
  | 'hubspot'
  | 'salesforce'
  | 'mailchimp'
  | 'brevo'
  | 'google-sheets'
  | 'notion'
  | 'zapier'
  | 'make'
  | 'stripe'
  | 'paypal'
  | 'apple-pay'
  | 'google-pay';

export type IntegrationCapability =
  | 'push-leads'
  | 'sync-contacts'
  | 'sync-pipeline'
  | 'send-email'
  | 'append-row'
  | 'webhook'
  | 'payment-processing'
  | 'subscription-billing'
  | 'invoice-sync';

export type IntegrationConfig = {
  provider: IntegrationProvider;
  enabled: boolean;
  capabilities: IntegrationCapability[];
  secretReference: string;
};

export interface BusinessIntegrationAdapter {
  provider: IntegrationProvider;
  verify(): Promise<boolean>;
  syncLead(leadId: string): Promise<void>;
  syncActivity?(activityId: string): Promise<void>;
}
