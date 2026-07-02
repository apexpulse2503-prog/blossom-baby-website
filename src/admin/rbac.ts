import type { AdminAction, AdminIdentity, AdminModule, AdminRole } from './types';

const allActions: AdminAction[] = ['view', 'create', 'edit', 'export', 'delete', 'configure'];

const roleAccess: Record<AdminRole, Partial<Record<AdminModule, AdminAction[]>>> = {
  'super-admin': {
    crm: allActions, analytics: allActions, forms: allActions, newsletter: allActions,
    healthcare: allActions, advertisers: allActions, investors: allActions,
    users: allActions, media: allActions, seo: allActions, languages: allActions, audit: allActions, leia: allActions,
    launch: allActions, growth: allActions, partnerships: allActions, monetization: allActions, payments: allActions, revenue: allActions,
  },
  admin: {
    crm: allActions, analytics: ['view', 'export'], forms: allActions,
    newsletter: allActions, healthcare: allActions, advertisers: allActions,
    investors: allActions, users: ['view', 'edit'], media: allActions,
    seo: allActions, languages: allActions, audit: ['view', 'export'], leia: ['view', 'edit', 'export', 'configure'],
    launch: allActions, growth: ['view', 'export'], partnerships: allActions, monetization: ['view', 'edit', 'configure'], payments: ['view', 'export'], revenue: ['view', 'export'],
  },
  analyst: { analytics: ['view', 'export'], crm: ['view', 'export'], forms: ['view', 'export'], leia: ['view', 'export'], launch: ['view', 'export'], growth: ['view', 'export'], revenue: ['view', 'export'] },
  sales: { crm: ['view', 'create', 'edit', 'export'], advertisers: ['view', 'edit'], investors: ['view', 'edit'], partnerships: ['view', 'create', 'edit', 'export'] },
  'healthcare-manager': { crm: ['view', 'edit', 'export'], healthcare: ['view', 'create', 'edit', 'export'], partnerships: ['view', 'edit', 'export'] },
  marketing: { analytics: ['view', 'export'], newsletter: ['view', 'create', 'edit', 'export'], media: ['view', 'create', 'edit'], seo: ['view'], leia: ['view', 'export'], launch: ['view', 'edit'], growth: ['view', 'export'], monetization: ['view'] },
  editor: { media: ['view', 'create', 'edit'], seo: ['view', 'edit'], languages: ['view', 'edit'] },
  support: { crm: ['view', 'edit'], users: ['view'], forms: ['view'] },
};

export function canAccess(identity: AdminIdentity, module: AdminModule, action: AdminAction) {
  const explicit = identity.permissions.find((permission) => permission.module === module);
  if (explicit) return explicit.actions.includes(action);
  return roleAccess[identity.role][module]?.includes(action) ?? false;
}
