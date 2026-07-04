import type { TranslationResource } from '../../localization/types';
import messages from './messages';
const resource: TranslationResource = {
  locale: 'ru',
  messages,
  seo: {
    siteName: 'Blossom Baby',
    defaultTitle: 'Blossom Baby — путь вашей семьи, направляемый интеллектом',
    defaultDescription: 'Единая экосистема для беременности, развития ребенка, благополучия матери, роста семьи и медицинской поддержки.',
  },
};
export default resource;
