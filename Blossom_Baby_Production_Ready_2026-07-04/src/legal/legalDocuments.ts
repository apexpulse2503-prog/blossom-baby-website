import { tr } from '../localization/runtime';

export type LegalSection = {
  heading: string;
  paragraphs: string[];
};

export type LegalContact = {
  label: string;
  description: string;
  to: string;
};

export type LegalDocument = {
  slug: string;
  title: string;
  description: string;
  seoTitle: string;
  seoDescription: string;
  updatedLabel: string;
  updatedDate: string;
  sections: LegalSection[];
  contacts: LegalContact[];
};

type LegalDocumentKey =
  | 'privacy'
  | 'terms'
  | 'cookies'
  | 'gdpr'
  | 'healthcare-disclaimer'
  | 'advertising-policy';

const section = (document: string, id: string): LegalSection => ({
  heading: tr(`legal.${document}.sections.${id}.heading`),
  paragraphs: [
    tr(`legal.${document}.sections.${id}.body`),
    ...(tr(`legal.${document}.sections.${id}.detail`) ===
    `legal.${document}.sections.${id}.detail`
      ? []
      : [tr(`legal.${document}.sections.${id}.detail`)]),
  ],
});

const contacts = (): LegalContact[] => [
  {
    label: tr('legal.contacts.support.label'),
    description: tr('legal.contacts.support.description'),
    to: '/contact?topic=general',
  },
  {
    label: tr('legal.contacts.privacy.label'),
    description: tr('legal.contacts.privacy.description'),
    to: '/contact?topic=privacy',
  },
  {
    label: tr('legal.contacts.business.label'),
    description: tr('legal.contacts.business.description'),
    to: '/contact?topic=advertising',
  },
  {
    label: tr('legal.contacts.dpo.label'),
    description: tr('legal.contacts.dpo.description'),
    to: '/contact?topic=privacy',
  },
];

const document = (
  slug: LegalDocumentKey,
  sectionIds: string[],
): LegalDocument => ({
  slug,
  title: tr(`legal.${slug}.title`),
  description: tr(`legal.${slug}.description`),
  seoTitle: tr(`legal.${slug}.seo.title`),
  seoDescription: tr(`legal.${slug}.seo.description`),
  updatedLabel: tr('legal.common.lastUpdated'),
  updatedDate: tr('legal.common.effectiveDatePending'),
  sections: sectionIds.map((id) => section(slug, id)),
  contacts: contacts(),
});

export const legalDocuments: Record<LegalDocumentKey, LegalDocument> = {
  privacy: document('privacy', [
    'scope',
    'dataCollection',
    'accountInformation',
    'contactInformation',
    'analytics',
    'advertising',
    'cookies',
    'thirdParties',
    'email',
    'rights',
    'retention',
    'transfers',
    'security',
    'children',
    'updates',
  ]),
  terms: document('terms', [
    'platform',
    'eligibility',
    'responsibilities',
    'acceptableUse',
    'contentOwnership',
    'intellectualProperty',
    'subscriptions',
    'advertising',
    'healthcare',
    'liability',
    'termination',
    'jurisdiction',
    'changes',
  ]),
  cookies: document('cookies', [
    'overview',
    'essential',
    'analytics',
    'performance',
    'advertising',
    'personalization',
    'management',
    'consent',
    'changes',
  ]),
  gdpr: document('gdpr', [
    'controller',
    'legalBasis',
    'access',
    'correction',
    'deletion',
    'portability',
    'object',
    'withdraw',
    'restriction',
    'complaint',
    'requestProcess',
    'transfers',
  ]),
  'healthcare-disclaimer': document('healthcare-disclaimer', [
    'notProvider',
    'leiaNotDoctor',
    'noDiagnosis',
    'noPrescription',
    'noReplacement',
    'professionalVerification',
    'emergencies',
    'accuracy',
    'responsibility',
  ]),
  'advertising-policy': document('advertising-policy', [
    'principles',
    'sponsored',
    'partner',
    'healthcare',
    'brand',
    'affiliate',
    'data',
    'requirements',
    'review',
    'transparency',
    'complaints',
  ]),
};
