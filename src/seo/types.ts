export type SeoRobots = 'index,follow' | 'noindex,follow' | 'noindex,nofollow';

export type BreadcrumbItem = {
  name: string;
  path: string;
};

export type PageSeo = {
  title: string;
  description: string;
  keywords: string;
  image: string;
  robots: SeoRobots;
  pageType: 'website' | 'article';
  breadcrumbs: BreadcrumbItem[];
  schemaTypes: ('organization' | 'website' | 'webpage' | 'contact' | 'healthcare')[];
};

export type ArticleSeoRecord = {
  slug: string;
  category: string;
  tags: string[];
  authorName: string;
  publishedAt: string;
  modifiedAt?: string;
  readingTimeMinutes: number;
  title: string;
  description: string;
  image: string;
  relatedArticleSlugs: string[];
};
