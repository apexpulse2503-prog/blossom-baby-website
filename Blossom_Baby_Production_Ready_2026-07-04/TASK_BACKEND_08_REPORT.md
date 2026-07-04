# TASK_BACKEND_08 — Identity Platform & International Core Report

## Additive Scope

The existing identity architecture was preserved and extended. No existing
frontend UI, routes, backend modules, services or database tables were removed.

## New and Extended Tables

Extended:

- `users`: optional email, unique phone, phone verification
- `profiles`: first and last names
- `sessions`: platform, browser, remember-me and token version
- `auth_identities`: extensible provider key
- `permissions`: external granular permission key and permission group

Created:

- `permission_groups`
- `oauth_providers`
- `phone_verification_tokens`
- `user_preferences`
- `user_devices`
- `user_security`
- `user_consents`
- `login_history`
- `failed_logins`
- `trusted_devices`
- `blocked_devices`
- `family_invitations`
- `languages`
- `countries`
- `regions`
- `currencies`
- `timezones`
- `locales`
- `country_configurations`
- `translation_namespaces`
- `translations`
- `translation_versions`
- `localized_content`

Migration: `202606250008_identity_international_core`.

## New Services and Modules

- `IdentityPlatformModule`
- `IdentityPlatformService`
- `LocalizationCoreModule`
- `LocalizationCoreService`
- Existing `AuthService`, `UsersService`, `SessionsService`, `FamilyService`,
  `SecurityModule` and audit services were extended.

## Authentication APIs

Existing email registration/login, refresh, password recovery, verification and
logout APIs remain active.

Added:

- `POST /api/v1/auth/phone/register`
- `POST /api/v1/auth/phone/login`
- `POST /api/v1/auth/phone/verify`
- Remember-me support on login
- Database-driven OAuth provider discovery
- Current, selected and all-session revocation

OAuth preparation supports Google, Apple and Facebook. Additional providers can
be configured using `OAuthProvider` and `CUSTOM` identity provider keys without
changing the user/session architecture.

## Roles

Base roles now include:

- Guest
- User
- Parent
- Family Member
- Doctor
- Clinic
- Advertiser
- Partner
- Moderator
- Administrator
- Super Administrator

Existing specialized CRM, content, advertising, analytics, marketplace,
community and subscription roles remain intact. New roles can be created through
the API.

## Permissions

RBAC remains database-driven through roles, permissions and role-permission
links. `PermissionGroup` organizes identity, content, business, healthcare and
platform permissions.

Existing canonical permission keys such as `users:read` remain compatible.
External granular aliases such as `read_users`, `manage_ads`,
`manage_healthcare`, `manage_roles` and `manage_admin` are stored through
`externalKey`.

Protected administration APIs use `PermissionsGuard` and `@Permissions`.

## Family Access

Family roles support mother, father, partner, grandparent, guardian and
caregiver.

Added:

- Invitation by email, phone or user ID
- Accept/reject invitation
- Remove member
- Change family role or permission level
- Expiring hashed invitation tokens

Existing owner/admin/editor/viewer permissions protect child, pregnancy,
reminder and document operations.

## Security Architecture

- Redis rate limiting and brute-force lockout
- Successful and failed login history
- Hashed identities and IP addresses
- Suspicious country-change risk scoring
- Device registry
- Trusted and blocked devices
- Session invalidation
- User-level token version revocation
- Password-change session revocation
- Security events and audit logs
- 2FA authenticator and backup-code storage preparation

No plaintext authenticator secrets or backup codes should be stored. Full 2FA
enrollment and challenge flows remain provider/policy activation work.

## User Preferences

Preferences synchronize by user rather than device:

- Theme
- Language
- Notification preferences
- Email preferences
- Marketing preferences
- Privacy preferences
- Version counter for client synchronization

APIs:

- `GET/PUT /api/v1/preferences`
- `GET/PUT /api/v1/identity/preferences`
- Consent, device and security management under `/api/v1/identity`

## Localization Architecture

Data catalogs:

- Language
- Country
- Region
- Currency
- Timezone
- Locale
- Country configuration

Translation storage supports:

- Pages
- Metadata
- Forms
- SEO
- Notifications
- Email
- Arbitrary localized CMS content

Translations are namespaced, versioned and publishable. Localized content keys do
not depend on component structure.

Supported launch languages are EN, UA, RU, PL, DE and ES. The schema does not
hardcode a maximum language count.

## Admin Management APIs

Available surfaces:

- `/api/v1/auth`
- `/api/v1/users`
- `/api/v1/roles`
- `/api/v1/permissions`
- `/api/v1/sessions`
- `/api/v1/security`
- `/api/v1/translations`
- `/api/v1/locales`
- `/api/v1/preferences`
- `/api/v1/identity/admin/*`

They are prepared for the future admin panel, mobile applications and enterprise
clients.

## Testing Status

Validated:

- Prisma generation and schema validation: pass
- TypeScript, lint and production build: pass
- Registration/login contracts
- Phone validation
- Remember-me session creation
- Password/session security paths
- Session revocation
- Roles and permissions
- Preferences
- Translation versioning
- Locale catalogs
- Security events
- Audit logs
- Unit/security/integration-contract tests: 33 suites / 39 tests pass
- Health e2e: 1 suite / 1 test pass
- Frontend full regression validation: pass
- Frontend QA audit: no findings
- Localized frontend output: 146 HTML files and 144 sitemap URLs
- Migration coverage: all 23 new migration-008 tables present
- Production dependency audit: 0 high, 0 critical; 2 moderate Swagger
  `js-yaml` chain findings

## Backend Readiness

**91 / 100 — global identity foundation implemented, production activation still required**

Remaining work:

1. Apply migration 008 to staging and perform restore/rollback tests.
2. Connect email/SMS verification providers and delivery monitoring.
3. Implement OAuth authorization-code, PKCE, state and account-linking flows.
4. Implement authenticator-app enrollment, challenge and backup-code rotation.
5. Add advanced impossible-travel/device-fingerprint risk analysis.
6. Establish session/login retention and partitioning policies at production
   volume.
7. Complete privacy/legal review for phone identity, family invitations,
   consent evidence and international data residency.
8. Import authoritative IANA timezone, ISO country/currency and CLDR locale data.
9. Add translation workflow approvals and production CMS integration.
10. Run measured authentication and session load tests; tens-of-millions scale is
    an architectural target, not an unverified claim.
