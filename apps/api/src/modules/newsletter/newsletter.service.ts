import { Injectable } from '@nestjs/common';
import { NewsletterStatus, NewsletterTopic, Prisma } from '@prisma/client';
import type { CreateFormSubmissionDto } from '../forms/dto/create-form-submission.dto';

@Injectable()
export class NewsletterService {
  async upsertSubscriber(
    tx: Prisma.TransactionClient,
    leadId: string,
    email: string,
    input: CreateFormSubmissionDto,
  ) {
    const topics = this.topics(input);
    return tx.newsletterSubscriber.upsert({
      where: { email: email.toLowerCase() },
      create: {
        leadId,
        email: email.toLowerCase(),
        language: input.language ?? 'en',
        country: input.country?.toUpperCase(),
        topics,
        source: input.sourceForm ?? input.sourcePage ?? 'website',
      },
      update: {
        leadId,
        language: input.language,
        country: input.country?.toUpperCase(),
        topics,
        status: NewsletterStatus.PENDING,
        unsubscribedAt: null,
      },
    });
  }

  private topics(input: CreateFormSubmissionDto) {
    const raw =
      input.topics ??
      (Array.isArray(input.attributes?.subscriptions)
        ? input.attributes.subscriptions.filter((value): value is string => typeof value === 'string')
        : []);
    const mapped = raw
      .map((value) => {
        const normalized = value.toUpperCase().replaceAll('-', '_');
        if (normalized === 'LEIA_DAILY' || normalized === 'LEIA_FAMILY') return 'LEIA_WEEKLY';
        return normalized;
      })
      .filter((value): value is NewsletterTopic =>
        Object.values(NewsletterTopic).includes(value as NewsletterTopic),
      );
    return mapped.length ? [...new Set(mapped)] : [NewsletterTopic.GENERAL];
  }
}
