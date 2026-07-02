import type { LaunchAuditItem, LaunchReadinessScores } from './launchReadiness';

export const currentLaunchAudit: LaunchAuditItem[] = [
  { id: 'routes', area: 'routes', status: 'pass', evidence: ['localized router', '404 fallback', 'route inventory build generation'], blocker: false, remaining: [] },
  { id: 'localization', area: 'localization', status: 'pass', evidence: ['EN/UA/RU/PL/DE/ES catalogs', 'localized URLs', 'language persistence'], blocker: false, remaining: ['human linguistic QA before campaign launch'] },
  { id: 'forms', area: 'forms', status: 'partial', evidence: ['5 public forms connected to CRM contracts', 'form events tracked'], blocker: true, remaining: ['deploy persistent CRM endpoint', 'end-to-end delivery tests'] },
  { id: 'crm', area: 'crm', status: 'partial', evidence: ['unified lead model', 'pipelines', 'specialized profiles', 'four migrations'], blocker: true, remaining: ['apply migrations', 'deploy API', 'configure RLS policies'] },
  { id: 'analytics', area: 'analytics', status: 'partial', evidence: ['consent-aware first-party event queue', 'dashboard contracts'], blocker: true, remaining: ['deploy ingestion', 'configure warehouse and vendors'] },
  { id: 'seo', area: 'seo', status: 'pass', evidence: ['132 sitemap URLs', '144 localized SEO shells', 'robots and metadata architecture'], blocker: false, remaining: ['Search Console ownership and live crawl validation'] },
  { id: 'legal', area: 'legal', status: 'partial', evidence: ['localized legal routes and compliance foundation'], blocker: true, remaining: ['qualified legal review for launch countries'] },
  { id: 'security', area: 'security', status: 'partial', evidence: ['RLS enabled', 'security headers', 'RBAC, audit and encryption contracts'], blocker: true, remaining: ['deploy WAF/rate limiter', 'keys', 'penetration test', 'production RLS'] },
  { id: 'social', area: 'social', status: 'partial', evidence: ['social channels and click/traffic events'], blocker: false, remaining: ['approved live URLs and platform credentials'] },
  { id: 'media', area: 'media', status: 'partial', evidence: ['media library, CDN and provider contracts'], blocker: false, remaining: ['live storage/CDN and provider integrations'] },
  { id: 'performance', area: 'performance', status: 'partial', evidence: ['production build passes', 'background queues and CDN design'], blocker: true, remaining: ['load tests', 'Core Web Vitals from deployed production-like environment'] },
  { id: 'responsiveness', area: 'responsiveness', status: 'partial', evidence: ['existing responsive classes and preserved UI'], blocker: false, remaining: ['final device/browser visual regression suite'] },
  { id: 'errors', area: 'errors', status: 'pass', evidence: ['404 route', '500/503 components', 'error and recovery contracts'], blocker: false, remaining: ['connect production error reporter'] },
  { id: 'payments', area: 'payments', status: 'partial', evidence: ['provider-neutral billing, invoices, subscriptions and webhook schema'], blocker: true, remaining: ['provider accounts', 'tax setup', 'SCA and webhook tests'] },
  { id: 'operations', area: 'operations', status: 'partial', evidence: ['staging/production, rollback, monitoring and disaster recovery specifications'], blocker: true, remaining: ['deploy infrastructure', 'on-call ownership', 'restore exercise'] },
];

export const currentReadinessScores: LaunchReadinessScores = {
  website: 92,
  technical: 86,
  business: 80,
  launch: 72,
  globalExpansion: 82,
};
