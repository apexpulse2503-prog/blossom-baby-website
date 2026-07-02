import { Injectable, NotFoundException } from '@nestjs/common';
import { FormType, LeadActivityType, LeadStatus, LeadType, Prisma } from '@prisma/client';
import { PrismaService } from '../../database/prisma.service';
import type {
  AddLeadNoteDto,
  AddLeadTagsDto,
  CrmLeadsQueryDto,
  UpdateLeadDto,
} from './dto/crm.dto';

@Injectable()
export class CrmService {
  constructor(private readonly prisma: PrismaService) {}

  async list(query: CrmLeadsQueryDto) {
    const where: Prisma.LeadWhereInput = {
      archivedAt: null,
      leadType: query.leadType,
      status: query.status,
      country: query.country?.toUpperCase(),
      language: query.language,
      score: query.minScore === undefined ? undefined : { gte: query.minScore },
      tags: query.tag ? { has: query.tag } : undefined,
      ...(query.search
        ? {
            OR: [
              { fullName: { contains: query.search, mode: 'insensitive' } },
              { email: { contains: query.search, mode: 'insensitive' } },
              { companyName: { contains: query.search, mode: 'insensitive' } },
              { message: { contains: query.search, mode: 'insensitive' } },
            ],
          }
        : {}),
    };
    const skip = (query.page - 1) * query.pageSize;
    const [items, total] = await this.prisma.$transaction([
      this.prisma.lead.findMany({
        where,
        include: { formSubmission: true, businessAccount: true, newsletter: true },
        orderBy: [{ score: 'desc' }, { createdAt: 'desc' }],
        skip,
        take: query.pageSize,
      }),
      this.prisma.lead.count({ where }),
    ]);
    return { items, page: query.page, pageSize: query.pageSize, total };
  }

  async detail(id: string) {
    const lead = await this.prisma.lead.findUnique({
      where: { id },
      include: {
        formSubmission: true,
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
    });
    if (!lead) throw new NotFoundException('Lead not found');
    return lead;
  }

  async exportCsv(query: CrmLeadsQueryDto) {
    const records: Array<Record<string, unknown>> = [];
    let page = 1; let total = 0;
    do {
      const result = await this.list({ ...query, page, pageSize: 100 });
      records.push(...result.items as unknown as Array<Record<string, unknown>>);
      total = result.total; page += 1;
    } while (records.length < total && page <= 100);
    const columns = ['id','leadType','status','fullName','email','phone','country','language','companyName','role','source','score','tags','assignedToId','createdAt','updatedAt'];
    const cell = (value: unknown) => {
      let serialized = '';
      if (Array.isArray(value)) serialized = value.map((item) => typeof item === 'string' ? item : JSON.stringify(item)).join('|');
      else if (value && typeof value === 'object') serialized = JSON.stringify(value);
      else if (typeof value === 'string') serialized = value;
      else if (typeof value === 'number' || typeof value === 'boolean' || typeof value === 'bigint') serialized = `${value}`;
      return `"${serialized.replaceAll('"', '""')}"`;
    };
    return [columns.join(','), ...records.map((record) => columns.map((column) => cell(record[column])).join(','))].join('\n');
  }

  async update(id: string, dto: UpdateLeadDto, actorId: string) {
    const current = await this.detail(id);
    const updated = await this.prisma.$transaction(async (tx) => {
      const lead = await tx.lead.update({
        where: { id },
        data: {
          status: dto.status,
          assignedToId: dto.assignedToId,
          fullName: dto.fullName,
          companyName: dto.companyName,
          role: dto.role,
          archivedAt: dto.status === LeadStatus.ARCHIVED ? new Date() : undefined,
        },
      });
      await tx.leadActivity.create({
        data: {
          leadId: id,
          actorId,
          type:
            dto.assignedToId && dto.assignedToId !== current.assignedToId
              ? LeadActivityType.ASSIGNED
              : LeadActivityType.STATUS_CHANGED,
          description: 'Lead updated in CRM',
          metadata: dto as Prisma.InputJsonValue,
        },
      });
      return lead;
    });
    return { ...updated, detail: await this.detail(id) };
  }

  async addNote(id: string, dto: AddLeadNoteDto, actorId: string) {
    await this.detail(id);
    return this.prisma.$transaction(async (tx) => {
      const note = await tx.leadNote.create({
        data: { leadId: id, authorId: actorId, body: dto.body.trim() },
      });
      await tx.leadActivity.create({
        data: {
          leadId: id,
          actorId,
          type: LeadActivityType.NOTE_ADDED,
          description: 'CRM note added',
          metadata: { noteId: note.id },
        },
      });
      return note;
    });
  }

  async addTags(id: string, dto: AddLeadTagsDto, actorId: string) {
    const lead = await this.detail(id);
    const tags = [...new Set([...lead.tags, ...dto.tags.map((tag) => tag.trim()).filter(Boolean)])];
    await this.prisma.$transaction([
      this.prisma.lead.update({ where: { id }, data: { tags } }),
      this.prisma.leadActivity.create({
        data: {
          leadId: id,
          actorId,
          type: LeadActivityType.TAG_ADDED,
          description: 'CRM tags added',
          metadata: { tags: dto.tags },
        },
      }),
    ]);
    return { id, tags };
  }

  async dashboard() {
    const [
      totalLeads,
      newLeads,
      earlyAccessCount,
      newsletterCount,
      advertiserLeads,
      healthcareLeads,
      investorLeads,
      countryDistribution,
      languageDistribution,
      recentSubmissions,
    ] = await this.prisma.$transaction([
      this.prisma.lead.count(),
      this.prisma.lead.count({ where: { status: LeadStatus.NEW } }),
      this.prisma.lead.count({ where: { leadType: LeadType.EARLY_ACCESS_USER } }),
      this.prisma.newsletterSubscriber.count(),
      this.prisma.lead.count({ where: { leadType: LeadType.ADVERTISER } }),
      this.prisma.lead.count({ where: { leadType: LeadType.HEALTHCARE_PARTNER } }),
      this.prisma.lead.count({ where: { leadType: LeadType.INVESTOR } }),
      this.prisma.lead.groupBy({
        by: ['country'],
        _count: true,
        orderBy: { _count: { country: 'desc' } },
        take: 25,
      }),
      this.prisma.lead.groupBy({
        by: ['language'],
        _count: true,
        orderBy: { _count: { language: 'desc' } },
      }),
      this.prisma.formSubmission.findMany({
        where: { deletedAt: null },
        select: {
          id: true,
          formType: true,
          status: true,
          fullName: true,
          email: true,
          company: true,
          country: true,
          language: true,
          createdAt: true,
        },
        orderBy: { createdAt: 'desc' },
        take: 20,
      }),
    ]);
    return {
      totalLeads,
      newLeads,
      earlyAccessCount,
      newsletterCount,
      advertiserLeads,
      healthcareLeads,
      investorLeads,
      countryDistribution: countryDistribution.map((item) => ({
        country: item.country ?? 'unknown',
        count: item._count,
      })),
      languageDistribution: languageDistribution.map((item) => ({
        language: item.language,
        count: item._count,
      })),
      recentSubmissions,
      formTypes: Object.values(FormType),
    };
  }
}
