import { Injectable, Logger } from '@nestjs/common';
import type { EmailMessage, EmailProviderAdapter } from '../email.types';

@Injectable()
export class ConsoleEmailProvider implements EmailProviderAdapter {
  readonly name = 'CONSOLE' as const;
  private readonly logger = new Logger(ConsoleEmailProvider.name);

  send(message: EmailMessage) {
    const providerId = `console_${crypto.randomUUID()}`;
    this.logger.log(
      JSON.stringify({
        event: 'email_provider_console',
        providerId,
        templateKey: message.templateKey,
        recipient: message.to,
      }),
    );
    return Promise.resolve({ providerId });
  }
}
