import { Module } from '@nestjs/common';
import { CmsModule } from '../cms/cms.module';
import { FilesModule } from '../files/files.module';
@Module({ imports: [CmsModule, FilesModule], exports: [CmsModule, FilesModule] })
export class MediaModule {}
