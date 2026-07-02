import { Module } from '@nestjs/common';
import { LeiaModule } from '../leia/leia.module';
import { UnifiedSearchController } from './search.controller';
@Module({ imports: [LeiaModule], controllers: [UnifiedSearchController], exports: [LeiaModule] })
export class SearchModule {}
