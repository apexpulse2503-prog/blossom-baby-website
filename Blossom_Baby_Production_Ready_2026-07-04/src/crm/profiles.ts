export type EarlyAccessProfile = {
  leadId: string;
  registrationDate: string;
  country?: string;
  language: string;
  device: string;
  referral: string;
  marketingCampaign?: string;
  newsletterStatus: 'not-subscribed' | 'pending' | 'subscribed' | 'unsubscribed';
  invitationStatus: 'not-invited' | 'invited' | 'accepted' | 'expired';
  priorityLevel: 'standard' | 'high' | 'founding';
};

export type HealthcareOrganizationType =
  | 'doctor'
  | 'clinic'
  | 'hospital'
  | 'laboratory'
  | 'insurance-company'
  | 'medical-organization';

export type HealthcareProfile = {
  leadId: string;
  organizationType: HealthcareOrganizationType;
  specialization?: string;
  country?: string;
  region?: string;
  website?: string;
  contact?: string;
  status: string;
};

export type AdvertiserProfile = {
  leadId: string;
  company?: string;
  industry?: string;
  advertisingBudget?: string;
  country?: string;
  products: string[];
  campaignInterest?: string;
  meetingStatus: string;
  contractStatus: string;
};

export type InvestorProfile = {
  leadId: string;
  investmentFund?: string;
  country?: string;
  investmentSize?: string;
  meetingHistory: string[];
  documents: string[];
  interestLevel: 'unknown' | 'low' | 'medium' | 'high';
  followUpSchedule?: string;
};

export type NewsletterProfile = {
  leadId: string;
  subscriptions: string[];
  preferredLanguage: string;
  preferredTopics: string[];
  emailVerification: 'pending' | 'verified' | 'failed';
  openRate: number | null;
  clickRate: number | null;
  unsubscribed: boolean;
};

export type LeadProfile =
  | { kind: 'early-access'; data: EarlyAccessProfile }
  | { kind: 'healthcare'; data: HealthcareProfile }
  | { kind: 'advertiser'; data: AdvertiserProfile }
  | { kind: 'investor'; data: InvestorProfile }
  | { kind: 'newsletter'; data: NewsletterProfile };
