import { Module } from '@nestjs/common';
import { AuthModule } from '../auth/auth.module';
import { PermissionsModule } from '../permissions/permissions.module';
import { LegalController } from './legal.controller';
import { LegalService } from './legal.service';
@Module({ imports: [AuthModule, PermissionsModule], controllers: [LegalController], providers: [LegalService] })
export class LegalModule {}
