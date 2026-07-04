import publicRouteRegistry from './registry.json';

export { publicRouteRegistry };

export const paths = Object.freeze(
  Object.fromEntries(
    publicRouteRegistry.map(({ key, path }) => [key, path || '/']),
  ),
) as Readonly<Record<string, string>>;

export const homeAnchors = {
  hero: '/#hero',
  leia: '/#leia',
  story: '/#story',
  vision: '/#vision',
  earlyAccess: '/#early-access',
} as const;
