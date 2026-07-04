import { readConsent, hasConsent } from '../compliance/ConsentManager';
import { calculateLeadScore } from './scoring';
import { createCRMRepository } from './repository';
import type { Lead, LeadActivity, LeadSubmission } from './types';
import { getVisitorContext } from './visitorContext';
import type { LeadProfile } from './profiles';

const repository = createCRMRepository();

function optionalString(value: unknown) {
  return typeof value === 'string' && value ? value : undefined;
}

function createSpecializedProfile(lead: Lead): LeadProfile | null {
  const attributes = lead.attributes;
  if (['early-access', 'parent', 'pregnant-woman'].includes(lead.leadType)) {
    return {
      kind: 'early-access',
      data: {
        leadId: lead.id,
        registrationDate: lead.submissionTime,
        country: lead.country,
        language: lead.language,
        device: lead.device,
        referral: lead.referralSource,
        marketingCampaign: lead.utm.campaign,
        newsletterStatus: 'not-subscribed',
        invitationStatus: 'not-invited',
        priorityLevel: attributes.priorityLevel === 'founding' ? 'founding' : 'standard',
      },
    };
  }
  if (['healthcare-professional', 'clinic', 'hospital'].includes(lead.leadType)) {
    return {
      kind: 'healthcare',
      data: {
        leadId: lead.id,
        organizationType:
          lead.leadType === 'clinic'
            ? 'clinic'
            : lead.leadType === 'hospital'
              ? 'hospital'
              : 'doctor',
        specialization: optionalString(attributes.specialization),
        country: lead.country,
        website: optionalString(attributes.website),
        contact: lead.email,
        status: 'new',
      },
    };
  }
  if (['advertiser', 'brand'].includes(lead.leadType)) {
    return {
      kind: 'advertiser',
      data: {
        leadId: lead.id,
        company: optionalString(attributes.company),
        industry: optionalString(attributes.industry),
        advertisingBudget: optionalString(attributes.advertisingBudget),
        country: lead.country,
        products: [],
        campaignInterest: optionalString(attributes.campaignInterest),
        meetingStatus: 'not-scheduled',
        contractStatus: 'none',
      },
    };
  }
  if (lead.leadType === 'investor') {
    return {
      kind: 'investor',
      data: {
        leadId: lead.id,
        investmentFund: optionalString(attributes.organization),
        country: lead.country,
        investmentSize: optionalString(attributes.investmentSize),
        meetingHistory: [],
        documents: [],
        interestLevel: 'unknown',
      },
    };
  }
  if (lead.leadType === 'newsletter-subscriber') {
    const subscriptions = Array.isArray(attributes.subscriptions)
      ? attributes.subscriptions.filter((value): value is string => typeof value === 'string')
      : [];
    return {
      kind: 'newsletter',
      data: {
        leadId: lead.id,
        subscriptions,
        preferredLanguage: lead.language,
        preferredTopics: [],
        emailVerification: 'pending',
        openRate: null,
        clickRate: null,
        unsubscribed: false,
      },
    };
  }
  return null;
}

export async function createLead(submission: LeadSubmission) {
  const visitor = getVisitorContext();
  const consent = readConsent(visitor.language);
  const lead: Lead = {
    id: crypto.randomUUID(),
    anonymousId: visitor.anonymousId,
    sessionId: visitor.sessionId,
    fullName: submission.fullName,
    email: submission.email,
    phone: submission.phone,
    country: submission.country ?? visitor.country,
    language: visitor.language,
    referralSource: visitor.referralSource,
    referralCode: visitor.referralCode,
    utm: visitor.utm,
    device: visitor.device,
    operatingSystem: visitor.operatingSystem,
    browser: visitor.browser,
    landingPage: visitor.landingPage,
    submissionTime: new Date().toISOString(),
    leadType: submission.leadType,
    leadScore: calculateLeadScore(submission),
    lifecycleStage: 'lead',
    pipelineStage: 'new',
    tags: submission.tags ?? [],
    sourceForm: submission.sourceForm,
    consent: {
      privacy: submission.consent?.privacy ?? hasConsent(consent, 'privacy'),
      marketing:
        submission.consent?.marketing ?? hasConsent(consent, 'marketing'),
      newsletter:
        submission.consent?.newsletter ?? hasConsent(consent, 'newsletter'),
    },
    attributes: submission.attributes ?? {},
  };
  const created = await repository.createLead(lead);
  const specializedProfile = createSpecializedProfile(created);
  if (specializedProfile) await repository.upsertProfile(specializedProfile);
  await repository.addActivity({
    id: crypto.randomUUID(),
    leadId: created.id,
    type: 'form-submitted',
    occurredAt: new Date().toISOString(),
    metadata: {
      sourceForm: submission.sourceForm,
      currentPage: visitor.currentPage,
    },
  });
  return created;
}

export async function addLeadActivity(
  leadId: string,
  type: LeadActivity['type'],
  metadata: Record<string, unknown> = {},
) {
  return repository.addActivity({
    id: crypto.randomUUID(),
    leadId,
    type,
    occurredAt: new Date().toISOString(),
    metadata,
  });
}
