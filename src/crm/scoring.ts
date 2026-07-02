import type { LeadSubmission } from './types';

export function calculateLeadScore(submission: LeadSubmission) {
  let score = 10;
  if (submission.email) score += 15;
  if (submission.phone) score += 10;
  if (submission.country) score += 5;
  if (submission.attributes && Object.keys(submission.attributes).length > 2) score += 10;
  if (['investor', 'advertiser', 'clinic', 'hospital'].includes(submission.leadType)) {
    score += 20;
  }
  return Math.min(score, 100);
}
