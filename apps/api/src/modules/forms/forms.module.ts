import { Module } from '@nestjs/common';
import { AuthModule } from '../auth/auth.module';
import { BusinessAccountsModule } from '../business-accounts/business-accounts.module';
import { EmailModule } from '../email/email.module';
import { LeadsModule } from '../leads/leads.module';
import { NewsletterModule } from '../newsletter/newsletter.module';
import { PermissionsModule } from '../permissions/permissions.module';
import { FormsController } from './forms.controller';
import { FormsService } from './forms.service';

@Module({
  imports: [
    AuthModule,
    PermissionsModule,
    LeadsModule,
    BusinessAccountsModule,
    NewsletterModule,
    EmailModule,
  ],
  controllers: [FormsController],
  providers: [FormsService],
  exports: [FormsService],
})
export class FormsModule {}
