export const adminRoles = [
  'super-admin',
  'admin',
  'analyst',
  'sales',
  'healthcare-manager',
  'marketing',
  'editor',
  'support',
] as const;

export type AdminRole = (typeof adminRoles)[number];

export const adminModules = [
  'crm',
  'analytics',
  'forms',
  'newsletter',
  'healthcare',
  'advertisers',
  'investors',
  'users',
  'media',
  'seo',
  'languages',
  'audit',
  'leia',
  'launch',
  'growth',
  'partnerships',
  'monetization',
  'payments',
  'revenue',
] as const;

export type AdminModule = (typeof adminModules)[number];
export type AdminAction = 'view' | 'create' | 'edit' | 'export' | 'delete' | 'configure';

export type AdminPermission = {
  module: AdminModule;
  actions: AdminAction[];
};

export type AdminIdentity = {
  id: string;
  role: AdminRole;
  permissions: AdminPermission[];
};
