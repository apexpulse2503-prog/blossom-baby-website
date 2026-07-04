export const leiaEntryPoints = [
  'desktop-floating-button',
  'mobile-floating-button',
  'footer-widget',
  'header-widget',
  'inline-widget',
  'cta-widget',
  'context-widget',
] as const;

export type LeiaEntryPoint = (typeof leiaEntryPoints)[number];

export type LeiaEntryPointConfiguration = {
  entryPoint: LeiaEntryPoint;
  enabled: boolean;
  featureFlag: string;
  route: string;
  contextAware: boolean;
};

export const leiaEntryPointRegistry: LeiaEntryPointConfiguration[] = leiaEntryPoints.map(
  (entryPoint) => ({
    entryPoint,
    enabled: false,
    featureFlag: `leia-${entryPoint}`,
    route: '/ask-leia',
    contextAware: entryPoint === 'inline-widget' || entryPoint === 'context-widget',
  }),
);
