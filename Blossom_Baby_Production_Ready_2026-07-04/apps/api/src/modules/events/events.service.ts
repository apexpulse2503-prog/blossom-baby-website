import { Injectable } from '@nestjs/common';
import { PlatformEventCategory, Prisma } from '@prisma/client';
import { PrismaService } from '../../database/prisma.service';
import type { TrackEventDto } from './dto/events.dto';

@Injectable()
export class EventsService {
  constructor(private readonly prisma: PrismaService) {}

  async ingest(events: TrackEventDto[]) {
    const result = await this.prisma.platformEvent.createMany({
      data: events.map((event) => ({
        id: event.id,
        eventType: event.name,
        category: event.category ?? this.category(event.name),
        sessionId: event.sessionId,
        anonymousId: event.anonymousId,
        country: event.country?.toUpperCase(),
        language: event.language,
        device: event.device,
        browser: event.browser,
        os: event.os,
        page: event.path,
        referrer: event.referrer,
        utmSource: event.utmSource ?? event.trafficSource,
        utmMedium: event.utmMedium,
        utmCampaign: event.utmCampaign,
        utmContent: event.utmContent,
        utmTerm: event.utmTerm,
        metadata: (event.properties ?? {}) as Prisma.InputJsonValue,
        createdAt: new Date(event.occurredAt),
      })),
      skipDuplicates: true,
    });
    return { accepted: result.count };
  }

  category(name: string) {
    if (name.includes('marketplace') || name.includes('product') || name.includes('cart') || name.includes('order')) return PlatformEventCategory.MARKETPLACE;
    if (name.includes('subscription') || name.includes('premium')) return PlatformEventCategory.SUBSCRIPTION;
    if (name.includes('family') || name.includes('child') || name.includes('pregnancy')) return PlatformEventCategory.FAMILY;
    if (name.includes('community') || name.includes('post') || name.includes('comment')) return PlatformEventCategory.COMMUNITY;
    if (name.includes('appointment') || name.includes('telemedicine') || name.includes('healthcare')) return PlatformEventCategory.HEALTHCARE;
    if (name.includes('referral') || name.includes('invite')) return PlatformEventCategory.REFERRAL;
    if (name.includes('ad_')) return PlatformEventCategory.ADVERTISING;
    if (name.includes('leia')) return PlatformEventCategory.LEIA;
    if (name.includes('form') || name.includes('signup') || name === 'conversion') return PlatformEventCategory.CONVERSION;
    if (name.includes('video') || name.includes('article') || name.includes('podcast') || name.includes('knowledge') || name.includes('faq')) return PlatformEventCategory.CONTENT;
    if (name.includes('language')) return PlatformEventCategory.LOCALIZATION;
    if (name.includes('social')) return PlatformEventCategory.SOCIAL;
    if (name === 'page_view' || name === 'exit_page') return PlatformEventCategory.NAVIGATION;
    return PlatformEventCategory.ENGAGEMENT;
  }
}
