import { Module } from '@nestjs/common';
import { LeiaModule } from '../leia/leia.module';
import { RecommendationsController } from './recommendations.controller';
import { EcosystemRecommendationsService } from './ecosystem-recommendations.service';
@Module({
  imports: [LeiaModule],
  controllers: [RecommendationsController],
  providers: [EcosystemRecommendationsService],
  exports: [LeiaModule, EcosystemRecommendationsService],
})
export class RecommendationsModule {}
