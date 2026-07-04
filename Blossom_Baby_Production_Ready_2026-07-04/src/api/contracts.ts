import type { AnalyticsDashboard, DateRange } from '../analytics/dashboard';
import type { Lead, LeadActivity, LeadSubmission, PipelineStage } from '../crm/types';
import type { LeadProfile } from '../crm/profiles';

export type ApiError = {
  code: string;
  message: string;
  requestId: string;
};

export type Paginated<T> = {
  items: T[];
  page: number;
  pageSize: number;
  total: number;
};

export interface BusinessIntelligenceApi {
  createLead(submission: LeadSubmission): Promise<Lead>;
  listLeads(filters: {
    leadType?: Lead['leadType'];
    pipelineStage?: PipelineStage;
    country?: string;
    language?: string;
  }): Promise<Paginated<Lead>>;
  updateLeadStage(leadId: string, stage: PipelineStage): Promise<Lead>;
  listLeadActivities(leadId: string): Promise<LeadActivity[]>;
  upsertLeadProfile(profile: LeadProfile): Promise<void>;
  getAnalyticsDashboard(range: DateRange): Promise<AnalyticsDashboard>;
}
