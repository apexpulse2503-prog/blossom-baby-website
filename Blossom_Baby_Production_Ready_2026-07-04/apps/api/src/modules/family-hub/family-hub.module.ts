import { Module } from '@nestjs/common';
import { FamilyHubController } from './family-hub.controller';
import { FamilyHubService } from './family-hub.service';
@Module({ controllers: [FamilyHubController], providers: [FamilyHubService], exports: [FamilyHubService] })
export class FamilyHubModule {}
