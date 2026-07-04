export type ReferralReward = {
  id: string;
  programId: string;
  ownerId: string;
  rewardType: 'priority-points' | 'beta-access' | 'premium-time' | 'badge' | 'future-credit';
  amount: number;
  status: 'pending' | 'approved' | 'issued' | 'reversed' | 'expired';
  reason: string;
  createdAt: string;
};

export const referralRewardPolicy = {
  rewardOnlyConfirmedReferrals: true,
  selfReferralBlocked: true,
  duplicateIdentityBlocked: true,
  suspiciousVelocityReview: true,
  countryTermsRequired: true,
  futureCashRewardsDisabled: true,
} as const;
