import { Module } from '@nestjs/common';
import { FamilyModule } from '../family/family.module';
import { ReferralsController } from './referrals.controller';
import { ReferralsService } from './referrals.service';
@Module({ imports: [FamilyModule], controllers: [ReferralsController], providers: [ReferralsService] })
export class ReferralsModule {}
