export type AppScreenSet = {
  id: 'pregnancy' | 'baby' | 'mom' | 'leia' | 'family' | 'community' | 'healthcare';
  mobile: string | null;
  tablet: string | null;
  desktop: string | null;
  fallback: 'product-preview';
  expected: { mobile: string; tablet: string; desktop: string };
};

const screen = (id: AppScreenSet['id']): AppScreenSet => ({
  id, mobile: null, tablet: null, desktop: null, fallback: 'product-preview',
  expected: {
    mobile: `/app/${id}/mobile/screen.webp`,
    tablet: `/app/${id}/tablet/screen.webp`,
    desktop: `/app/${id}/desktop/screen.webp`,
  },
});

export const appScreenRegistry = Object.freeze({
  pregnancy: screen('pregnancy'), baby: screen('baby'), mom: screen('mom'), leia: screen('leia'),
  family: screen('family'), community: screen('community'), healthcare: screen('healthcare'),
});

export type AppScreenRegistryKey = keyof typeof appScreenRegistry;
