import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';

@Injectable()
export class DeploymentService {
  constructor(private readonly config: ConfigService) {}

  status() {
    const environment = this.config.get<string>('app.environment', 'development');
    const checks = {
      productionMode: environment === 'production',
      redisRequired: this.config.get<boolean>('redis.required', false),
      remoteStorage: this.config.get<string>('storage.provider', 'local') !== 'local',
      encryptionConfigured: Boolean(this.config.get<string>('security.dataEncryptionKey')),
      observabilityConfigured: Boolean(this.config.get<string>('observability.dsn')),
    };
    return {
      environment,
      releaseId: this.config.get<string>('deployment.releaseId'),
      commitSha: this.config.get<string>('deployment.commitSha'),
      checks,
      ready: environment !== 'production' || Object.values(checks).every(Boolean),
    };
  }
}
