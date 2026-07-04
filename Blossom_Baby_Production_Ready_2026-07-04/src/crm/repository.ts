import type { Lead, LeadActivity } from './types';
import type { LeadProfile } from './profiles';
import { productionConfig } from '../config/production.config';

export interface CRMRepository {
  createLead(lead: Lead): Promise<Lead>;
  addActivity(activity: LeadActivity): Promise<void>;
  upsertProfile(profile: LeadProfile): Promise<void>;
}

const volatileLeads: Lead[] = [];
const volatileActivities: LeadActivity[] = [];
const volatileProfiles: LeadProfile[] = [];

export const volatileCRMRepository: CRMRepository = {
  async createLead(lead) {
    volatileLeads.push(lead);
    return lead;
  },
  async addActivity(activity) {
    volatileActivities.push(activity);
  },
  async upsertProfile(profile) {
    volatileProfiles.push(profile);
  },
};

export class HttpCRMRepository implements CRMRepository {
  constructor(private readonly endpoint: string) {}

  async createLead(lead: Lead) {
    const formPath =
      lead.sourceForm.startsWith('newsletter-')
        ? 'newsletter'
        : lead.sourceForm === 'advertiser-media-kit'
          ? 'advertiser'
          : lead.sourceForm === 'early-access'
            ? 'early-access'
            : lead.sourceForm === 'ask-leia'
              ? 'ask-leia'
              : 'contact';
    const response = await fetch(`${this.endpoint}/forms/${formPath}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        fullName: lead.fullName,
        email: lead.email,
        phone: lead.phone,
        country: lead.country,
        language: lead.language,
        leadType: lead.leadType,
        sourceForm: lead.sourceForm,
        tags: lead.tags,
        attributes: lead.attributes,
        consent: lead.consent,
        utm: lead.utm,
        landingPage: lead.landingPage,
        sourcePage: lead.landingPage,
        referralSource: lead.referralSource,
        anonymousId: lead.anonymousId,
        sessionId: lead.sessionId,
        deviceType: lead.device,
        operatingSystem: lead.operatingSystem,
        browser: lead.browser,
        company:
          typeof lead.attributes.company === 'string'
            ? lead.attributes.company
            : typeof lead.attributes.organization === 'string'
              ? lead.attributes.organization
              : undefined,
        role:
          typeof lead.attributes.role === 'string'
            ? lead.attributes.role
            : undefined,
        message:
          typeof lead.attributes.message === 'string'
            ? lead.attributes.message
            : typeof lead.attributes.question === 'string'
              ? lead.attributes.question
              : undefined,
      }),
      keepalive: true,
    });
    if (!response.ok) throw new Error('Lead creation failed');
    const payload = (await response.json()) as {
      data?: { lead?: { id: string } };
    };
    return { ...lead, id: payload.data?.lead?.id ?? lead.id };
  }

  async addActivity(activity: LeadActivity) {
    void activity;
  }

  async upsertProfile(profile: LeadProfile) {
    void profile;
  }
}

export function createCRMRepository(): CRMRepository {
  const configured =
    productionConfig.featureFlags.productionForms
      ? productionConfig.api.crm || productionConfig.api.origin
      : '';
  if (!configured) return volatileCRMRepository;
  const base = configured.replace(/\/$/, '');
  const endpoint = /\/api\/v1$/.test(base) ? base : `${base}/api/v1`;
  return new HttpCRMRepository(endpoint);
}
