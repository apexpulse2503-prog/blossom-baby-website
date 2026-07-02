import { Injectable, NotFoundException } from '@nestjs/common';
import { ContentStatus, Prisma } from '@prisma/client';
import { PrismaService } from '../../database/prisma.service';
import type {
  ContentQueryDto,
  CreateArticleDto,
  CreateFaqDto,
  CreateMediaDto,
  CreatePageDto,
  CreatePodcastDto,
  CreateTaxonomyDto,
  CreateVideoDto,
  SeoDto,
  UpdateArticleDto,
  UpdatePodcastDto,
  UpdateVideoDto,
  UpdatePageDto,
  UpdateFaqDto,
  UpdateMediaDto,
} from './dto/cms.dto';

const contentInclude = {
  seo: true,
  categories: { include: { category: true } },
  tags: { include: { tag: true } },
} as const;

@Injectable()
export class CmsService {
  constructor(private readonly prisma: PrismaService) {}

  async articles(query: ContentQueryDto, admin = false) {
    const where: Prisma.ArticleWhereInput = {
      ...(!admin ? { status: ContentStatus.PUBLISHED, publishedAt: { lte: new Date() } } : {}),
      locale: query.locale,
      featured: query.featured,
      categories: query.category ? { some: { category: { slug: query.category } } } : undefined,
      tags: query.tag ? { some: { tag: { slug: query.tag } } } : undefined,
    };
    return this.paginate('article', where, query, contentInclude);
  }

  async article(slug: string) {
    const item = await this.prisma.article.findFirst({
      where: { slug, status: ContentStatus.PUBLISHED, publishedAt: { lte: new Date() } },
      include: { ...contentInclude, featuredImage: true, author: { select: { id: true, profile: true } } },
    });
    if (!item) throw new NotFoundException('Article not found');
    return item;
  }

  createArticle(dto: CreateArticleDto) {
    const {
      categoryIds = [],
      tagIds = [],
      seo,
      authorId,
      featuredImageId,
      scheduledAt,
      relatedArticleIds,
      ...data
    } = dto;
    return this.prisma.article.create({
      data: {
        ...data,
        slug: dto.slug.toLowerCase(),
        author: authorId ? { connect: { id: authorId } } : undefined,
        featuredImage: featuredImageId ? { connect: { id: featuredImageId } } : undefined,
        scheduledAt: scheduledAt ? new Date(scheduledAt) : undefined,
        publishedAt: dto.status === ContentStatus.PUBLISHED ? new Date() : undefined,
        relatedArticleIds: relatedArticleIds ?? [],
        seo: seo ? { create: this.seo(seo) } : undefined,
        categories: { create: categoryIds.map((categoryId) => ({ categoryId })) },
        tags: { create: tagIds.map((tagId) => ({ tagId })) },
      },
      include: contentInclude,
    });
  }

  updateArticle(id: string, dto: UpdateArticleDto) {
    const { categoryIds, tagIds, seo, scheduledAt, featuredImageId, authorId, ...data } = dto;
    return this.prisma.article.update({
      where: { id },
      data: {
        ...data,
        slug: dto.slug?.toLowerCase(),
        scheduledAt: scheduledAt ? new Date(scheduledAt) : undefined,
        publishedAt: dto.status === ContentStatus.PUBLISHED ? new Date() : undefined,
        author: authorId ? { connect: { id: authorId } } : undefined,
        featuredImage: featuredImageId ? { connect: { id: featuredImageId } } : undefined,
        categories: categoryIds ? { deleteMany: {}, create: categoryIds.map((categoryId) => ({ categoryId })) } : undefined,
        tags: tagIds ? { deleteMany: {}, create: tagIds.map((tagId) => ({ tagId })) } : undefined,
        seo: seo ? { upsert: { create: this.seo(seo), update: this.seo(seo) } } : undefined,
      },
      include: contentInclude,
    });
  }

  videos(query: ContentQueryDto, admin = false) {
    const where: Prisma.VideoWhereInput = {
      ...(!admin ? { status: ContentStatus.PUBLISHED, publishedAt: { lte: new Date() } } : {}),
      locale: query.locale,
      featured: query.featured,
      categories: query.category ? { some: { category: { slug: query.category } } } : undefined,
      tags: query.tag ? { some: { tag: { slug: query.tag } } } : undefined,
    };
    return this.paginate('video', where, query, contentInclude);
  }

  async video(slug: string) {
    const item = await this.prisma.video.findFirst({
      where: { slug, status: ContentStatus.PUBLISHED, publishedAt: { lte: new Date() } },
      include: { ...contentInclude, thumbnail: true },
    });
    if (!item) throw new NotFoundException('Video not found');
    return item;
  }

  createVideo(dto: CreateVideoDto) {
    const {
      categoryIds = [],
      tagIds = [],
      seo,
      authorId,
      thumbnailId,
      scheduledAt,
      ...data
    } = dto;
    return this.prisma.video.create({
      data: {
        ...data,
        slug: dto.slug.toLowerCase(),
        author: authorId ? { connect: { id: authorId } } : undefined,
        thumbnail: thumbnailId ? { connect: { id: thumbnailId } } : undefined,
        scheduledAt: scheduledAt ? new Date(scheduledAt) : undefined,
        publishedAt: dto.status === ContentStatus.PUBLISHED ? new Date() : undefined,
        seo: seo ? { create: this.seo(seo) } : undefined,
        categories: { create: categoryIds.map((categoryId) => ({ categoryId })) },
        tags: { create: tagIds.map((tagId) => ({ tagId })) },
      },
      include: contentInclude,
    });
  }

  updateVideo(id: string, dto: UpdateVideoDto) {
    const { categoryIds, tagIds, seo, scheduledAt, thumbnailId, authorId, ...data } = dto;
    return this.prisma.video.update({
      where: { id },
      data: {
        ...data,
        slug: dto.slug?.toLowerCase(),
        scheduledAt: scheduledAt ? new Date(scheduledAt) : undefined,
        publishedAt: dto.status === ContentStatus.PUBLISHED ? new Date() : undefined,
        author: authorId ? { connect: { id: authorId } } : undefined,
        thumbnail: thumbnailId ? { connect: { id: thumbnailId } } : undefined,
        categories: categoryIds ? { deleteMany: {}, create: categoryIds.map((categoryId) => ({ categoryId })) } : undefined,
        tags: tagIds ? { deleteMany: {}, create: tagIds.map((tagId) => ({ tagId })) } : undefined,
        seo: seo ? { upsert: { create: this.seo(seo), update: this.seo(seo) } } : undefined,
      },
      include: contentInclude,
    });
  }

  podcasts(query: ContentQueryDto, admin = false) {
    const where: Prisma.PodcastEpisodeWhereInput = {
      ...(!admin ? { status: ContentStatus.PUBLISHED, publishedAt: { lte: new Date() } } : {}),
      locale: query.locale,
      featured: query.featured,
      categories: query.category ? { some: { category: { slug: query.category } } } : undefined,
      tags: query.tag ? { some: { tag: { slug: query.tag } } } : undefined,
    };
    return this.paginate('podcastEpisode', where, query, contentInclude);
  }

  createPodcast(dto: CreatePodcastDto) {
    const {
      categoryIds = [],
      tagIds = [],
      seo,
      authorId,
      audioAssetId,
      scheduledAt,
      ...data
    } = dto;
    return this.prisma.podcastEpisode.create({
      data: {
        ...data,
        slug: dto.slug.toLowerCase(),
        author: authorId ? { connect: { id: authorId } } : undefined,
        audioAsset: audioAssetId ? { connect: { id: audioAssetId } } : undefined,
        scheduledAt: scheduledAt ? new Date(scheduledAt) : undefined,
        publishedAt: dto.status === ContentStatus.PUBLISHED ? new Date() : undefined,
        seo: seo ? { create: this.seo(seo) } : undefined,
        categories: { create: categoryIds.map((categoryId) => ({ categoryId })) },
        tags: { create: tagIds.map((tagId) => ({ tagId })) },
      },
      include: contentInclude,
    });
  }

  async podcast(slug: string) {
    const item = await this.prisma.podcastEpisode.findFirst({
      where: { slug, status: ContentStatus.PUBLISHED, publishedAt: { lte: new Date() } },
      include: { ...contentInclude, audioAsset: true },
    });
    if (!item) throw new NotFoundException('Podcast episode not found');
    return item;
  }

  updatePodcast(id: string, dto: UpdatePodcastDto) {
    const { categoryIds, tagIds, seo, scheduledAt, audioAssetId, authorId, ...data } = dto;
    return this.prisma.podcastEpisode.update({
      where: { id },
      data: {
        ...data,
        slug: dto.slug?.toLowerCase(),
        scheduledAt: scheduledAt ? new Date(scheduledAt) : undefined,
        publishedAt: dto.status === ContentStatus.PUBLISHED ? new Date() : undefined,
        author: authorId ? { connect: { id: authorId } } : undefined,
        audioAsset: audioAssetId ? { connect: { id: audioAssetId } } : undefined,
        categories: categoryIds ? { deleteMany: {}, create: categoryIds.map((categoryId) => ({ categoryId })) } : undefined,
        tags: tagIds ? { deleteMany: {}, create: tagIds.map((tagId) => ({ tagId })) } : undefined,
        seo: seo ? { upsert: { create: this.seo(seo), update: this.seo(seo) } } : undefined,
      },
      include: contentInclude,
    });
  }

  categories() {
    return this.prisma.category.findMany({ orderBy: [{ locale: 'asc' }, { name: 'asc' }] });
  }

  createCategory(dto: CreateTaxonomyDto) {
    return this.prisma.category.create({ data: { ...dto, slug: dto.slug.toLowerCase() } });
  }

  tags() {
    return this.prisma.tag.findMany({ orderBy: { name: 'asc' } });
  }

  createTag(dto: CreateTaxonomyDto) {
    return this.prisma.tag.create({ data: { name: dto.name, slug: dto.slug.toLowerCase() } });
  }

  media() {
    return this.prisma.mediaAsset.findMany({ orderBy: { createdAt: 'desc' } });
  }

  createMedia(dto: CreateMediaDto) {
    return this.prisma.mediaAsset.create({
      data: {
        ...dto,
        slug: dto.slug.toLowerCase(),
        size: BigInt(dto.size),
        metadata: (dto.metadata ?? {}) as Prisma.InputJsonValue,
      },
    });
  }

  updateMedia(id: string, dto: UpdateMediaDto) {
    const { size, metadata, ...data } = dto;
    return this.prisma.mediaAsset.update({ where: { id }, data: {
      ...data,
      slug: dto.slug?.toLowerCase(),
      size: size === undefined ? undefined : BigInt(size),
      metadata: metadata === undefined ? undefined : metadata as Prisma.InputJsonValue,
    }});
  }

  pages() {
    return this.prisma.cmsPage.findMany({ include: { seo: true }, orderBy: { updatedAt: 'desc' } });
  }

  createPage(dto: CreatePageDto) {
    const { seo, ...data } = dto;
    return this.prisma.cmsPage.create({
      data: {
        ...data,
        slug: dto.slug.toLowerCase(),
        sections: dto.sections as Prisma.InputJsonValue,
        scheduledAt: dto.scheduledAt ? new Date(dto.scheduledAt) : undefined,
        publishedAt: dto.status === 'PUBLISHED' ? new Date() : undefined,
        seo: seo ? { create: this.seo(seo) } : undefined,
      },
      include: { seo: true },
    });
  }

  updatePage(id: string, dto: UpdatePageDto) {
    const { seo, sections, scheduledAt, ...data } = dto;
    return this.prisma.cmsPage.update({ where: { id }, data: {
      ...data,
      slug: dto.slug?.toLowerCase(),
      sections: sections as Prisma.InputJsonValue | undefined,
      scheduledAt: scheduledAt ? new Date(scheduledAt) : undefined,
      publishedAt: dto.status === 'PUBLISHED' ? new Date() : undefined,
      seo: seo ? { upsert: { create: this.seo(seo), update: this.seo(seo) } } : undefined,
    }, include: { seo: true } });
  }

  faqs(locale?: string, admin = false) {
    return this.prisma.faqItem.findMany({
      where: {
        locale,
        ...(!admin ? { status: ContentStatus.PUBLISHED } : {}),
      },
      orderBy: [{ sortOrder: 'asc' }, { createdAt: 'asc' }],
    });
  }

  createFaq(dto: CreateFaqDto) {
    return this.prisma.faqItem.create({ data: dto });
  }

  updateFaq(id: string, dto: UpdateFaqDto) {
    return this.prisma.faqItem.update({ where: { id }, data: dto });
  }

  async knowledge(query: ContentQueryDto) {
    const categorySlugs = ['pregnancy', 'baby', 'motherhood', 'healthcare', 'family', 'community', 'leia', 'technology', 'ai'];
    const category = query.category && categorySlugs.includes(query.category) ? query.category : undefined;
    return this.articles({ ...query, category });
  }

  private seo(dto: SeoDto) {
    return {
      ...dto,
      keywords: dto.keywords ?? [],
      openGraph: (dto.openGraph ?? {}) as Prisma.InputJsonValue,
      structuredData: (dto.structuredData ?? {}) as Prisma.InputJsonValue,
    };
  }

  private async paginate(
    model: 'article' | 'video' | 'podcastEpisode',
    where: object,
    query: ContentQueryDto,
    include: object,
  ) {
    const skip = (query.page - 1) * query.pageSize;
    const delegate = this.prisma[model] as unknown as {
      findMany(args: object): Promise<unknown[]>;
      count(args: object): Promise<number>;
    };
    const [items, total] = await Promise.all([
      delegate.findMany({ where, include, orderBy: { publishedAt: 'desc' }, skip, take: query.pageSize }),
      delegate.count({ where }),
    ]);
    return { items, total, page: query.page, pageSize: query.pageSize };
  }
}
