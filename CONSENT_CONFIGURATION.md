# Consent configuration

The versioned consent model covers essential, privacy/GDPR, marketing, newsletter, advertising, analytics and medical-disclaimer purposes. Essential/privacy decisions are required; optional processing remains unset until a choice is recorded. RC2 policy version is `rc2-1`, so outdated records are safely re-requested.

The localized banner persists decisions locally and exposes consent-change events. Authenticated consent records are stored through the identity API. Analytics and advertising loaders check consent before activation; form payloads preserve privacy/marketing decisions for audit.

Before launch obtain legal approval for categories, provider list, retention, withdrawal, regional defaults, age/guardian requirements and medical-disclaimer acknowledgement. Cookiebot may be connected with `COOKIEBOT_ID`, but remains disabled without configuration.
