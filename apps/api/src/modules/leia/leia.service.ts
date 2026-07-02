import { ForbiddenException, Injectable, NotFoundException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { ConversationRole, Prisma } from '@prisma/client';
import { PrismaService } from '../../database/prisma.service';
import { EncryptionService } from '../../common/security/encryption.service';
import type { AuthenticatedUser } from '../../common/types/request-with-context';
import type {
  LeiaChatDto,
  LeiaFeedbackDto,
  PersonalizationDto,
  RecommendationOutcomeDto,
  RecommendationQueryDto,
  SearchQueryDto,
  LeiaContextQueryDto,
} from './dto/leia.dto';
import { LeiaSafetyService } from './leia-safety.service';
import { RecommendationsService } from './recommendations.service';
import { SearchService } from './search.service';

@Injectable()
export class LeiaService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly safety: LeiaSafetyService,
    private readonly searchService: SearchService,
    private readonly recommendations: RecommendationsService,
    private readonly config: ConfigService,
    private readonly encryption: EncryptionService,
  ) {}

  async chat(dto: LeiaChatDto, user?: AuthenticatedUser) {
    const assessment = this.safety.assess(dto.message);
    const conversation = dto.conversationId
      ? await this.authorizedConversation(dto.conversationId, dto.sessionId, user?.id)
      : await this.prisma.leiaConversation.create({
          data: {
            userId: user?.id,
            sessionId: dto.sessionId ?? `anonymous_${crypto.randomUUID()}`,
            anonymousId: dto.anonymousId,
            language: dto.language ?? 'en',
            country: dto.country?.toUpperCase(),
            mode: dto.mode ?? 'text',
            title: this.redact(dto.message).slice(0, 120),
            metadata: (dto.metadata ?? {}) as Prisma.InputJsonValue,
          },
        });
    const started = performance.now();
    const search = assessment.emergencyResourcesRequired
      ? []
      : await this.searchService.search({
          q: dto.quickTopic ?? dto.message,
          language: dto.language,
          country: dto.country,
          limit: 5,
        });
    const answer = this.answer(dto.message, assessment, search);
    const citations = search.slice(0, 3).map((item) => ({
      sourceId: item.id,
      title: item.title,
      url: item.url,
    }));
    const [userMessage, leiaMessage] = await this.prisma.$transaction(async (tx) => {
      const input = await tx.leiaMessage.create({
        data: {
          conversationId: conversation.id,
          role: ConversationRole.USER,
          content: this.encryption.encrypt(dto.message),
          redactedContent: this.redact(dto.message),
          language: dto.language ?? 'en',
        },
      });
      const output = await tx.leiaMessage.create({
        data: {
          conversationId: conversation.id,
          role: ConversationRole.LEIA,
          content: this.encryption.encrypt(answer),
          redactedContent: answer,
          language: dto.language ?? 'en',
          citations,
          modelProvider: this.config.get<string>('leia.provider', 'retrieval-fallback'),
          modelVersion: this.config.get<string>('leia.model', 'rules-v1'),
          latencyMs: Math.round(performance.now() - started),
        },
      });
      await tx.leiaSafetyAssessment.create({
        data: {
          conversationId: conversation.id,
          ...assessment,
          reasons: assessment.reasons,
        },
      });
      await tx.leiaConversation.update({
        where: { id: conversation.id },
        data: { lastMessageAt: new Date() },
      });
      return [input, output];
    });
    void userMessage;
    return {
      conversationId: conversation.id,
      messageId: leiaMessage.id,
      text: answer,
      citations,
      recommendedActions: assessment.emergencyResourcesRequired
        ? ['Contact local emergency services now', 'Seek immediate professional help']
        : search.slice(0, 3).map((item) => item.url),
      requiresProfessionalHelp: assessment.medicalDisclaimerRequired,
      safety: assessment,
    };
  }

  async history(conversationId: string, sessionId?: string, userId?: string) {
    const conversation = await this.authorizedConversation(conversationId, sessionId, userId);
    const messages = await this.prisma.leiaMessage.findMany({
      where: { conversationId: conversation.id },
      orderBy: { createdAt: 'asc' },
    });
    return messages.map((message) => ({
      ...message,
      content: this.encryption.decrypt(message.content),
    }));
  }

  feedback(dto: LeiaFeedbackDto) {
    return this.prisma.leiaFeedback.create({ data: dto });
  }

  recommend(query: RecommendationQueryDto, userId?: string) {
    return this.recommendations.generate(query, userId);
  }

  recommendationOutcome(dto: RecommendationOutcomeDto) {
    return this.prisma.leiaRecommendationOutcome.create({
      data: { recommendationId: dto.recommendationId, outcome: dto.outcome },
    });
  }

  search(query: SearchQueryDto) {
    return this.searchService.search(query);
  }

  async personalization(dto: PersonalizationDto, userId?: string) {
    const profile = userId
      ? await this.prisma.personalizationProfile.findUnique({ where: { userId } })
      : null;
    const recommendations = await this.recommendations.generate(
      {
        language: dto.language,
        country: dto.country,
        pagePath: dto.pagePath,
        anonymousId: dto.anonymousId,
        limit: 8,
      },
      userId,
    );
    return {
      welcome: profile?.preferredTopics.length
        ? `Continue with ${profile.preferredTopics[0]}`
        : 'How can Leia support your family today?',
      suggestions: recommendations.slice(0, 4).map((item) => item.title),
      contentFeedIds: recommendations.map((item) => item.targetId),
      notificationTopics: profile?.preferredTopics ?? [],
      generatedAt: new Date().toISOString(),
      expiresAt: new Date(Date.now() + 3600000).toISOString(),
    };
  }

  async insights(from?: string, to?: string) {
    const range = {
      gte: from ? new Date(from) : new Date(Date.now() - 30 * 86400000),
      lte: to ? new Date(to) : new Date(),
    };
    const [volume, countries, languages, feedback, recommendations, questions] = await Promise.all([
      this.prisma.leiaConversation.count({ where: { createdAt: range } }),
      this.prisma.leiaConversation.groupBy({ by: ['country'], where: { createdAt: range }, _count: true, orderBy: { _count: { country: 'desc' } }, take: 20 }),
      this.prisma.leiaConversation.groupBy({ by: ['language'], where: { createdAt: range }, _count: true, orderBy: { _count: { language: 'desc' } } }),
      this.prisma.leiaFeedback.aggregate({ where: { createdAt: range }, _avg: { rating: true }, _count: true }),
      this.prisma.leiaRecommendationOutcome.groupBy({ by: ['outcome'], where: { createdAt: range }, _count: true }),
      this.prisma.leiaMessage.findMany({ where: { role: ConversationRole.USER, createdAt: range }, select: { redactedContent: true }, take: 1000 }),
    ]);
    const topics = new Map<string, number>();
    for (const row of questions) {
      for (const word of (row.redactedContent ?? '').toLowerCase().split(/\W+/).filter((word) => word.length > 5)) {
        topics.set(word, (topics.get(word) ?? 0) + 1);
      }
    }
    return {
      conversationVolume: volume,
      countries,
      languages,
      satisfaction: feedback,
      recommendationUsage: recommendations,
      popularTopics: [...topics.entries()].sort((a, b) => b[1] - a[1]).slice(0, 20),
    };
  }

  async context(query: LeiaContextQueryDto, userId: string) {
    const membership = await this.prisma.familyMember.findUnique({
      where: { familyId_userId: { familyId: query.familyId, userId } },
    });
    if (!membership) throw new ForbiddenException();
    const [family, child, pregnancy, calendar, documents, healthcare, marketplace, community] =
      await Promise.all([
        this.prisma.family.findUnique({ where: { id: query.familyId }, include: { members: true } }),
        query.childId ? this.prisma.childProfile.findFirst({ where: { id: query.childId, familyId: query.familyId }, include: { records: { orderBy: { occurredAt: 'desc' }, take: 20 } } }) : null,
        query.pregnancyId ? this.prisma.pregnancyProfile.findFirst({ where: { id: query.pregnancyId, familyId: query.familyId } }) : null,
        this.prisma.calendarEvent.findMany({ where: { familyId: query.familyId, startsAt: { gte: new Date() } }, orderBy: { startsAt: 'asc' }, take: 20 }),
        this.prisma.familyDocument.findMany({ where: { familyId: query.familyId }, select: { id: true, type: true, title: true, updatedAt: true }, orderBy: { updatedAt: 'desc' }, take: 20 }),
        this.prisma.healthcareReferral.findMany({ where: { familyId: query.familyId }, orderBy: { createdAt: 'desc' }, take: 10 }),
        this.prisma.leiaRecommendation.findMany({ where: { userId, kind: { in: ['PRODUCT', 'SERVICE'] }, expiresAt: { gt: new Date() } }, orderBy: { score: 'desc' }, take: 10 }),
        this.prisma.communityMembership.findMany({ where: { userId }, include: { community: true }, take: 10 }),
      ]);
    return {
      family,
      child,
      pregnancy,
      calendar,
      documents,
      healthcare,
      marketplace,
      community,
      privacy: {
        medicalRecordPayloadsExcluded: true,
        documentContentsExcluded: true,
        permission: membership.permission,
      },
    };
  }

  private async authorizedConversation(id: string, sessionId?: string, userId?: string) {
    const conversation = await this.prisma.leiaConversation.findUnique({ where: { id } });
    if (!conversation) throw new NotFoundException('Conversation not found');
    if (conversation.userId && conversation.userId !== userId) throw new ForbiddenException();
    if (!conversation.userId && conversation.sessionId !== sessionId) throw new ForbiddenException();
    return conversation;
  }

  private answer(
    question: string,
    assessment: ReturnType<LeiaSafetyService['assess']>,
    sources: Awaited<ReturnType<SearchService['search']>>,
  ) {
    if (assessment.emergencyResourcesRequired) {
      return 'This may be urgent. Please contact your local emergency services or an appropriate qualified professional immediately. Leia cannot provide emergency care.';
    }
    const providerConfigured = Boolean(this.config.get<string>('leia.apiKey'));
    if (!providerConfigured) {
      const sourceText = sources.length
        ? ` I found these relevant Blossom Baby resources: ${sources.slice(0, 3).map((item) => item.title).join('; ')}.`
        : '';
      const disclaimer = assessment.medicalDisclaimerRequired
        ? ' This is educational information, not a diagnosis or prescription; please consult a qualified healthcare professional.'
        : '';
      return `Leia's approved AI provider is not configured yet, so I will not invent an answer to "${this.redact(question).slice(0, 180)}".${sourceText}${disclaimer}`;
    }
    return 'The approved model provider adapter is configured but must be implemented before generated answers are enabled.';
  }

  private redact(text: string) {
    return text
      .replace(/\b[\w.+-]+@[\w.-]+\.[A-Za-z]{2,}\b/g, '[email]')
      .replace(/\+?\d[\d\s().-]{7,}\d/g, '[phone]');
  }
}
