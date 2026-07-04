import { Module } from '@nestjs/common';
import { CmsModule } from '../cms/cms.module';
@Module({ imports: [CmsModule], exports: [CmsModule] })
export class CategoriesModule {}
