import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

const roles = [
  ['guest', 'Guest'],
  ['user', 'User'],
  ['parent', 'Parent'],
  ['family-member', 'Family Member'],
  ['doctor', 'Doctor'],
  ['clinic', 'Clinic'],
  ['partner', 'Partner'],
  ['healthcare', 'Healthcare'],
  ['advertiser', 'Advertiser'],
  ['investor', 'Investor'],
  ['moderator', 'Moderator'],
  ['crm-manager', 'CRM Manager'],
  ['sales-manager', 'Sales Manager'],
  ['support-manager', 'Support Manager'],
  ['content-manager', 'Content Manager'],
  ['editor', 'Editor'],
  ['ad-manager', 'Advertising Manager'],
  ['marketing-manager', 'Marketing Manager'],
  ['analytics-manager', 'Analytics Manager'],
  ['marketplace-manager', 'Marketplace Manager'],
  ['community-manager', 'Community Manager'],
  ['subscription-manager', 'Subscription Manager'],
  ['administrator', 'Administrator'],
  ['super-administrator', 'Super Administrator'],
] as const;

const permissionPairs = [
  ['profile', 'read'],
  ['profile', 'update'],
  ['sessions', 'read'],
  ['sessions', 'revoke'],
  ['users', 'read'],
  ['users', 'manage'],
  ['content', 'moderate'],
  ['healthcare', 'access'],
  ['advertising', 'access'],
  ['investor-relations', 'access'],
  ['admin', 'access'],
  ['platform', 'manage'],
  ['crm', 'read'],
  ['crm', 'update'],
  ['crm', 'delete'],
  ['crm', 'export'],
  ['content', 'read'],
  ['content', 'create'],
  ['content', 'update'],
  ['content', 'publish'],
  ['content', 'delete'],
  ['media', 'manage'],
  ['advertising', 'read'],
  ['advertising', 'create'],
  ['advertising', 'update'],
  ['advertising', 'approve'],
  ['advertising', 'report'],
  ['analytics', 'read'],
  ['analytics', 'report'],
  ['leia', 'insights'],
  ['marketplace', 'manage'],
  ['community', 'manage'],
  ['subscriptions', 'manage'],
  ['families', 'support'],
  ['appointments', 'manage'],
  ['payments', 'read'],
  ['referrals', 'manage'],
  ['documents', 'manage'],
  ['health-records', 'manage'],
  ['automations', 'manage'],
  ['integrations', 'manage'],
  ['rewards', 'manage'],
] as const;

async function main() {
  const permissionGroups = [
    ['identity', 'Identity'],
    ['content', 'Content'],
    ['business', 'Business'],
    ['healthcare', 'Healthcare'],
    ['platform', 'Platform'],
  ] as const;
  for (const [key, name] of permissionGroups) {
    await prisma.permissionGroup.upsert({ where: { key }, update: { name }, create: { key, name } });
  }

  for (const [key, name] of roles) {
    await prisma.role.upsert({
      where: { key },
      update: { name },
      create: { key, name, description: `${name} platform role` },
    });
  }

  for (const [resource, action] of permissionPairs) {
    const key = `${resource}:${action}`;
    const externalKey = `${action}_${resource.replaceAll('-', '_')}`;
    const groupKey =
      ['profile', 'sessions', 'users'].includes(resource) ? 'identity' :
      ['content', 'media'].includes(resource) ? 'content' :
      ['healthcare', 'appointments', 'health-records'].includes(resource) ? 'healthcare' :
      ['advertising', 'crm', 'marketplace', 'payments', 'partners', 'referrals'].includes(resource) ? 'business' :
      'platform';
    const group = await prisma.permissionGroup.findUniqueOrThrow({ where: { key: groupKey } });
    await prisma.permission.upsert({
      where: { key },
      update: { externalKey, groupId: group.id },
      create: { key, externalKey, resource, action, groupId: group.id },
    });
  }

  const grants: Record<string, string[]> = {
    user: ['profile:read', 'profile:update', 'sessions:read', 'sessions:revoke'],
    parent: ['profile:read', 'profile:update', 'sessions:read', 'sessions:revoke'],
    'family-member': ['profile:read', 'sessions:read'],
    doctor: ['healthcare:access', 'appointments:manage'],
    clinic: ['healthcare:access', 'appointments:manage'],
    partner: ['profile:read'],
    healthcare: ['healthcare:access'],
    advertiser: ['advertising:access'],
    investor: ['investor-relations:access'],
    moderator: ['content:moderate'],
    'crm-manager': ['crm:read', 'crm:update', 'crm:export'],
    'sales-manager': ['crm:read', 'crm:update', 'crm:export'],
    'support-manager': ['crm:read', 'crm:update'],
    'content-manager': ['content:read', 'content:create', 'content:update', 'content:publish', 'media:manage'],
    editor: ['content:read', 'content:create', 'content:update', 'media:manage'],
    'ad-manager': ['advertising:read', 'advertising:create', 'advertising:update', 'advertising:approve', 'advertising:report', 'media:manage'],
    'marketing-manager': ['content:read', 'content:create', 'content:update', 'advertising:read', 'advertising:create', 'advertising:update', 'advertising:report', 'media:manage'],
    'analytics-manager': ['analytics:read', 'analytics:report', 'leia:insights'],
    'marketplace-manager': ['marketplace:manage', 'payments:read'],
    'community-manager': ['community:manage', 'content:moderate'],
    'subscription-manager': ['subscriptions:manage', 'payments:read'],
    administrator: ['admin:access', 'users:read', 'users:manage', 'crm:read', 'crm:update', 'crm:delete', 'crm:export', 'content:read', 'content:create', 'content:update', 'content:publish', 'content:delete', 'media:manage', 'advertising:read', 'advertising:create', 'advertising:update', 'advertising:approve', 'advertising:report', 'analytics:read', 'analytics:report', 'leia:insights', 'marketplace:manage', 'community:manage', 'subscriptions:manage', 'families:support', 'appointments:manage', 'payments:read', 'referrals:manage', 'documents:manage', 'health-records:manage', 'automations:manage', 'integrations:manage', 'rewards:manage'],
    'super-administrator': ['admin:access', 'users:read', 'users:manage', 'platform:manage', 'crm:read', 'crm:update', 'crm:delete', 'crm:export', 'content:read', 'content:create', 'content:update', 'content:publish', 'content:delete', 'media:manage', 'advertising:read', 'advertising:create', 'advertising:update', 'advertising:approve', 'advertising:report', 'analytics:read', 'analytics:report', 'leia:insights', 'marketplace:manage', 'community:manage', 'subscriptions:manage', 'families:support', 'appointments:manage', 'payments:read', 'referrals:manage', 'documents:manage', 'health-records:manage', 'automations:manage', 'integrations:manage', 'rewards:manage'],
  };

  for (const [roleKey, keys] of Object.entries(grants)) {
    const role = await prisma.role.findUniqueOrThrow({ where: { key: roleKey } });
    for (const permissionKey of keys) {
      const permission = await prisma.permission.findUniqueOrThrow({
        where: { key: permissionKey },
      });
      await prisma.rolePermission.upsert({
        where: {
          roleId_permissionId_scope: {
            roleId: role.id,
            permissionId: permission.id,
            scope: 'own',
          },
        },
        update: {},
        create: { roleId: role.id, permissionId: permission.id, scope: 'own' },
      });
    }
  }

  for (const key of ['social-google', 'social-apple', 'social-facebook']) {
    await prisma.featureFlag.upsert({
      where: { key },
      update: {},
      create: { key, enabled: false, environments: ['development', 'staging', 'production'] },
    });
  }

  for (const [key, name] of [['google', 'Google'], ['apple', 'Apple'], ['facebook', 'Facebook']] as const) {
    await prisma.oAuthProvider.upsert({
      where: { key },
      update: { name },
      create: { key, name, enabled: false, scopes: ['openid', 'email', 'profile'] },
    });
  }

  for (const key of ['marketplace', 'premium', 'community', 'messaging', 'appointments', 'telemedicine']) {
    await prisma.featureFlag.upsert({
      where: { key: `ecosystem-${key}` },
      update: {},
      create: {
        key: `ecosystem-${key}`,
        enabled: key !== 'telemedicine',
        rolloutPercent: key !== 'telemedicine' ? 100 : 0,
        environments: ['development', 'staging', 'production'],
      },
    });
  }

  for (const key of ['family-hub', 'document-center', 'health-records', 'healthcare-directory', 'smart-automation', 'integrations', 'rewards']) {
    await prisma.featureFlag.upsert({
      where: { key: `orchestration-${key}` },
      update: {},
      create: {
        key: `orchestration-${key}`,
        enabled: !['smart-automation', 'integrations'].includes(key),
        rolloutPercent: !['smart-automation', 'integrations'].includes(key) ? 100 : 0,
        environments: ['development', 'staging', 'production'],
      },
    });
  }

  for (const slug of ['pregnancy', 'baby', 'motherhood', 'healthcare', 'family', 'community', 'leia', 'technology', 'ai']) {
    await prisma.category.upsert({
      where: { slug },
      update: {},
      create: { slug, name: slug.charAt(0).toUpperCase() + slug.slice(1), locale: 'en' },
    });
  }

  const placements = [
    ['homepage-hero', 'Homepage Hero', 'homepage', 'hero'],
    ['homepage-sections', 'Homepage Sections', 'homepage', 'sections'],
    ['knowledge-center', 'Knowledge Center', 'knowledge', 'feed'],
    ['healthcare', 'Healthcare', 'healthcare', 'content'],
    ['community', 'Community', 'community', 'content'],
    ['leia-pages', 'Leia Pages', 'leia', 'content'],
    ['videos', 'Videos', 'videos', 'feed'],
    ['articles', 'Articles', 'articles', 'content'],
    ['footer', 'Footer', 'global', 'footer'],
    ['mobile-app', 'Future Mobile App', 'mobile', 'dynamic'],
  ] as const;
  for (const [slug, name, page, section] of placements) {
    await prisma.placement.upsert({
      where: { slug },
      update: {},
      create: {
        slug,
        name,
        page,
        section,
        type: 'NATIVE_AD',
        status: 'DRAFT',
        deviceTypes: ['desktop', 'tablet', 'mobile'],
      },
    });
  }

  const marketplaceCategories = [
    'pregnancy',
    'baby-products',
    'nutrition',
    'healthcare',
    'clothing',
    'education',
    'toys',
    'courses',
    'services',
    'insurance',
    'travel',
  ];
  for (const slug of marketplaceCategories) {
    await prisma.marketplaceCategory.upsert({
      where: { slug },
      update: {},
      create: {
        slug,
        name: slug.split('-').map((part) => part.charAt(0).toUpperCase() + part.slice(1)).join(' '),
      },
    });
  }

  const plans = [
    ['FREE', 'Free'],
    ['PREMIUM', 'Premium'],
    ['FAMILY_PREMIUM', 'Family Premium'],
    ['HEALTHCARE_PROFESSIONAL', 'Healthcare Professional'],
    ['BUSINESS_PARTNER', 'Business Partner'],
    ['ADVERTISER', 'Advertiser'],
    ['ENTERPRISE', 'Enterprise'],
  ] as const;
  for (const [tier, name] of plans) {
    await prisma.subscriptionPlan.upsert({
      where: { tier },
      update: { name },
      create: { tier, name, features: [] },
    });
  }

  const regions = [
    ['US', 'United States', 'en', ['en', 'es'], 'USD', ['STRIPE', 'PAYPAL', 'APPLE_PAY', 'GOOGLE_PAY']],
    ['UA', 'Ukraine', 'ua', ['ua', 'ru', 'en'], 'UAH', ['STRIPE', 'PAYPAL', 'APPLE_PAY', 'GOOGLE_PAY']],
    ['PL', 'Poland', 'pl', ['pl', 'en', 'ua'], 'PLN', ['STRIPE', 'PAYPAL', 'APPLE_PAY', 'GOOGLE_PAY']],
    ['DE', 'Germany', 'de', ['de', 'en'], 'EUR', ['STRIPE', 'PAYPAL', 'APPLE_PAY', 'GOOGLE_PAY']],
    ['ES', 'Spain', 'es', ['es', 'en'], 'EUR', ['STRIPE', 'PAYPAL', 'APPLE_PAY', 'GOOGLE_PAY']],
  ] as const;
  for (const [countryCode, name, defaultLanguage, languages, currency, paymentProviders] of regions) {
    await prisma.regionConfiguration.upsert({
      where: { countryCode },
      update: {},
      create: {
        countryCode,
        name,
        defaultLanguage,
        languages: [...languages],
        currency,
        paymentProviders: [...paymentProviders],
      },
    });
  }

  const languages = [
    ['en', 'English', 'English'],
    ['ua', 'Ukrainian', 'Українська'],
    ['ru', 'Russian', 'Русский'],
    ['pl', 'Polish', 'Polski'],
    ['de', 'German', 'Deutsch'],
    ['es', 'Spanish', 'Español'],
  ] as const;
  for (const [code, name, nativeName] of languages) {
    await prisma.language.upsert({ where: { code }, update: {}, create: { code, name, nativeName } });
  }

  const currencies = [
    ['USD', 'US Dollar', '$'], ['EUR', 'Euro', '€'], ['UAH', 'Ukrainian Hryvnia', '₴'],
    ['PLN', 'Polish Zloty', 'zł'], ['GBP', 'British Pound', '£'],
  ] as const;
  for (const [code, name, symbol] of currencies) {
    await prisma.currency.upsert({ where: { code }, update: {}, create: { code, name, symbol } });
  }

  for (const [code, name] of [['EU', 'Europe'], ['NA', 'North America'], ['LATAM', 'Latin America'], ['ME', 'Middle East'], ['ASIA', 'Asia']] as const) {
    await prisma.region.upsert({ where: { code }, update: {}, create: { code, name } });
  }

  const countryCore = [
    ['US', 'United States', 'NA', 'en', ['en', 'es'], 'USD', 'America/New_York', 'imperial', 'MM/DD/YYYY', '+1 (###) ###-####'],
    ['UA', 'Ukraine', 'EU', 'ua', ['ua', 'ru', 'en'], 'UAH', 'Europe/Kyiv', 'metric', 'DD.MM.YYYY', '+380 ## ### ####'],
    ['PL', 'Poland', 'EU', 'pl', ['pl', 'en', 'ua'], 'PLN', 'Europe/Warsaw', 'metric', 'DD.MM.YYYY', '+48 ### ### ###'],
    ['DE', 'Germany', 'EU', 'de', ['de', 'en'], 'EUR', 'Europe/Berlin', 'metric', 'DD.MM.YYYY', '+49 #### ########'],
    ['ES', 'Spain', 'EU', 'es', ['es', 'en'], 'EUR', 'Europe/Madrid', 'metric', 'DD/MM/YYYY', '+34 ### ### ###'],
  ] as const;
  for (const [code, name, regionCode, language, supportedLanguages, currency, timezone, measurementSystem, dateFormat, phoneFormat] of countryCore) {
    await prisma.country.upsert({ where: { code }, update: {}, create: { code, name, regionCode } });
    await prisma.timezone.upsert({ where: { name: timezone }, update: {}, create: { name: timezone, utcOffset: '+00:00', regionCode } });
    await prisma.locale.upsert({
      where: { code: `${language}-${code}` },
      update: {},
      create: { code: `${language}-${code}`, languageCode: language, countryCode: code, dateFormat, numberFormat: 'regional' },
    });
    await prisma.countryConfiguration.upsert({
      where: { countryCode: code },
      update: {},
      create: {
        countryCode: code,
        defaultLanguage: language,
        supportedLanguages: [...supportedLanguages],
        currencyCode: currency,
        timezone,
        measurementSystem,
        dateFormat,
        numberFormat: 'regional',
        phoneFormat,
        regionCode,
      },
    });
  }

  for (const key of ['navigation', 'pages', 'forms', 'seo', 'notifications', 'emails']) {
    await prisma.translationNamespace.upsert({
      where: { key },
      update: {},
      create: { key, description: `${key} translations` },
    });
  }
}

main()
  .finally(async () => prisma.$disconnect());
