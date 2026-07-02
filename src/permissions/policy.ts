import type { AuthorizationSubject, PermissionAction, PlatformRole } from './types';

const roleDefaults: Record<PlatformRole, PermissionAction[]> = {
  guest: ['read'],
  'registered-user': ['read', 'create', 'update'],
  'premium-user': ['read', 'create', 'update'],
  moderator: ['read', 'update', 'content-management'],
  'healthcare-partner': ['read', 'create', 'update', 'analytics-access'],
  advertiser: ['read', 'create', 'update', 'analytics-access', 'export'],
  investor: ['read'],
  'content-manager': ['read', 'create', 'update', 'delete', 'content-management'],
  'support-manager': ['read', 'update', 'user-management'],
  administrator: ['read', 'create', 'update', 'delete', 'export', 'analytics-access', 'user-management', 'content-management'],
  'super-administrator': ['read', 'create', 'update', 'delete', 'export', 'analytics-access', 'user-management', 'content-management'],
};

export function isAllowed(
  subject: AuthorizationSubject,
  resource: string,
  action: PermissionAction,
) {
  const explicit = subject.grants.find((grant) => grant.resource === resource);
  if (explicit) return explicit.actions.includes(action);
  return subject.roles.some((role) => roleDefaults[role].includes(action));
}
