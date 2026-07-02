import { Module } from '@nestjs/common';
import { LocalizationCoreController } from './localization-core.controller';
import { LocalizationCoreService } from './localization-core.service';
import { TranslationsController } from './translations.controller';
@Module({ controllers: [LocalizationCoreController, TranslationsController], providers: [LocalizationCoreService], exports: [LocalizationCoreService] })
export class LocalizationCoreModule {}
