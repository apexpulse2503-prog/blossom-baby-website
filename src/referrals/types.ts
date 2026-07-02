export type ReferralProgram = {
  id: string;
  key: string;
  name: string;
  status: 'draft' | 'active' | 'paused' | 'ended';
  countries?: string[];
  startsAt?: string;
  endsAt?: string;
  rewardPolicyId?: string;
};

export type ReferralCode = {
  id: string;
  programId: string;
  ownerLeadId?: string;
  ownerUserId?: string;
  code: string;
  link: string;
  country?: string;
  createdAt: string;
  expiresAt?: string;
  status: 'active' | 'disabled' | 'expired';
};

export type ReferralConversion = {
  id: string;
  codeId: string;
  referredLeadId?: string;
  referredUserId?: string;
  country?: string;
  status: 'clicked' | 'registered' | 'confirmed' | 'qualified' | 'rewarded' | 'rejected';
  fraudScore: number;
  occurredAt: string;
};

export type ReferralLeaderboard = {
  country?: string;
  period: { from: string; to: string };
  entries: Array<{ ownerId: string; confirmedReferrals: number; rank: number }>;
};

export interface ReferralEngine {
  createCode(programId: string, owner: { leadId?: string; userId?: string; country?: string }): Promise<ReferralCode>;
  attribute(code: string, anonymousId: string): Promise<void>;
  convert(code: string, leadId: string): Promise<ReferralConversion>;
  leaderboard(country?: string): Promise<ReferralLeaderboard>;
}
