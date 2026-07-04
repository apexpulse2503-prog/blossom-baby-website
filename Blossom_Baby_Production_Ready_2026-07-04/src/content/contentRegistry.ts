import { homeContentRegistry } from './homeRegistry';
import { pageContentRegistry } from './pageRegistry';
import { mediaRegistry } from './mediaRegistry';
import { advertiserCases, communityStories, healthcarePartners } from './collections';
import { faqCollection } from './faqData';
import { getKnowledgeArticles } from '../seo/contentRegistry';
import { mediaCatalog } from '../media/repository';

pageContentRegistry.home.sections = Object.values(homeContentRegistry);

export const contentRegistry = {
  pages: pageContentRegistry,
  sections: {
    home: homeContentRegistry,
  },
  media: mediaRegistry,
  collections: {
    knowledgeArticles: getKnowledgeArticles,
    leiaVideos: mediaCatalog.videos,
    podcastEpisodes: mediaCatalog.podcasts,
    communityStories,
    healthcarePartners,
    advertiserCases,
    faq: faqCollection,
  },
} as const;

export type ContentRegistry = typeof contentRegistry;
