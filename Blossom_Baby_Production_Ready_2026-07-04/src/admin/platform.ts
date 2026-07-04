export type AdminRole = 'super-administrator' | 'administrator' | 'content-manager' | 'marketing-manager' | 'editor' | 'viewer';
export type AdminAction = 'view' | 'create' | 'edit' | 'delete' | 'preview' | 'publish' | 'archive' | 'export' | 'configure';
export type AdminSection = {
  id: string; label: string; group: string; endpoint: string; roles: AdminRole[]; actions: AdminAction[];
};

const all: AdminRole[] = ['super-administrator', 'administrator', 'content-manager', 'marketing-manager', 'editor', 'viewer'];
const editors: AdminRole[] = ['super-administrator', 'administrator', 'content-manager', 'marketing-manager', 'editor'];
const managers: AdminRole[] = ['super-administrator', 'administrator', 'content-manager', 'marketing-manager'];
const root: AdminRole[] = ['super-administrator', 'administrator'];

export const adminSections: AdminSection[] = [
  { id: 'dashboard', label: 'Dashboard', group: 'Overview', endpoint: '/api/v1/crm/dashboard', roles: all, actions: ['view'] },
  { id: 'pages', label: 'Pages', group: 'Content', endpoint: '/api/v1/cms/admin/pages', roles: editors, actions: ['view','create','edit','preview','publish','archive'] },
  { id: 'articles', label: 'Articles', group: 'Content', endpoint: '/api/v1/cms/admin/articles', roles: editors, actions: ['view','create','edit','delete','preview','publish','archive'] },
  { id: 'faq', label: 'FAQ', group: 'Content', endpoint: '/api/v1/cms/admin/faqs', roles: editors, actions: ['view','create','edit','delete','preview','publish','archive'] },
  { id: 'leia-stories', label: 'Leia Stories', group: 'Content', endpoint: '/api/v1/cms/admin/articles?category=leia', roles: editors, actions: ['view','create','edit','preview','publish','archive'] },
  { id: 'knowledge', label: 'Knowledge Center', group: 'Content', endpoint: '/api/v1/knowledge', roles: editors, actions: ['view','create','edit','preview','publish','archive'] },
  { id: 'press', label: 'Press Center', group: 'Content', endpoint: '/api/v1/cms/admin/articles?category=press', roles: editors, actions: ['view','create','edit','preview','publish','archive'] },
  { id: 'investor-materials', label: 'Investor Materials', group: 'Content', endpoint: '/api/v1/cms/admin/media', roles: managers, actions: ['view','create','edit','archive'] },
  { id: 'advertiser-materials', label: 'Advertiser Materials', group: 'Content', endpoint: '/api/v1/cms/admin/media', roles: managers, actions: ['view','create','edit','archive'] },
  { id: 'legal', label: 'Legal', group: 'Content', endpoint: '/api/v1/legal/privacy?locale=en', roles: editors, actions: ['view','edit','preview','publish','archive'] },
  { id: 'media', label: 'Media Library', group: 'Media', endpoint: '/api/v1/cms/admin/media', roles: editors, actions: ['view','create','edit','delete','archive'] },
  { id: 'videos', label: 'Videos', group: 'Media', endpoint: '/api/v1/cms/admin/videos', roles: editors, actions: ['view','create','edit','delete','preview','publish','archive'] },
  { id: 'screenshots', label: 'Screenshots', group: 'Media', endpoint: '/api/v1/cms/admin/media?type=IMAGE', roles: editors, actions: ['view','create','edit','delete','archive'] },
  { id: 'translations', label: 'Translations', group: 'Governance', endpoint: '/api/v1/translations/en', roles: editors, actions: ['view','edit','export'] },
  { id: 'seo', label: 'SEO', group: 'Governance', endpoint: '/api/v1/cms/admin/pages', roles: editors, actions: ['view','edit','preview','configure'] },
  { id: 'leads', label: 'Leads', group: 'CRM', endpoint: '/api/v1/crm/leads', roles: managers, actions: ['view','create','edit','archive','export'] },
  { id: 'advertisers', label: 'Advertisers', group: 'CRM', endpoint: '/api/v1/forms?formType=ADVERTISER', roles: managers, actions: ['view','edit','archive','export'] },
  { id: 'investors', label: 'Investors', group: 'CRM', endpoint: '/api/v1/forms?formType=INVESTOR', roles: managers, actions: ['view','edit','archive','export'] },
  { id: 'healthcare', label: 'Healthcare', group: 'CRM', endpoint: '/api/v1/forms?formType=HEALTHCARE_PARTNER', roles: managers, actions: ['view','edit','archive','export'] },
  { id: 'contact-requests', label: 'Contact Requests', group: 'CRM', endpoint: '/api/v1/forms?formType=CONTACT', roles: managers, actions: ['view','edit','archive','export'] },
  { id: 'analytics', label: 'Analytics', group: 'Operations', endpoint: '/api/v1/business-intelligence/dashboard', roles: managers, actions: ['view','export'] },
  { id: 'notifications', label: 'Notifications', group: 'Operations', endpoint: '/api/v1/notifications-center', roles: all, actions: ['view','edit'] },
  { id: 'users', label: 'Users', group: 'Operations', endpoint: '/api/v1/users', roles: root, actions: ['view','create','edit','archive','export'] },
  { id: 'roles', label: 'Roles', group: 'Operations', endpoint: '/api/v1/permissions/roles', roles: root, actions: ['view','create','edit','configure'] },
  { id: 'settings', label: 'Settings', group: 'Operations', endpoint: '/api/v1/settings', roles: root, actions: ['view','edit','configure'] },
  { id: 'features', label: 'Feature Flags', group: 'Operations', endpoint: '/api/v1/admin/feature-flags', roles: root, actions: ['view','edit','configure'] },
  { id: 'forms', label: 'Form Builder', group: 'Operations', endpoint: '/api/v1/forms', roles: root, actions: ['view','create','edit','preview','configure'] },
  { id: 'search', label: 'Global Search', group: 'Operations', endpoint: '/api/v1/search?q=', roles: all, actions: ['view'] },
  { id: 'backups', label: 'Backups', group: 'System', endpoint: '/api/v1/admin/backups', roles: root, actions: ['view','create','export'] },
  { id: 'audit', label: 'Activity Log', group: 'System', endpoint: '/api/v1/audit', roles: root, actions: ['view','export'] },
  { id: 'system', label: 'System Health', group: 'System', endpoint: '/api/v1/admin/operations/status', roles: root, actions: ['view','configure'] },
];

export const releaseStates = ['DRAFT', 'REVIEW', 'PUBLISHED', 'ARCHIVED'] as const;
export const featureFlagKeys = ['maintenance','registration','community','advertisers','investors','videos','knowledge-center','healthcare','analytics','crm','media-downloads'] as const;

export function sectionFor(path: string) { return adminSections.find(({ id }) => id === path) ?? adminSections[0]; }
export function canUse(role: string, section: AdminSection, action: AdminAction) { return section.roles.includes(role as AdminRole) && section.actions.includes(action); }
