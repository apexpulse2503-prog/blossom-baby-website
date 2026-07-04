import { Module } from '@nestjs/common';
import { HealthcareNetworkController } from './healthcare-network.controller';
import { HealthcareNetworkService } from './healthcare-network.service';
@Module({ controllers: [HealthcareNetworkController], providers: [HealthcareNetworkService] })
export class HealthcareNetworkModule {}
