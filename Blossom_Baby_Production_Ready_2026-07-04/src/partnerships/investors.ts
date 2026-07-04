export type InvestorRelationsRequest = {
  requestId: string;
  organization?: string;
  investorType?: string;
  interestForm: boolean;
  pitchRequest: boolean;
  meetingRequest: boolean;
  documentRequests: string[];
  relationshipStage: 'new' | 'qualified' | 'nda' | 'data-room' | 'meeting' | 'diligence' | 'committed' | 'declined';
  crmIntegrationStatus: 'pending' | 'synced' | 'failed';
};

export const investorDocumentPolicy = {
  ndaMayBeRequired: true,
  signedExpiringLinks: true,
  downloadAudit: true,
  watermarkConfidentialDocuments: true,
} as const;
