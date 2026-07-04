import type { LeadType, PipelineStage } from '../crm/types';

export type EmailAutomationTrigger =
  | 'lead-created'
  | 'email-verified'
  | 'pipeline-stage-changed'
  | 'newsletter-subscribed'
  | 'meeting-requested';

export type EmailTemplate =
  | 'welcome'
  | 'family-welcome'
  | 'early-access-confirmation'
  | 'family-follow-up'
  | 'healthcare-partnership'
  | 'healthcare-confirmation'
  | 'advertiser-media-kit'
  | 'advertiser-application-received'
  | 'advertiser-next-steps'
  | 'investor-relations'
  | 'investor-deck-request'
  | 'investor-follow-up'
  | 'newsletter-welcome'
  | 'internal-lead-alert';

export type EmailTemplateDefinition = {
  id: EmailTemplate;
  subjectKey: string;
  bodyKey: string;
  transactional: boolean;
};

export const emailTemplateDefinitions: EmailTemplateDefinition[] = [
  { id: 'family-welcome', subjectKey: 'phaseX.email.family', bodyKey: 'phase20.family.welcome', transactional: true },
  { id: 'early-access-confirmation', subjectKey: 'phase20.family.beforeLaunch', bodyKey: 'phase20.family.leiaGuide', transactional: true },
  { id: 'family-follow-up', subjectKey: 'phase20.family.stayUpdated', bodyKey: 'phaseX.email.next', transactional: false },
  { id: 'advertiser-media-kit', subjectKey: 'phase11.cta.requestMediaKit', bodyKey: 'phase19.early.advertiserNext', transactional: true },
  { id: 'advertiser-application-received', subjectKey: 'phaseX.email.advertiser', bodyKey: 'phase20.advertiser.applicationReceived', transactional: true },
  { id: 'advertiser-next-steps', subjectKey: 'phase20.advertiser.prelaunchReview', bodyKey: 'phase20.advertiser.teamContact', transactional: false },
  { id: 'investor-deck-request', subjectKey: 'phase11.cta.requestInvestorMaterials', bodyKey: 'phase11.investors.next.description', transactional: true },
  { id: 'investor-relations', subjectKey: 'phaseX.email.investor', bodyKey: 'phaseX.email.next', transactional: true },
  { id: 'investor-follow-up', subjectKey: 'phase11.cta.contactInvestorRelations', bodyKey: 'phase11.investors.next.description', transactional: false },
  { id: 'healthcare-confirmation', subjectKey: 'phaseX.email.partner', bodyKey: 'phase11.healthcare.onboarding.description', transactional: true },
  { id: 'healthcare-partnership', subjectKey: 'phase11.cta.contactHealthcareTeam', bodyKey: 'phaseX.email.next', transactional: true },
  { id: 'welcome', subjectKey: 'phase20.family.welcome', bodyKey: 'phaseX.email.next', transactional: true },
  { id: 'newsletter-welcome', subjectKey: 'newsletter.heading', bodyKey: 'newsletter.prepared', transactional: true },
  { id: 'internal-lead-alert', subjectKey: 'phaseX.crm.overview', bodyKey: 'phaseX.crm.waiting', transactional: true },
];

export type EmailAutomationRule = {
  id: string;
  trigger: EmailAutomationTrigger;
  leadTypes?: LeadType[];
  pipelineStages?: PipelineStage[];
  templates: EmailTemplate[];
  delayMinutes: number;
  requiresMarketingConsent: boolean;
};

export const emailAutomationRules: EmailAutomationRule[] = [
  { id: 'welcome-lead', trigger: 'lead-created', templates: ['welcome', 'internal-lead-alert'], delayMinutes: 0, requiresMarketingConsent: false },
  { id: 'early-access', trigger: 'lead-created', leadTypes: ['early-access', 'parent', 'pregnant-woman'], templates: ['family-welcome', 'early-access-confirmation'], delayMinutes: 0, requiresMarketingConsent: false },
  { id: 'family-follow-up', trigger: 'email-verified', leadTypes: ['early-access', 'parent', 'pregnant-woman'], templates: ['family-follow-up'], delayMinutes: 1440, requiresMarketingConsent: true },
  { id: 'healthcare', trigger: 'lead-created', leadTypes: ['healthcare-professional', 'clinic', 'hospital'], templates: ['healthcare-confirmation', 'healthcare-partnership'], delayMinutes: 0, requiresMarketingConsent: false },
  { id: 'advertiser', trigger: 'lead-created', leadTypes: ['advertiser', 'brand'], templates: ['advertiser-application-received', 'advertiser-media-kit'], delayMinutes: 0, requiresMarketingConsent: false },
  { id: 'advertiser-follow-up', trigger: 'pipeline-stage-changed', leadTypes: ['advertiser', 'brand'], pipelineStages: ['qualified'], templates: ['advertiser-next-steps'], delayMinutes: 0, requiresMarketingConsent: false },
  { id: 'investor', trigger: 'lead-created', leadTypes: ['investor'], templates: ['investor-relations', 'investor-deck-request'], delayMinutes: 0, requiresMarketingConsent: false },
  { id: 'investor-follow-up', trigger: 'pipeline-stage-changed', leadTypes: ['investor'], pipelineStages: ['contacted'], templates: ['investor-follow-up'], delayMinutes: 1440, requiresMarketingConsent: false },
  { id: 'newsletter', trigger: 'newsletter-subscribed', leadTypes: ['newsletter-subscriber'], templates: ['newsletter-welcome'], delayMinutes: 0, requiresMarketingConsent: true },
];
