export const platformModules = [
  'public-website',
  'crm',
  'admin-dashboard',
  'analytics',
  'media-library',
  'knowledge-center',
  'localization',
  'authentication',
  'notifications',
  'api-gateway',
  'file-storage',
  'search',
  'settings',
  'background-jobs',
  'observability',
  'future-mobile-api',
] as const;

export type PlatformModule = (typeof platformModules)[number];

export type ModuleDefinition = {
  id: PlatformModule;
  boundary: 'public-client' | 'private-client' | 'service' | 'worker';
  dependencies: PlatformModule[];
  healthCheck: string;
  independentlyDeployable: boolean;
};

export const platformModuleRegistry: ModuleDefinition[] = [
  { id: 'public-website', boundary: 'public-client', dependencies: ['localization', 'api-gateway'], healthCheck: '/', independentlyDeployable: true },
  { id: 'crm', boundary: 'service', dependencies: ['api-gateway', 'authentication'], healthCheck: '/health/crm', independentlyDeployable: true },
  { id: 'admin-dashboard', boundary: 'private-client', dependencies: ['authentication', 'api-gateway'], healthCheck: '/health/admin', independentlyDeployable: true },
  { id: 'analytics', boundary: 'service', dependencies: ['api-gateway', 'background-jobs'], healthCheck: '/health/analytics', independentlyDeployable: true },
  { id: 'media-library', boundary: 'service', dependencies: ['file-storage', 'background-jobs'], healthCheck: '/health/media', independentlyDeployable: true },
  { id: 'knowledge-center', boundary: 'service', dependencies: ['search', 'localization'], healthCheck: '/health/knowledge', independentlyDeployable: true },
  { id: 'localization', boundary: 'service', dependencies: [], healthCheck: '/health/localization', independentlyDeployable: true },
  { id: 'authentication', boundary: 'service', dependencies: ['notifications'], healthCheck: '/health/auth', independentlyDeployable: true },
  { id: 'notifications', boundary: 'worker', dependencies: ['background-jobs'], healthCheck: '/health/notifications', independentlyDeployable: true },
  { id: 'api-gateway', boundary: 'service', dependencies: ['authentication', 'observability'], healthCheck: '/health', independentlyDeployable: true },
  { id: 'file-storage', boundary: 'service', dependencies: ['observability'], healthCheck: '/health/storage', independentlyDeployable: true },
  { id: 'search', boundary: 'service', dependencies: ['background-jobs'], healthCheck: '/health/search', independentlyDeployable: true },
  { id: 'settings', boundary: 'service', dependencies: ['authentication'], healthCheck: '/health/settings', independentlyDeployable: true },
  { id: 'background-jobs', boundary: 'worker', dependencies: ['observability'], healthCheck: '/health/workers', independentlyDeployable: true },
  { id: 'observability', boundary: 'service', dependencies: [], healthCheck: '/health/observability', independentlyDeployable: true },
  { id: 'future-mobile-api', boundary: 'service', dependencies: ['api-gateway', 'authentication'], healthCheck: '/health/mobile', independentlyDeployable: true },
];
