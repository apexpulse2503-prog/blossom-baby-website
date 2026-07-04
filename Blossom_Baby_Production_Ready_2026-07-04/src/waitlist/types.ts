export type WaitlistEntry = {
  id: string;
  registrationId: string;
  cohortId?: string;
  globalPosition: number;
  countryPosition: number;
  priorityScore: number;
  scoreBreakdown: Record<string, number>;
  betaEligibility: boolean;
  status: 'active' | 'paused' | 'invited' | 'converted' | 'removed';
  calculatedAt: string;
};

export type WaitlistCohort = {
  id: string;
  name: string;
  countries: string[];
  languages: string[];
  capacity: number;
  invitationStartsAt?: string;
  status: 'draft' | 'open' | 'inviting' | 'closed';
};

export interface WaitlistEngine {
  calculate(registrationId: string): Promise<WaitlistEntry>;
  rebalance(cohortId?: string): Promise<void>;
  createCohort(cohort: WaitlistCohort): Promise<void>;
  selectInvitationBatch(cohortId: string, size: number): Promise<WaitlistEntry[]>;
}
