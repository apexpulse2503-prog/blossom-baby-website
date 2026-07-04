import { Injectable, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';

@Injectable()
export class TelemetryService {
  private readonly logger = new Logger(TelemetryService.name);
  constructor(private readonly config: ConfigService) {}

  captureException(error: unknown, context: Record<string, unknown> = {}) {
    this.logger.error(
      JSON.stringify({
        event: 'captured_exception',
        error: error instanceof Error ? error.message : String(error),
        context,
        exporterConfigured: Boolean(this.config.get<string>('observability.dsn')),
      }),
    );
  }

  configuration() {
    return {
      errorExporter: Boolean(this.config.get<string>('observability.dsn')),
      traceExporter: Boolean(this.config.get<string>('observability.otelEndpoint')),
      serviceVersion: this.config.get<string>('observability.serviceVersion'),
    };
  }
}
