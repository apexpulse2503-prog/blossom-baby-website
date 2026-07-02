# Global identity and international core

Backend 08 extends the original identity foundation instead of replacing it.
`User`, `Profile`, `Session`, `Role`, `Permission`, `AuditLog` and
`SecurityEvent` remain authoritative.

## Authentication

- Email and E.164 phone identities share the same user and session model.
- Refresh tokens rotate per session. Remember-me changes refresh expiry without
  changing access-token lifetime.
- Session validation checks active status, expiry and global user token version.
- Password reset increments the user token version and revokes active sessions.
- OAuth providers are database-configured. Built-in Google, Apple and Facebook
  entries are disabled until credentials are supplied. New providers use
  `CUSTOM` identities plus a `providerKey`.

## Security

- Login attempts use Redis rate limits and lockouts.
- Login history stores hashed identity/IP evidence, device, browser, country and
  risk score.
- Trusted and blocked devices are independent security controls.
- 2FA fields prepare authenticator secrets and hashed backup codes; enrollment
  and challenge verification require the selected authenticator policy.
- Audit records cover registration, login, password reset, profile/preferences,
  roles and permission administration.

## Internationalization

Language, country, region, currency, timezone and locale catalogs are data-driven.
Country configuration stores formats and regional policy. Translation values are
namespaced, versioned and publishable. Localized content is independent of React
component structure and can later be sourced from a CMS.

## Scale

Identity, session, device, consent, login, translation and localized-content
tables include lookup and time-series indexes. Session/device records can be
partitioned or archived independently at higher volume.
