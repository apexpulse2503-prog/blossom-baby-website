import { ForbiddenException, Injectable, NotFoundException } from '@nestjs/common';
import { Prisma } from '@prisma/client';
import { PrismaService } from '../../database/prisma.service';
import type {
  CreateCommentDto,
  CreateCommunityDto,
  CreatePostDto,
  PageQueryDto,
  ReportPostDto,
} from '../ecosystem/dto/ecosystem.dto';

@Injectable()
export class CommunityService {
  constructor(private readonly prisma: PrismaService) {}

  discover(query: PageQueryDto) {
    return this.prisma.communitySpace.findMany({
      where: {
        status: 'ACTIVE',
        visibility: 'PUBLIC',
        ...(query.country ? { country: query.country.toUpperCase() } : {}),
        ...(query.language ? { language: query.language } : {}),
      },
      include: { _count: { select: { memberships: true, posts: true } } },
      skip: (query.page - 1) * query.pageSize,
      take: query.pageSize,
      orderBy: { createdAt: 'desc' },
    });
  }

  create(userId: string, dto: CreateCommunityDto) {
    return this.prisma.communitySpace.create({
      data: {
        ...dto,
        slug: dto.slug.toLowerCase(),
        country: dto.country?.toUpperCase(),
        language: dto.language ?? 'en',
        createdBy: userId,
        memberships: { create: { userId, role: 'owner' } },
      },
    });
  }

  join(communityId: string, userId: string) {
    return this.prisma.communityMembership.upsert({
      where: { communityId_userId: { communityId, userId } },
      update: {},
      create: { communityId, userId },
    });
  }

  async createPost(communityId: string, userId: string, dto: CreatePostDto) {
    const community = await this.prisma.communitySpace.findUnique({ where: { id: communityId } });
    if (!community) throw new NotFoundException('Community not found');
    if (community.visibility !== 'PUBLIC') {
      const member = await this.prisma.communityMembership.findUnique({
        where: { communityId_userId: { communityId, userId } },
      });
      if (!member) throw new ForbiddenException('Community membership required');
    }
    return this.prisma.communityPost.create({
      data: {
        communityId,
        authorId: userId,
        topic: dto.topic,
        title: dto.title,
        content: dto.content,
        locale: dto.locale ?? community.language,
        metadata: (dto.metadata ?? {}) as Prisma.InputJsonValue,
      },
    });
  }

  feed(communityId: string, query: PageQueryDto) {
    return this.prisma.communityPost.findMany({
      where: { communityId, status: 'ACTIVE' },
      include: {
        comments: { where: { status: 'ACTIVE' }, take: 10, orderBy: { createdAt: 'asc' } },
        _count: { select: { comments: true, reactions: true, bookmarks: true } },
      },
      skip: (query.page - 1) * query.pageSize,
      take: query.pageSize,
      orderBy: { createdAt: 'desc' },
    });
  }

  comment(postId: string, userId: string, dto: CreateCommentDto) {
    return this.prisma.communityComment.create({
      data: { postId, authorId: userId, content: dto.content, parentId: dto.parentId },
    });
  }

  like(postId: string, userId: string) {
    return this.prisma.communityReaction.upsert({
      where: { postId_userId_type: { postId, userId, type: 'like' } },
      update: {},
      create: { postId, userId, type: 'like' },
    });
  }

  bookmark(postId: string, userId: string) {
    return this.prisma.communityBookmark.upsert({
      where: { postId_userId: { postId, userId } },
      update: {},
      create: { postId, userId },
    });
  }

  report(postId: string, userId: string, dto: ReportPostDto) {
    return this.prisma.communityReport.create({
      data: { postId, reporterId: userId, reason: dto.reason, details: dto.details },
    });
  }

  moderationQueue() {
    return this.prisma.communityReport.findMany({
      where: { status: 'PENDING_REVIEW' },
      include: { post: true },
      orderBy: { createdAt: 'asc' },
      take: 200,
    });
  }
}
