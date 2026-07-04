import { Injectable } from '@nestjs/common';
import { MarketplaceListingStatus, Prisma } from '@prisma/client';
import { PrismaService } from '../../database/prisma.service';
import type {
  CreateMarketplaceCategoryDto,
  CreateMarketplaceListingDto,
  PageQueryDto,
} from '../ecosystem/dto/ecosystem.dto';

@Injectable()
export class MarketplaceService {
  constructor(private readonly prisma: PrismaService) {}

  listings(query: PageQueryDto) {
    return this.prisma.marketplaceListing.findMany({
      where: {
        status: MarketplaceListingStatus.ACTIVE,
        ...(query.country ? { countries: { has: query.country.toUpperCase() } } : {}),
        ...(query.language ? { languages: { has: query.language } } : {}),
      },
      include: { category: true, brand: true },
      orderBy: [{ sponsored: 'desc' }, { featured: 'desc' }, { createdAt: 'desc' }],
      skip: (query.page - 1) * query.pageSize,
      take: query.pageSize,
    });
  }

  categories() {
    return this.prisma.marketplaceCategory.findMany({
      where: { active: true },
      orderBy: [{ sortOrder: 'asc' }, { name: 'asc' }],
    });
  }

  createCategory(dto: CreateMarketplaceCategoryDto) {
    return this.prisma.marketplaceCategory.create({
      data: { ...dto, slug: dto.slug.toLowerCase(), locale: dto.locale ?? 'en' },
    });
  }

  createListing(dto: CreateMarketplaceListingDto) {
    return this.prisma.marketplaceListing.create({
      data: {
        categoryId: dto.categoryId,
        brandId: dto.brandId,
        sellerAccountId: dto.sellerAccountId,
        type: dto.type,
        name: dto.name,
        slug: dto.slug.toLowerCase(),
        description: dto.description,
        price: dto.price === undefined ? undefined : new Prisma.Decimal(dto.price),
        currency: dto.currency?.toUpperCase() ?? 'USD',
        countries: dto.countries?.map((country) => country.toUpperCase()) ?? [],
        languages: dto.languages ?? [],
        featured: dto.featured ?? false,
        sponsored: dto.sponsored ?? false,
        sponsorLabel: dto.sponsorLabel,
        recommendationData: (dto.recommendationData ?? {}) as Prisma.InputJsonValue,
      },
      include: { category: true, brand: true },
    });
  }

  adminDashboard() {
    return Promise.all([
      this.prisma.marketplaceListing.groupBy({ by: ['status'], _count: true }),
      this.prisma.marketplaceOrder.groupBy({ by: ['status'], _count: true, _sum: { total: true } }),
      this.prisma.marketplaceBrand.count(),
      this.prisma.marketplaceCategory.count(),
    ]).then(([listings, orders, brands, categories]) => ({
      listings,
      orders,
      brands,
      categories,
    }));
  }
}
