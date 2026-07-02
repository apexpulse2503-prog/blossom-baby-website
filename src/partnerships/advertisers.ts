export type AdvertiserOnboarding = {
  requestId: string;
  companyRegistration: boolean;
  interestForm: boolean;
  campaignRequest: boolean;
  mediaKitRequest: boolean;
  meetingRequest: boolean;
  qualification: {
    budgetFit: number;
    audienceFit: number;
    brandSafety: number;
    regionalFit: number;
  };
  futureDashboardStatus: 'not-enabled' | 'invited' | 'active' | 'suspended';
};
