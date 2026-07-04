import type { TranslationResource } from '../../localization/types';
import messages from './messages';
const resource: TranslationResource = {
  locale: 'es',
  messages,
  seo: {
    siteName: 'Blossom Baby',
    defaultTitle: 'Blossom Baby — el viaje de tu familia guiado por inteligencia',
    defaultDescription: 'Un ecosistema para el embarazo, el desarrollo del bebé, el bienestar materno, el crecimiento familiar y la orientación sanitaria.',
  },
};
export default resource;
