import type { TranslationResource } from '../../localization/types';
import messages from './messages';
const resource: TranslationResource = {
  locale: 'ua',
  messages,
  seo: {
    siteName: 'Blossom Baby',
    defaultTitle: 'Blossom Baby — шлях вашої родини, керований інтелектом',
    defaultDescription: 'Єдина екосистема для вагітності, розвитку дитини, добробуту матері, зростання родини та медичної підтримки.',
  },
};
export default resource;
