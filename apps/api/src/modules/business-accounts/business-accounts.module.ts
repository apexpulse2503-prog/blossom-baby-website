import { Module } from '@nestjs/common';
import { BusinessAccountsService } from './business-accounts.service';

@Module({
  providers: [BusinessAccountsService],
  exports: [BusinessAccountsService],
})
export class BusinessAccountsModule {}
