import { Module } from '@nestjs/common';
import { FamilyModule } from '../family/family.module';
import { DocumentsController } from './documents.controller';
import { DocumentsService } from './documents.service';
@Module({ imports: [FamilyModule], controllers: [DocumentsController], providers: [DocumentsService] })
export class DocumentsModule {}
