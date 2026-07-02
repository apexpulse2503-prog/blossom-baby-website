import { FormType } from '@prisma/client';

const confirmationSubjects: Record<FormType, string> = {
  EARLY_ACCESS: 'Your Blossom Baby Early Access request',
  NEWSLETTER: 'Confirm your Blossom Baby newsletter subscription',
  CONTACT: 'We received your Blossom Baby message',
  HEALTHCARE_PARTNER: 'Your Blossom Baby healthcare partnership request',
  ADVERTISER: 'Your Blossom Baby advertiser request',
  INVESTOR: 'Your Blossom Baby investor relations request',
  PRESS: 'Your Blossom Baby press request',
  PARTNER: 'Your Blossom Baby partnership request',
  ASK_LEIA: 'Your request to Leia',
  MEDIA_REQUEST: 'Your Blossom Baby media request',
};

export function confirmationEmail(formType: FormType, input: {
  email: string;
  fullName?: string;
  language: string;
  submissionId: string;
}) {
  return {
    templateKey: `forms.${formType.toLowerCase()}.confirmation`,
    to: input.email,
    recipientName: input.fullName,
    locale: input.language,
    subject: confirmationSubjects[formType],
    payload: { submissionId: input.submissionId, formType },
  };
}

export function adminNotificationEmail(formType: FormType, input: {
  adminEmail: string;
  submissionId: string;
  leadId: string;
  email?: string;
  company?: string;
}) {
  return {
    templateKey: `admin.forms.${formType.toLowerCase()}.received`,
    to: input.adminEmail,
    locale: 'en',
    subject: `New ${formType.replaceAll('_', ' ').toLowerCase()} submission`,
    payload: input,
  };
}

export type SystemEmailTemplate =
  | 'family-welcome'
  | 'early-access'
  | 'advertiser'
  | 'investor'
  | 'healthcare'
  | 'media-kit'
  | 'password-reset'
  | 'admin-notification';

const systemSubjects: Record<SystemEmailTemplate, string> = {
  'family-welcome': 'Welcome to Blossom Baby',
  'early-access': 'Your Blossom Baby Early Access request',
  advertiser: 'Your Blossom Baby advertiser request',
  investor: 'Your Blossom Baby investor relations request',
  healthcare: 'Your Blossom Baby healthcare partnership request',
  'media-kit': 'Your Blossom Baby media kit request',
  'password-reset': 'Reset your Blossom Baby password',
  'admin-notification': 'Blossom Baby administration notification',
};

export function systemEmail(template: SystemEmailTemplate, input: {
  to: string;
  locale?: string;
  recipientName?: string;
  payload: Record<string, unknown>;
}) {
  return {
    templateKey: `system.${template}`,
    to: input.to,
    recipientName: input.recipientName,
    locale: input.locale ?? 'en',
    subject: systemSubjects[template],
    payload: input.payload,
  };
}
