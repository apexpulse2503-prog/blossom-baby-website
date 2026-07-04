import type { TranslationResource } from '../../localization/types';
import messages from './messages';
const resource: TranslationResource = {
  locale: 'de',
  messages,
  seo: {
    siteName: 'Blossom Baby',
    defaultTitle: 'Blossom Baby — die Reise Ihrer Familie, intelligent begleitet',
    defaultDescription: 'Ein Ökosystem für Schwangerschaft, Babyentwicklung, Wohlbefinden der Mutter, Familienwachstum und Gesundheitsbegleitung.',
  },
};
export default resource;
