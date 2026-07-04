import { ContentStatus, MediaType } from '@prisma/client';
import { CmsService } from './cms.service';

describe('CmsService', () => {
  it('creates an article with SEO, categories and tags', async () => {
    const prisma = { article: { create: jest.fn().mockResolvedValue({ id: 'article-1' }) } };
    const service = new CmsService(prisma as never);
    await service.createArticle({
      title: 'Pregnancy guide',
      slug: 'Pregnancy-Guide',
      content: 'Content',
      status: ContentStatus.PUBLISHED,
      categoryIds: ['3c6c4cb7-a1ca-43ab-818d-0e8a2625f2e6'],
      tagIds: ['ce2cbc44-7baf-488b-8f79-da66cb4052ad'],
      seo: { metaTitle: 'Pregnancy guide | Blossom Baby' },
    });
    expect(prisma.article.create).toHaveBeenCalledWith(
      expect.objectContaining({
        data: expect.objectContaining({
          slug: 'pregnancy-guide',
          seo: expect.any(Object),
          categories: expect.any(Object),
          tags: expect.any(Object),
        }),
      }),
    );
  });

  it('creates video, category, tag and media records', async () => {
    const prisma = {
      video: { create: jest.fn().mockResolvedValue({ id: 'video-1' }) },
      category: { create: jest.fn().mockResolvedValue({ id: 'category-1' }) },
      tag: { create: jest.fn().mockResolvedValue({ id: 'tag-1' }) },
      mediaAsset: { create: jest.fn().mockResolvedValue({ id: 'media-1' }) },
    };
    const service = new CmsService(prisma as never);
    await service.createVideo({ title: 'Leia video', slug: 'Leia-Video' });
    await service.createCategory({ name: 'AI', slug: 'AI' });
    await service.createTag({ name: 'Leia', slug: 'Leia' });
    await service.createMedia({
      name: 'Leia image',
      slug: 'Leia-Image',
      type: MediaType.IMAGE,
      mimeType: 'image/webp',
      size: 1024,
      url: 'https://cdn.example.com/leia.webp',
    });
    expect(prisma.video.create).toHaveBeenCalled();
    expect(prisma.category.create).toHaveBeenCalled();
    expect(prisma.tag.create).toHaveBeenCalled();
    expect(prisma.mediaAsset.create).toHaveBeenCalled();
  });
});
