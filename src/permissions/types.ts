export const platformRoles = [
  'guest',
  'registered-user',
  'premium-user',
  'moderator',
  'healthcare-partner',
  'advertiser',
  'investor',
  'content-manager',
  'support-manager',
  'administrator',
  'super-administrator',
] as const;

export type PlatformRole = (typeof platformRoles)[number];

export const permissionActions = [
  'read',
  'create',
  'update',
  'delete',
  'export',
  'analytics-access',
  'user-management',
  'content-management',
] as const;

export type PermissionAction = (typeof permissionActions)[number];
export type PermissionGrant = {
  resource: string;
  actions: PermissionAction[];
  scope: 'own' | 'tenant' | 'region' | 'global';
};

export type AuthorizationSubject = {
  userId?: string;
  tenantId?: string;
  roles: PlatformRole[];
  grants: PermissionGrant[];
};
