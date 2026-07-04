import { Module } from '@nestjs/common';
import { AuthModule } from '../auth/auth.module';
import { PermissionsModule } from '../permissions/permissions.module';
import { SettingsModule } from '../settings/settings.module';
import { ContactsController } from './contacts.controller';

@Module({ imports: [AuthModule, PermissionsModule, SettingsModule], controllers: [ContactsController] })
export class ContactsModule {}
