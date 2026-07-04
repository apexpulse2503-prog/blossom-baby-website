import { tr } from '../localization/runtime';
import type { SocialProofMetric } from './types';

export type SocialProofRecord = {
  id: SocialProofMetric;
  label: string;
  verifiedValue: number | null;
  source: string | null;
};

export const socialProofMetrics: SocialProofRecord[] = [
  { id: 'followers', label: tr('media.proof.followers'), verifiedValue: null, source: null },
  { id: 'subscribers', label: tr('media.proof.subscribers'), verifiedValue: null, source: null },
  { id: 'countries', label: tr('media.proof.countries'), verifiedValue: null, source: null },
  { id: 'communityMembers', label: tr('media.proof.communityMembers'), verifiedValue: null, source: null },
  { id: 'videosPublished', label: tr('media.proof.videosPublished'), verifiedValue: null, source: null },
  { id: 'questionsAnswered', label: tr('media.proof.questionsAnswered'), verifiedValue: null, source: null },
  { id: 'healthcarePartners', label: tr('media.proof.healthcarePartners'), verifiedValue: null, source: null },
];
