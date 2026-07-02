import { Module } from '@nestjs/common';
import { FamilyModule } from '../family/family.module';
import { ChildrenController } from './children.controller';
import { ChildrenService } from './children.service';

@Module({ imports: [FamilyModule], controllers: [ChildrenController], providers: [ChildrenService] })
export class ChildrenModule {}
