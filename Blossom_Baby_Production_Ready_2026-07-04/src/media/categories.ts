import { tr } from '../localization/runtime';
import type { MediaCategory } from './types';

export const mediaCategories: { id: MediaCategory; label: string }[] = [
  { id: 'pregnancy', label: tr('media.categories.pregnancy') },
  { id: 'baby-care', label: tr('media.categories.babyCare') },
  { id: 'motherhood', label: tr('media.categories.motherhood') },
  { id: 'healthcare', label: tr('media.categories.healthcare') },
  { id: 'mental-health', label: tr('media.categories.mentalHealth') },
  { id: 'family', label: tr('media.categories.family') },
  { id: 'nutrition', label: tr('media.categories.nutrition') },
  { id: 'sleep', label: tr('media.categories.sleep') },
  { id: 'development', label: tr('media.categories.development') },
  { id: 'vaccination', label: tr('media.categories.vaccination') },
  { id: 'community', label: tr('media.categories.community') },
  { id: 'technology', label: tr('media.categories.technology') },
  { id: 'ai', label: tr('media.categories.ai') },
];
