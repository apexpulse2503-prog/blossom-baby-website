export type TenantKind =
  | 'global'
  | 'country'
  | 'region'
  | 'healthcare-network'
  | 'enterprise-client'
  | 'white-label';

export type Tenant = {
  id: string;
  parentId?: string;
  kind: TenantKind;
  slug: string;
  name: string;
  countries: string[];
  regions: string[];
  defaultLocale: string;
  supportedLocales: string[];
  branding: Record<string, unknown>;
  settings: Record<string, unknown>;
  status: 'provisioning' | 'active' | 'suspended' | 'archived';
};

export type TenantContext = {
  tenantId: string;
  country?: string;
  region?: string;
  locale: string;
};

export interface TenantResolver {
  resolve(input: { host?: string; country?: string; tenantHint?: string }): Promise<TenantContext>;
}
