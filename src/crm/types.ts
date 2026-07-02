export const leadTypes = [
  'early-access',
  'parent',
  'pregnant-woman',
  'healthcare-professional',
  'clinic',
  'hospital',
  'advertiser',
  'brand',
  'investor',
  'media',
  'partner',
  'job-applicant',
  'newsletter-subscriber',
  'future-premium-user',
] as const;

export type LeadType = (typeof leadTypes)[number];

export const pipelineStages = [
  'new',
  'verified',
  'contacted',
  'qualified',
  'negotiation',
  'approved',
  'rejected',
  'waiting',
  'converted',
  'archived',
] as const;

export type PipelineStage = (typeof pipelineStages)[number];

export type LifecycleStage =
  | 'subscriber'
  | 'lead'
  | 'marketing-qualified'
  | 'sales-qualified'
  | 'opportunity'
  | 'customer'
  | 'evangelist'
  | 'other';

export type UTMParameters = {
  source?: string;
  medium?: string;
  campaign?: string;
  content?: string;
  term?: string;
};

export type VisitorContext = {
  anonymousId: string;
  sessionId: string;
  country?: string;
  language: string;
  referralSource: string;
  referralCode?: string;
  utm: UTMParameters;
  device: string;
  operatingSystem: string;
  browser: string;
  landingPage: string;
  currentPage: string;
};

export type Lead = {
  id: string;
  anonymousId: string;
  sessionId: string;
  fullName?: string;
  email?: string;
  phone?: string;
  country?: string;
  language: string;
  referralSource: string;
  referralCode?: string;
  utm: UTMParameters;
  device: string;
  operatingSystem: string;
  browser: string;
  landingPage: string;
  submissionTime: string;
  leadType: LeadType;
  leadScore: number;
  lifecycleStage: LifecycleStage;
  pipelineStage: PipelineStage;
  tags: string[];
  sourceForm: string;
  consent: {
    privacy: boolean;
    marketing: boolean;
    newsletter: boolean;
  };
  attributes: Record<string, unknown>;
};

export type LeadActivityType =
  | 'form-submitted'
  | 'email-sent'
  | 'newsletter-joined'
  | 'page-visited'
  | 'download'
  | 'video-viewed'
  | 'meeting'
  | 'status-changed'
  | 'note';

export type LeadActivity = {
  id: string;
  leadId: string;
  type: LeadActivityType;
  occurredAt: string;
  metadata: Record<string, unknown>;
};

export type LeadSubmission = Partial<
  Pick<Lead, 'fullName' | 'email' | 'phone' | 'country'>
> & {
  leadType: LeadType;
  sourceForm: string;
  tags?: string[];
  attributes?: Record<string, unknown>;
  consent?: Partial<Lead['consent']>;
};

export type ProductionLeadStatus =
  | 'new'
  | 'qualified'
  | 'contacted'
  | 'negotiation'
  | 'accepted'
  | 'rejected';

export type ProductionLeadKind =
  | 'family'
  | 'advertiser'
  | 'healthcare'
  | 'partner'
  | 'investor';

export interface LeadStorage {
  create(input: Lead): Promise<Lead>;
  findById(id: string): Promise<Lead | null>;
  updateStatus(id: string, status: ProductionLeadStatus): Promise<void>;
}

export interface CRMWebhookEvent {
  id: string;
  type: 'lead.created' | 'lead.updated' | 'lead.status.changed';
  occurredAt: string;
  leadId: string;
  payload: Record<string, unknown>;
  signature?: string;
}

export interface CRMWebhookReceiver {
  receive(event: CRMWebhookEvent): Promise<void>;
}

export interface LeadEmailNotification {
  leadId: string;
  template: string;
  locale: string;
  recipient: string;
  idempotencyKey: string;
}

export interface CRMAdminManagement {
  list(filters?: { type?: ProductionLeadKind; status?: ProductionLeadStatus }): Promise<Lead[]>;
  assign(leadId: string, ownerId: string): Promise<void>;
  updateStatus(leadId: string, status: ProductionLeadStatus): Promise<void>;
}

export interface CRMAuditLogEntry {
  id: string;
  actorId: string;
  action: string;
  entityType: 'lead' | 'activity' | 'profile';
  entityId: string;
  occurredAt: string;
  metadata: Record<string, unknown>;
}
