import { legalDocuments } from '../legal/legalDocuments';
import { stripLocale } from '../localization/path';
import { tr } from '../localization/runtime';
import { paths } from '../routes/paths';
import { seoConfig } from './config';
import type { PageSeo } from './types';
import { findKnowledgeArticle } from './contentRegistry';

const page = (
  route: string,
  title: string,
  description: string,
  keywords: string,
  schemaTypes: PageSeo['schemaTypes'] = ['organization', 'website', 'webpage'],
): PageSeo => ({
  title,
  description,
  keywords,
  image: ({
    '/': '/og/home.jpg',
    '/healthcare': '/og/healthcare.jpg',
    '/community': '/og/community.jpg',
    '/advertisers': '/og/advertisers.jpg',
    '/investors': '/investors/deck-preview.jpg',
    '/leia': '/og/leia.jpg',
    '/about-leia': '/og/leia.jpg',
    '/leia-story': '/og/leia.jpg',
  } as Record<string, string>)[route] ?? seoConfig.defaultSocialImage,
  robots: 'index,follow',
  pageType: 'website',
  breadcrumbs:
    route === '/'
      ? [{ name: tr('seo.breadcrumbs.home'), path: '/' }]
      : [
          { name: tr('seo.breadcrumbs.home'), path: '/' },
          { name: title.replace(/\s*[|—-]\s*Blossom Baby.*$/i, ''), path: route },
        ],
  schemaTypes,
});

export function getRouteSeo(pathname: string): PageSeo {
  const route = stripLocale(pathname);

  const standardRoutes: Record<string, PageSeo> = {
    '/': page(
      '/',
      tr('seo.routes.home.title'),
      tr('seo.routes.home.description'),
      tr('seo.routes.home.keywords'),
    ),
    [paths.healthcare]: page(
      paths.healthcare,
      tr('seo.routes.healthcare.title'),
      tr('seo.routes.healthcare.description'),
      tr('seo.routes.healthcare.keywords'),
      ['organization', 'website', 'webpage', 'healthcare'],
    ),
    [paths.community]: page(
      paths.community,
      tr('seo.routes.community.title'),
      tr('seo.routes.community.description'),
      tr('seo.routes.community.keywords'),
    ),
    [paths.advertisers]: page(
      paths.advertisers,
      tr('seo.routes.advertisers.title'),
      tr('seo.routes.advertisers.description'),
      tr('seo.routes.advertisers.keywords'),
    ),
    [paths.investors]: page(
      paths.investors,
      tr('seo.routes.investors.title'),
      tr('seo.routes.investors.description'),
      tr('seo.routes.investors.keywords'),
    ),
    [paths.knowledge]: page(
      paths.knowledge,
      tr('seo.routes.knowledge.title'),
      tr('seo.routes.knowledge.description'),
      tr('seo.routes.knowledge.keywords'),
    ),
    [paths.contact]: page(
      paths.contact,
      tr('seo.routes.contact.title'),
      tr('seo.routes.contact.description'),
      tr('seo.routes.contact.keywords'),
      ['organization', 'website', 'webpage', 'contact'],
    ),
    [paths.blog]: page(
      paths.blog,
      tr('seo.routes.blog.title'),
      tr('seo.routes.blog.description'),
      tr('seo.routes.blog.keywords'),
    ),
    [paths.press]: page(
      paths.press,
      tr('seo.routes.press.title'),
      tr('seo.routes.press.description'),
      tr('seo.routes.press.keywords'),
    ),
    [paths.careers]: page(
      paths.careers,
      tr('seo.routes.careers.title'),
      tr('seo.routes.careers.description'),
      tr('seo.routes.careers.keywords'),
    ),
    [paths.leia]: page(
      paths.leia,
      tr('seo.routes.leia.title'),
      tr('seo.routes.leia.description'),
      tr('seo.routes.leia.keywords'),
    ),
    [paths.leiaVideos]: page(
      paths.leiaVideos,
      tr('seo.routes.leia-videos.title'),
      tr('seo.routes.leia-videos.description'),
      tr('seo.routes.leia-videos.keywords'),
    ),
    [paths.leiaShorts]: page(
      paths.leiaShorts,
      tr('seo.routes.leia-shorts.title'),
      tr('seo.routes.leia-shorts.description'),
      tr('seo.routes.leia-shorts.keywords'),
    ),
    [paths.leiaPodcast]: page(
      paths.leiaPodcast,
      tr('seo.routes.leia-podcast.title'),
      tr('seo.routes.leia-podcast.description'),
      tr('seo.routes.leia-podcast.keywords'),
    ),
    [paths.leiaArticles]: page(
      paths.leiaArticles,
      tr('seo.routes.leia-articles.title'),
      tr('seo.routes.leia-articles.description'),
      tr('seo.routes.leia-articles.keywords'),
    ),
    [paths.askLeia]: page(
      paths.askLeia,
      tr('seo.routes.ask-leia.title'),
      tr('seo.routes.ask-leia.description'),
      tr('seo.routes.ask-leia.keywords'),
    ),
    [paths.aboutLeia]: page(
      paths.aboutLeia,
      tr('seo.routes.about-leia.title'),
      tr('seo.routes.about-leia.description'),
      tr('seo.routes.about-leia.keywords'),
    ),
    [paths.leiaStory]: page(
      paths.leiaStory,
      tr('seo.routes.leia-story.title'),
      tr('seo.routes.leia-story.description'),
      tr('seo.routes.leia-story.keywords'),
    ),
  };

  if (standardRoutes[route]) return standardRoutes[route];

  const articleMatch = route.match(/^\/(?:knowledge|blog)\/([^/]+)\/([^/]+)$/);
  const article = articleMatch
    ? findKnowledgeArticle(articleMatch[1], articleMatch[2])
    : undefined;
  if (article) {
    return {
      ...page(
        route,
        article.title,
        article.description,
        article.tags.join(', '),
      ),
      image: article.image,
      pageType: 'article',
      breadcrumbs: [
        { name: tr('seo.breadcrumbs.home'), path: '/' },
        { name: tr('content.knowledge.center.fc910ab57b'), path: paths.knowledge },
        { name: article.category, path: `${paths.knowledge}#${article.category}` },
        { name: article.title, path: route },
      ],
    };
  }

  const legal = Object.values(legalDocuments).find(
    (document) => `/${document.slug}` === route,
  );
  if (legal) {
    return page(
      route,
      legal.seoTitle,
      legal.seoDescription,
      tr(`seo.routes.${legal.slug}.keywords`),
    );
  }

  return {
    ...page(
      route,
      tr('seo.routes.notFound.title'),
      tr('seo.routes.notFound.description'),
      '',
    ),
    robots: 'noindex,nofollow',
  };
}
