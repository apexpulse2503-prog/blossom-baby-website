import type { TranslationResource } from '../../localization/types';
import messages from './messages';
const resource: TranslationResource = {
  locale: 'pl',
  messages,
  seo: {
    siteName: 'Blossom Baby',
    defaultTitle: 'Blossom Baby — rodzinna podróż prowadzona przez inteligencję',
    defaultDescription: 'Jeden ekosystem wspierający ciążę, rozwój dziecka, dobrostan mamy, rozwój rodziny i opiekę zdrowotną.',
  },
};
export default resource;
