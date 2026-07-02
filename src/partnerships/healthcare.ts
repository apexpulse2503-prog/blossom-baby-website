export const healthcarePartnerKinds = [
  'doctor',
  'clinic',
  'hospital',
  'laboratory',
  'insurance-company',
] as const;

export type HealthcarePartnerKind = (typeof healthcarePartnerKinds)[number];

export type HealthcarePartnerOnboarding = {
  requestId: string;
  kind: HealthcarePartnerKind;
  organizationName?: string;
  licenseReferenceEncrypted?: string;
  country: string;
  specialization?: string;
  partnershipInterest: string[];
  verificationStatus: 'unverified' | 'documents-requested' | 'under-review' | 'verified' | 'rejected' | 'expired';
};

export const healthcareVerificationPolicy = {
  manualReviewRequired: true,
  regionalLicensingCheckRequired: true,
  periodicReverification: true,
  noPublicListingBeforeVerification: true,
} as const;
