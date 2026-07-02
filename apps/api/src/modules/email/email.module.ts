import { Module } from '@nestjs/common';
import { EmailService } from './email.service';
import { ConsoleEmailProvider } from './providers/console-email.provider';
import { ResendEmailProvider, SendGridEmailProvider, SmtpEmailProvider } from './providers/production-email.providers';

@Module({
  providers: [EmailService, ConsoleEmailProvider, ResendEmailProvider, SendGridEmailProvider, SmtpEmailProvider],
  exports: [EmailService],
})
export class EmailModule {}
