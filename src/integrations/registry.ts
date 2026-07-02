import type { BusinessIntegrationAdapter, IntegrationConfig, IntegrationProvider } from './types';

const adapters = new Map<IntegrationProvider, BusinessIntegrationAdapter>();

export const integrationConfigs: IntegrationConfig[] = [];

export function registerIntegration(adapter: BusinessIntegrationAdapter) {
  adapters.set(adapter.provider, adapter);
}

export function getIntegration(provider: IntegrationProvider) {
  return adapters.get(provider);
}

export function activeIntegrations() {
  return integrationConfigs.filter(({ enabled }) => enabled);
}
