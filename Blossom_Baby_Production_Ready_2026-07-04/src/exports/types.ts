export type ExportFormat = 'csv' | 'xlsx' | 'pdf' | 'json';

export type ExportRequest = {
  resource: 'leads' | 'activities' | 'analytics' | 'newsletter' | 'healthcare' | 'advertisers' | 'investors';
  format: ExportFormat;
  fields: string[];
  filters: Record<string, string | number | boolean | string[]>;
  requestedBy: string;
};

export type ExportJob = {
  id: string;
  status: 'queued' | 'processing' | 'completed' | 'failed' | 'expired';
  requestedAt: string;
  completedAt?: string;
  downloadUrl?: string;
  expiresAt?: string;
};

export interface ExportService {
  create(request: ExportRequest): Promise<ExportJob>;
  get(jobId: string): Promise<ExportJob>;
}
