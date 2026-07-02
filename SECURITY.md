# Blossom Baby RC1 security baseline

## Edge and transport

Production must redirect HTTP to HTTPS and alternate hosts to the canonical host. Vercel and Netlify header configurations enforce HSTS, CSP, frame denial, MIME sniffing prevention, strict referrer policy, permissions policy, COOP and cross-domain policy. Submit HSTS preload only after every subdomain is permanently HTTPS-capable.

The CSP allows same-origin application assets and the explicitly prepared analytics vendor origins. Remove any unused vendor origin after the final analytics selection. `upgrade-insecure-requests` and `block-all-mixed-content` prevent mixed content.

## Identity and administration

`/admin` stores the short-lived access token in session storage and relies on signed JWT roles. Every data endpoint is protected again by backend JWT/RBAC/permission guards. Production administration requires managed account provisioning, MFA policy, least privilege, session revocation and periodic role review. No default administrator is included.

The RC2 bootstrap command requires an explicit confirmation token, validated email and 16-character minimum password; it refuses existing users, writes audit evidence and never runs during seed, build, migration or deploy. Rotate its password immediately and complete MFA onboarding before granting operational access.

## API and data

The API enables Helmet, restricted CORS, DTO whitelisting, adaptive/global throttling, request IDs and audit logging. Public forms add per-route throttling, honeypot and optional reCAPTCHA contracts. Database, Redis, webhook, storage, encryption, JWT and email credentials must remain in the deployment secret manager.

## Operations checklist

- Rotate secrets and invalidate sessions after suspected exposure.
- Verify webhook signatures before state changes.
- Encrypt backups and test restoration separately from production.
- Review audit, authentication, export and publishing events.
- Keep Swagger disabled or access-restricted in production.
- Run dependency and container scanning before each release.
- Complete legal/security review before handling child or health-related personal data.

Security headers and contracts are a baseline, not a certification or legal guarantee.
