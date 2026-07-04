import { Module } from '@nestjs/common';
import { BusinessAccountsModule } from '../business-accounts/business-accounts.module';

@Module({ imports: [BusinessAccountsModule], exports: [BusinessAccountsModule] })
export class HealthcarePartnersModule {}
