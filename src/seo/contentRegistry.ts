import content from '../../scripts/seo-content.json';
import { getRuntimeLocale } from '../localization/runtime';
import type { ArticleSeoRecord } from './types';

export type KnowledgeCategory = 'pregnancy' | 'baby' | 'mom' | 'family' | 'leia';
type EditorialLocale = 'en' | 'uk' | 'ru';

type LocalizedArticleContent = {
  title: string;
  description: string;
  bodySource: string;
};

type ArticleSource = Omit<ArticleSeoRecord, 'title' | 'description'> & {
  category: KnowledgeCategory;
  locales: Record<EditorialLocale, LocalizedArticleContent>;
};

export type KnowledgeArticle = ArticleSeoRecord & {
  locale: EditorialLocale;
  category: KnowledgeCategory;
  bodySource: string;
  disclaimer: string;
};

const sources = content.articles as ArticleSource[];
const disclaimers = content.disclaimer as Record<EditorialLocale, string>;

function editorialLocale(): EditorialLocale {
  const locale = getRuntimeLocale();
  return locale === 'uk' || locale === 'ru' ? locale : 'en';
}

function localizeArticle(source: ArticleSource, locale = editorialLocale()): KnowledgeArticle {
  const localized = source.locales[locale] ?? source.locales.en;
  return {
    slug: source.slug,
    category: source.category,
    tags: source.tags,
    authorName: source.authorName,
    publishedAt: source.publishedAt,
    modifiedAt: source.modifiedAt,
    readingTimeMinutes: source.readingTimeMinutes,
    image: source.image,
    relatedArticleSlugs: source.relatedArticleSlugs,
    locale,
    title: localized.title,
    description: localized.description,
    bodySource: localized.bodySource,
    disclaimer: disclaimers[locale] ?? disclaimers.en,
  };
}

export function getKnowledgeArticles(category?: KnowledgeCategory) {
  return sources
    .filter((article) => !category || article.category === category)
    .map((article) => localizeArticle(article));
}

export function findKnowledgeArticle(category: string, slug: string) {
  const source = sources.find(
    (article) => article.category === category && article.slug === slug,
  );
  return source ? localizeArticle(source) : undefined;
}

export function getRelatedArticles(article: KnowledgeArticle) {
  return sources
    .filter((candidate) => article.relatedArticleSlugs.includes(candidate.slug))
    .map((candidate) => localizeArticle(candidate, article.locale));
}
