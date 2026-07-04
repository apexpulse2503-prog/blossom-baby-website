import { Module } from '@nestjs/common';
import { AuthModule } from '../auth/auth.module';
import { PermissionsModule } from '../permissions/permissions.module';
import { LeiaController } from './leia.controller';
import { LeiaSafetyService } from './leia-safety.service';
import { LeiaService } from './leia.service';
import { RecommendationsService } from './recommendations.service';
import { SearchService } from './search.service';
@Module({
  imports: [AuthModule, PermissionsModule],
  controllers: [LeiaController],
  providers: [LeiaService, LeiaSafetyService, RecommendationsService, SearchService],
  exports: [LeiaService, RecommendationsService, SearchService],
})
export class LeiaModule {}
