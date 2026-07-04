export type AuditStatus = 'pass' | 'partial' | 'fail' | 'not-applicable';

export type LaunchAuditItem = {
  id: string;
  area:
    | 'routes'
    | 'localization'
    | 'forms'
    | 'crm'
    | 'analytics'
    | 'seo'
    | 'legal'
    | 'security'
    | 'social'
    | 'media'
    | 'performance'
    | 'responsiveness'
    | 'errors'
    | 'payments'
    | 'operations';
  status: AuditStatus;
  evidence: string[];
  blocker: boolean;
  remaining: string[];
};

export type LaunchReadinessScores = {
  website: number;
  technical: number;
  business: number;
  launch: number;
  globalExpansion: number;
};

export const scoreAudit = (items: LaunchAuditItem[]): number => {
  if (items.length === 0) return 0;
  const weights: Record<AuditStatus, number> = {
    pass: 1,
    partial: 0.5,
    fail: 0,
    'not-applicable': 1,
  };
  return Math.round(
    (items.reduce((sum, item) => sum + weights[item.status], 0) / items.length) * 100,
  );
};
