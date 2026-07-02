import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import {
  FormSource,
  FormStatus,
  FormType,
  LeadActivityType,
  LeadSource,
  LeadStatus,
  LeadType,
  Prisma,
} from '@prisma/client';
import { PrismaService } from '../../database/prisma.service';
import { BusinessAccountsService } from '../business-accounts/business-accounts.service';
import { EmailService } from '../email/email.service';
import {
  adminNotificationEmail,
  confirmationEmail,
} from '../email/email.templates';
import { LeadScoringService } from '../leads/lead-scoring.service';
import { NewsletterService } from '../newsletter/newsletter.service';
import type { CreateFormSubmissionDto } from './dto/create-form-submission.dto';
import type { FormsQueryDto } from './dto/forms-query.dto';
import type { FormRequestContext } from './forms.types';

@Injectable()
export class FormsService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly scoring: LeadScoringService,
    private readonly businessAccounts: BusinessAccountsService,
    private readonly newsletter: NewsletterService,
    private readonly email: EmailService,
    private readonly config: ConfigService,
  ) {}

  async submit(
    formType: FormType,
    dto: CreateFormSubmissionDto,
    context: FormRequestContext,
  ) {
    const input = this.normalize(dto);
    this.validate(formType, input);
    const leadType = this.leadType(formType, input);
    const score = this.scoring.calculate(formType, input);

    const result = await this.prisma.$transaction(async (tx) => {
      const submission = await tx.formSubmission.create({
        data: {
          formType,
          source: input.source ?? FormSource.WEBSITE,
          fullName: input.fullName,
          email: input.email,
          phone: input.phone,
          country: input.country,
          language: input.language ?? 'en',
          company: input.company,
          role: input.role,
          message: input.message,
          sourcePage: input.sourcePage ?? input.landingPage,
          utmSource: input.utmSource ?? input.utm?.source,
          utmMedium: input.utmMedium ?? input.utm?.medium,
          utmCampaign: input.utmCampaign ?? input.utm?.campaign,
          utmContent: input.utmContent ?? input.utm?.content,
          utmTerm: input.utmTerm ?? input.utm?.term,
          userAgent: context.userAgent,
          ipAddress: context.ipAddress,
          deviceType: input.deviceType ?? context.deviceType,
          browser: input.browser ?? context.browser,
          metadata: this.metadata(input, context) as Prisma.InputJsonValue,
        },
      });
      const lead = await tx.lead.create({
        data: {
          formSubmissionId: submission.id,
          leadType,
          source: this.leadSource(input),
          fullName: input.fullName,
          email: input.email,
          phone: input.phone,
          country: input.country,
          language: input.language ?? 'en',
          companyName: input.company,
          role: input.role,
          message: input.message,
          score,
          tags: this.tags(formType, input),
          metadata: this.metadata(input, context) as Prisma.InputJsonValue,
          activities: {
            create: {
              type: LeadActivityType.FORM_SUBMITTED,
              description: `${formType} form submitted`,
              metadata: {
                formSubmissionId: submission.id,
                sourcePage: input.sourcePage ?? input.landingPage,
              },
            },
          },
        },
      });
      const businessAccount = await this.businessAccounts.createForLead(tx, lead, input);
      if (businessAccount) {
        await tx.leadActivity.create({
          data: {
            leadId: lead.id,
            type: LeadActivityType.PROFILE_CREATED,
            description: 'Business account profile created',
            metadata: { businessAccountId: businessAccount.id },
          },
        });
      }
      if (leadType === LeadType.NEWSLETTER_SUBSCRIBER && input.email) {
        await this.newsletter.upsertSubscriber(tx, lead.id, input.email, input);
      }
      await tx.auditLog.create({
        data: {
          event: 'business.form_submitted',
          resource: 'form_submission',
          resourceId: submission.id,
          requestId: context.requestId,
          ipHash: context.ipAddress,
          metadata: { formType, leadId: lead.id, leadScore: score },
        },
      });
      return { submission, lead, businessAccount };
    });

    await this.queueEmails(formType, input, result.submission.id, result.lead.id);
    return {
      id: result.submission.id,
      formSubmission: result.submission,
      lead: result.lead,
      businessAccount: result.businessAccount,
    };
  }

  async list(query: FormsQueryDto) {
    const where: Prisma.FormSubmissionWhereInput = {
      deletedAt: null,
      formType: query.formType,
      status: query.status,
      country: query.country?.toUpperCase(),
      language: query.language,
    };
    const skip = (query.page - 1) * query.pageSize;
    const [items, total] = await this.prisma.$transaction([
      this.prisma.formSubmission.findMany({
        where,
        include: { lead: true },
        orderBy: { createdAt: 'desc' },
        skip,
        take: query.pageSize,
      }),
      this.prisma.formSubmission.count({ where }),
    ]);
    return { items, page: query.page, pageSize: query.pageSize, total };
  }

  async get(id: string) {
    const submission = await this.prisma.formSubmission.findFirst({
      where: { id, deletedAt: null },
      include: {
        lead: {
          include: {
            notes: { orderBy: { createdAt: 'desc' } },
            activities: { orderBy: { occurredAt: 'desc' } },
            businessAccount: {
              include: {
                healthcareProfile: true,
                advertiserProfile: true,
                investorProfile: true,
              },
            },
            newsletter: true,
          },
        },
      },
    });
    if (!submission) throw new NotFoundException('Form submission not found');
    return submission;
  }

  async updateStatus(id: string, status: FormStatus, actorId?: string) {
    const submission = await this.get(id);
    const leadStatus =
      status === FormStatus.CONVERTED
        ? LeadStatus.CONVERTED
        : status === FormStatus.QUALIFIED
          ? LeadStatus.QUALIFIED
          : status === FormStatus.CONTACTED
            ? LeadStatus.CONTACTED
            : status === FormStatus.REJECTED
              ? LeadStatus.REJECTED
              : status === FormStatus.ARCHIVED
                ? LeadStatus.ARCHIVED
                : undefined;
    await this.prisma.$transaction([
      this.prisma.formSubmission.update({ where: { id }, data: { status } }),
      ...(submission.lead && leadStatus
        ? [
            this.prisma.lead.update({
              where: { id: submission.lead.id },
              data: { status: leadStatus },
            }),
            this.prisma.leadActivity.create({
              data: {
                leadId: submission.lead.id,
                actorId,
                type: LeadActivityType.STATUS_CHANGED,
                description: `Form status changed to ${status}`,
                metadata: { formStatus: status, leadStatus },
              },
            }),
          ]
        : []),
    ]);
    return this.get(id);
  }

  async remove(id: string, actorId?: string) {
    const submission = await this.get(id);
    await this.prisma.$transaction([
      this.prisma.formSubmission.update({
        where: { id },
        data: { status: FormStatus.ARCHIVED, deletedAt: new Date() },
      }),
      ...(submission.lead
        ? [
            this.prisma.lead.update({
              where: { id: submission.lead.id },
              data: { status: LeadStatus.ARCHIVED, archivedAt: new Date() },
            }),
            this.prisma.leadActivity.create({
              data: {
                leadId: submission.lead.id,
                actorId,
                type: LeadActivityType.STATUS_CHANGED,
                description: 'Form and lead archived',
              },
            }),
          ]
        : []),
    ]);
    return { archived: true };
  }

  private validate(formType: FormType, input: CreateFormSubmissionDto) {
    if (input.honeypot?.trim()) {
      throw new BadRequestException('Submission rejected');
    }
    if (this.config.get<boolean>('security.recaptchaRequired') && !input.captchaToken) {
      throw new BadRequestException('Human verification is required');
    }
    if (formType !== FormType.ASK_LEIA && !input.email) {
      throw new BadRequestException('Email is required for this form');
    }
    const companyRequired = new Set<FormType>([
      FormType.ADVERTISER,
      FormType.HEALTHCARE_PARTNER,
      FormType.INVESTOR,
      FormType.PARTNER,
    ]);
    if (
      companyRequired.has(formType) &&
      !input.company &&
      !input.attributes?.company &&
      !input.attributes?.organization
    ) {
      throw new BadRequestException('Company or organization is required');
    }
  }

  private normalize(dto: CreateFormSubmissionDto): CreateFormSubmissionDto {
    const attributes = dto.attributes ?? {};
    return {
      ...dto,
      fullName: dto.fullName?.trim(),
      email: dto.email?.trim().toLowerCase(),
      phone: dto.phone?.trim(),
      country: dto.country?.trim().toUpperCase(),
      language: dto.language?.trim().toLowerCase() || 'en',
      company:
        dto.company?.trim() ??
        this.stringValue(attributes.company) ??
        this.stringValue(attributes.organization),
      role: dto.role?.trim() ?? this.stringValue(attributes.role),
      message: dto.message?.trim() ?? this.stringValue(attributes.message),
      sourcePage: dto.sourcePage ?? dto.landingPage,
      budgetRange: dto.budgetRange ?? this.stringValue(attributes.advertisingBudget),
      campaignInterest:
        dto.campaignInterest ?? this.stringValue(attributes.campaignInterest),
      investmentRange: dto.investmentRange ?? this.stringValue(attributes.investmentSize),
    };
  }

  private leadType(formType: FormType, input: CreateFormSubmissionDto): LeadType {
    const legacy = input.leadType?.toLowerCase();
    if (legacy === 'pregnant-woman') return LeadType.PREGNANT_USER;
    if (legacy === 'parent') return LeadType.PARENT;
    if (['healthcare-professional', 'clinic', 'hospital'].includes(legacy ?? '')) {
      return LeadType.HEALTHCARE_PARTNER;
    }
    if (['advertiser', 'brand'].includes(legacy ?? '')) return LeadType.ADVERTISER;
    if (legacy === 'investor') return LeadType.INVESTOR;
    if (legacy === 'newsletter-subscriber') return LeadType.NEWSLETTER_SUBSCRIBER;
    if (legacy === 'media') return LeadType.MEDIA_CONTACT;
    const mapping: Record<FormType, LeadType> = {
      EARLY_ACCESS: LeadType.EARLY_ACCESS_USER,
      NEWSLETTER: LeadType.NEWSLETTER_SUBSCRIBER,
      CONTACT: LeadType.PARENT,
      HEALTHCARE_PARTNER: LeadType.HEALTHCARE_PARTNER,
      ADVERTISER: LeadType.ADVERTISER,
      INVESTOR: LeadType.INVESTOR,
      PRESS: LeadType.PRESS,
      PARTNER: LeadType.PARTNER,
      ASK_LEIA: LeadType.PARENT,
      MEDIA_REQUEST: LeadType.MEDIA_CONTACT,
    };
    return mapping[formType];
  }

  private leadSource(input: CreateFormSubmissionDto): LeadSource {
    const source = (input.utmSource ?? input.utm?.source ?? input.referralSource)?.toLowerCase();
    if (source?.includes('email')) return LeadSource.EMAIL;
    if (source?.includes('facebook') || source?.includes('instagram') || source?.includes('tiktok')) {
      return LeadSource.SOCIAL;
    }
    if (input.utmMedium?.includes('paid')) return LeadSource.PAID;
    if (source && source !== 'direct') return LeadSource.REFERRAL;
    return LeadSource.WEBSITE_FORM;
  }

  private tags(formType: FormType, input: CreateFormSubmissionDto) {
    return [...new Set([formType.toLowerCase(), ...(input.tags ?? [])].filter(Boolean))];
  }

  private metadata(input: CreateFormSubmissionDto, context: FormRequestContext) {
    return JSON.parse(JSON.stringify({
      ...(input.metadata ?? {}),
      attributes: input.attributes ?? {},
      consent: input.consent ?? {
        privacy: input.privacyConsent ?? false,
        marketing: input.marketingConsent ?? false,
      },
      anonymousId: input.anonymousId,
      sessionId: input.sessionId,
      operatingSystem: input.operatingSystem,
      sourceForm: input.sourceForm,
      requestId: context.requestId,
      botProtection: {
        honeypotPassed: !input.honeypot,
        captchaSupplied: Boolean(input.captchaToken),
      },
    })) as Record<string, unknown>;
  }

  private async queueEmails(
    formType: FormType,
    input: CreateFormSubmissionDto,
    submissionId: string,
    leadId: string,
  ) {
    if (input.email) {
      await this.email.enqueue(
        confirmationEmail(formType, {
          email: input.email,
          fullName: input.fullName,
          language: input.language ?? 'en',
          submissionId,
        }),
      );
    }
    const notifyTypes: FormType[] = [
      FormType.EARLY_ACCESS,
      FormType.CONTACT,
      FormType.HEALTHCARE_PARTNER,
      FormType.ADVERTISER,
      FormType.INVESTOR,
      FormType.PARTNER,
      FormType.PRESS,
    ];
    if (notifyTypes.includes(formType)) {
      for (const adminEmail of this.config.get<string[]>('email.adminRecipients', [])) {
        await this.email.enqueue(
          adminNotificationEmail(formType, {
            adminEmail,
            submissionId,
            leadId,
            email: input.email,
            company: input.company,
          }),
        );
      }
    }
  }

  private stringValue(value: unknown) {
    return typeof value === 'string' && value.trim() ? value.trim() : undefined;
  }
}
