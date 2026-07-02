import { Module } from '@nestjs/common';
import { AdvertisingModule } from '../advertising/advertising.module';
@Module({ imports: [AdvertisingModule], exports: [AdvertisingModule] })
export class PlacementsModule {}
