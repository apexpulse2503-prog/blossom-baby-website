import type { TranslationResource } from '../../localization/types';
import messages from './messages';

const resource: TranslationResource = {
  locale: 'en',
  messages,
  seo: {
    siteName: 'Blossom Baby',
    defaultTitle: "Blossom Baby — Your Family's Journey, Guided by Intelligence",
    defaultDescription: 'One ecosystem supporting pregnancy, baby development, mother wellbeing, family growth and healthcare guidance.',
  },
};

export default resource;
