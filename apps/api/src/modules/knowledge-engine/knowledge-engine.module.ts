import { Module } from '@nestjs/common';
import { LeiaModule } from '../leia/leia.module';
@Module({ imports: [LeiaModule], exports: [LeiaModule] })
export class KnowledgeEngineModule {}
