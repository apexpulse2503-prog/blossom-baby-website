import type { EarlyAccessRegistration } from './earlyAccess';
import type { ReferralCode, ReferralLeaderboard } from '../referrals/types';
import type { LaunchDashboard, CountryDashboard } from '../growth/dashboard';
import type { PaymentIntent, Subscription } from '../payments/types';

export interface LaunchPlatformApi {
  registerEarlyAccess(input: Partial<EarlyAccessRegistration>): Promise<EarlyAccessRegistration>;
  confirmEarlyAccess(token: string): Promise<EarlyAccessRegistration>;
  getWaitlistPosition(registrationId: string): Promise<{ global: number; country: number }>;
  createReferralCode(programId: string): Promise<ReferralCode>;
  getReferralLeaderboard(country?: string): Promise<ReferralLeaderboard>;
  getLaunchDashboard(range: { from: string; to: string }): Promise<LaunchDashboard>;
  getCountryDashboard(country: string, range: { from: string; to: string }): Promise<CountryDashboard>;
  createPaymentIntent(input: PaymentIntent): Promise<{ clientToken: string }>;
  createSubscription(input: Subscription): Promise<Subscription>;
}
