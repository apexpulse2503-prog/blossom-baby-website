export const deploymentEnvironments = ['development', 'staging', 'production'] as const;
export type DeploymentEnvironment = (typeof deploymentEnvironments)[number];

export type EnvironmentConfig = {
  name: DeploymentEnvironment;
  apiOrigin: string;
  mediaOrigin: string;
  environmentLabel: string;
  production: boolean;
  logLevel: 'debug' | 'info' | 'warn';
};

export function readEnvironmentConfig(): EnvironmentConfig {
  const name = productionConfig.environment as DeploymentEnvironment;
  return {
    name,
    apiOrigin: productionConfig.api.origin,
    mediaOrigin: productionConfig.api.media,
    environmentLabel: import.meta.env.VITE_ENVIRONMENT_LABEL ?? name,
    production: name === 'production',
    logLevel: name === 'production' ? 'warn' : name === 'staging' ? 'info' : 'debug',
  };
}
import { productionConfig } from '../config/production.config';
