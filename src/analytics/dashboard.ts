export type DateRange = { from: string; to: string };

export type MetricValue = {
  value: number;
  previousValue?: number;
  changePercent?: number;
};

export type DimensionRow = {
  key: string;
  label: string;
  users: number;
  sessions: number;
  leads: number;
  conversions: number;
  conversionRate: number;
};

export type AnalyticsDashboard = {
  range: DateRange;
  totals: {
    users: MetricValue;
    sessions: MetricValue;
    pageViews: MetricValue;
    leads: MetricValue;
    qualifiedLeads: MetricValue;
    conversions: MetricValue;
    conversionRate: MetricValue;
    bounceRate: MetricValue;
    averageSessionSeconds: MetricValue;
    returningVisitors: MetricValue;
  };
  byCountry: DimensionRow[];
  byLanguage: DimensionRow[];
  byTrafficSource: DimensionRow[];
  byLandingPage: DimensionRow[];
  byContent: DimensionRow[];
  popularPages: DimensionRow[];
  popularArticles: DimensionRow[];
  popularVideos: DimensionRow[];
  contentEngagement: Array<{
    contentType: 'article' | 'video' | 'podcast' | 'faq' | 'knowledge' | 'download';
    interactions: number;
    completionRate?: number;
  }>;
  formFunnels: Array<{
    formId: string;
    starts: number;
    submissions: number;
    conversionRate: number;
  }>;
};

export interface AnalyticsDashboardRepository {
  getDashboard(range: DateRange): Promise<AnalyticsDashboard>;
}
